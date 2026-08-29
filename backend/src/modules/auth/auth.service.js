const { User, RefreshToken } = require('../../database/models');
const { hashPassword, comparePassword } = require('../../utils/password');
const { signToken, signRefreshToken, verifyRefreshToken } = require('../../utils/jwt');
const emailService = require('../../utils/emailService');
const ROLES = require('../../constants/roles');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const config = require('../../config/env');

class AuthService {
  /**
   * Registers a new restaurant admin user.
   * @param {object} userData - { fullName, email, password }
   * @returns {Promise<{ user, accessToken, refreshToken }>}
   */
  async register({ fullName, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ where: { email: normalizedEmail } });
    if (existingUser) {
      throw new AppError(
        'An account with this email address already exists',
        409,
        ERROR_CODES.CONFLICT
      );
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: ROLES.RESTAURANT_ADMIN,
      isActive: true,
    });

    const accessToken = signToken({ id: user.id, email: user.email, role: user.role });
    const refreshToken = await this._createRefreshToken(user.id);

    return { user: user.toJSON(), accessToken, refreshToken };
  }

  /**
   * Authenticates user with email and password.
   * @param {object} credentials - { email, password, userAgent, ipAddress }
   * @returns {Promise<{ user, accessToken, refreshToken }>}
   */
  async login({ email, password, userAgent, ipAddress }) {
    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({ where: { email: normalizedEmail } });
    if (!user) {
      throw new AppError('Invalid email or password', 401, ERROR_CODES.UNAUTHORIZED);
    }

    if (!user.isActive) {
      throw new AppError(
        'This account is inactive. Please contact support.',
        401,
        ERROR_CODES.UNAUTHORIZED
      );
    }

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', 401, ERROR_CODES.UNAUTHORIZED);
    }

    // Update last login timestamp
    await user.update({ lastLoginAt: new Date() });

    const accessToken = signToken({ id: user.id, email: user.email, role: user.role });
    const refreshToken = await this._createRefreshToken(user.id, userAgent, ipAddress);

    return { user: user.toJSON(), accessToken, refreshToken };
  }

  /**
   * Rotates refresh token — revokes old, issues new access + refresh tokens.
   * @param {string} token - Incoming refresh token
   * @param {string} userAgent
   * @param {string} ipAddress
   */
  async refreshTokens(token, userAgent, ipAddress) {
    let payload;
    try {
      payload = verifyRefreshToken(token);
    } catch (err) {
      throw new AppError('Invalid or expired refresh token', 401, ERROR_CODES.UNAUTHORIZED);
    }

    const storedToken = await RefreshToken.findOne({ where: { token, isRevoked: false } });
    if (!storedToken) {
      throw new AppError('Refresh token not found or already revoked', 401, ERROR_CODES.UNAUTHORIZED);
    }

    if (new Date() > storedToken.expiresAt) {
      throw new AppError('Refresh token has expired', 401, ERROR_CODES.UNAUTHORIZED);
    }

    const user = await User.findByPk(payload.id);
    if (!user || !user.isActive) {
      throw new AppError('User not found or inactive', 401, ERROR_CODES.UNAUTHORIZED);
    }

    // Generate new tokens
    const newAccessToken = signToken({ id: user.id, email: user.email, role: user.role });
    const newRefreshToken = await this._createRefreshToken(user.id, userAgent, ipAddress);

    // Revoke the old token, mark what replaced it
    await storedToken.update({ isRevoked: true, replacedByToken: newRefreshToken });

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
  }

  /**
   * Revokes a specific refresh token on logout.
   * @param {string} token - The refresh token to revoke
   */
  async logout(token) {
    const storedToken = await RefreshToken.findOne({ where: { token } });
    if (storedToken) {
      await storedToken.update({ isRevoked: true });
    }
  }

  /**
   * Initiates password reset flow — generates hashed token, sends email.
   * @param {string} email
   */
  async forgotPassword(email) {
    const user = await User.findOne({ where: { email: email.trim().toLowerCase() } });
    // Always return success even if email not found (security)
    if (!user) return;

    // Generate raw token and hash it for storage
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await user.update({
      passwordResetToken: hashedToken,
      passwordResetExpires: expiresAt,
    });

    try {
      await emailService.sendPasswordReset(user.email, resetToken);
    } catch (err) {
      // Roll back token if email fails
      await user.update({ passwordResetToken: null, passwordResetExpires: null });
      throw new AppError('Could not send reset email. Please try again.', 500, 'EMAIL_ERROR');
    }
  }

  /**
   * Validates reset token and updates password.
   * @param {string} resetToken - Plaintext token from email link
   * @param {string} newPassword
   */
  async resetPassword(resetToken, newPassword) {
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

    const user = await User.findOne({
      where: {
        passwordResetToken: hashedToken,
        passwordResetExpires: { [Op.gt]: new Date() },
      },
    });

    if (!user) {
      throw new AppError('Invalid or expired password reset token', 400, 'INVALID_TOKEN');
    }

    const hashedPassword = await hashPassword(newPassword);
    await user.update({
      password: hashedPassword,
      passwordResetToken: null,
      passwordResetExpires: null,
    });

    // Revoke all existing refresh tokens for security
    await RefreshToken.update({ isRevoked: true }, { where: { userId: user.id } });
  }

  /**
   * Changes password for an authenticated user.
   * @param {string} userId
   * @param {string} currentPassword
   * @param {string} newPassword
   */
  async changePassword(userId, currentPassword, newPassword) {
    const user = await User.findByPk(userId);
    if (!user) {
      throw new AppError('User not found', 404, ERROR_CODES.NOT_FOUND);
    }

    const isValid = await comparePassword(currentPassword, user.password);
    if (!isValid) {
      throw new AppError('Current password is incorrect', 401, ERROR_CODES.UNAUTHORIZED);
    }

    const hashedPassword = await hashPassword(newPassword);
    await user.update({ password: hashedPassword });

    // Revoke all sessions on password change
    await RefreshToken.update({ isRevoked: true }, { where: { userId } });
  }

  /**
   * Retrieves profile for authenticated user ID.
   * @param {string} userId - User UUID
   */
  async getMe(userId) {
    const user = await User.findByPk(userId);
    if (!user || !user.isActive) {
      throw new AppError('User not found or inactive', 401, ERROR_CODES.UNAUTHORIZED);
    }
    return user.toJSON();
  }

  // ─── Private Helpers ──────────────────────────────────────────────────────

  async _createRefreshToken(userId, userAgent = null, ipAddress = null) {
    const { signRefreshToken } = require('../../utils/jwt');
    const token = signRefreshToken({ id: userId });
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    await RefreshToken.create({ userId, token, expiresAt, userAgent, ipAddress });
    return token;
  }
}

module.exports = new AuthService();
