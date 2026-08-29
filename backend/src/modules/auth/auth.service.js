const { User } = require('../../database/models');
const { hashPassword, comparePassword } = require('../../utils/password');
const { signToken } = require('../../utils/jwt');
const ROLES = require('../../constants/roles');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');

class AuthService {
  /**
   * Registers a new restaurant admin user.
   * @param {object} userData - { fullName, email, password }
   * @returns {Promise<{ user: object, token: string }>}
   */
  async register({ fullName, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email: normalizedEmail } });
    if (existingUser) {
      throw new AppError(
        'An account with this email address already exists',
        409,
        ERROR_CODES.CONFLICT
      );
    }

    // Hash the plain-text password securely
    const hashedPassword = await hashPassword(password);

    // Create user with default RESTAURANT_ADMIN role
    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: ROLES.RESTAURANT_ADMIN,
      isActive: true,
    });

    // Generate JWT authentication token
    const token = signToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: user.toJSON(),
      token,
    };
  }

  /**
   * Authenticates user with email and password.
   * @param {object} credentials - { email, password }
   * @returns {Promise<{ user: object, token: string }>}
   */
  async login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();

    // Find user by email
    const user = await User.findOne({ where: { email: normalizedEmail } });
    if (!user) {
      throw new AppError(
        'Invalid email or password',
        401,
        ERROR_CODES.UNAUTHORIZED
      );
    }

    // Verify user account status
    if (!user.isActive) {
      throw new AppError(
        'This account is inactive. Please contact support.',
        401,
        ERROR_CODES.UNAUTHORIZED
      );
    }

    // Verify password match
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new AppError(
        'Invalid email or password',
        401,
        ERROR_CODES.UNAUTHORIZED
      );
    }

    // Generate JWT token
    const token = signToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: user.toJSON(),
      token,
    };
  }

  /**
   * Retrieves profile for authenticated user ID.
   * @param {string} userId - User UUID
   * @returns {Promise<object>}
   */
  async getMe(userId) {
    const user = await User.findByPk(userId);
    if (!user || !user.isActive) {
      throw new AppError(
        'User not found or inactive',
        401,
        ERROR_CODES.UNAUTHORIZED
      );
    }

    return user.toJSON();
  }
}

module.exports = new AuthService();
