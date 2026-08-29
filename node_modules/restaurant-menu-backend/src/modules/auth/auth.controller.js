const authService = require('./auth.service');
const { successResponse } = require('../../utils/responseFormatter');

class AuthController {
  /** POST /api/v1/auth/register */
  async register(req, res, next) {
    try {
      const { fullName, email, password } = req.body;
      const data = await authService.register({ fullName, email, password });
      return successResponse(res, data, 'Registration successful', 201);
    } catch (error) {
      next(error);
    }
  }

  /** POST /api/v1/auth/login */
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const userAgent = req.headers['user-agent'];
      const ipAddress = req.ip;
      const data = await authService.login({ email, password, userAgent, ipAddress });
      return successResponse(res, data, 'Login successful');
    } catch (error) {
      next(error);
    }
  }

  /** POST /api/v1/auth/refresh */
  async refresh(req, res, next) {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        return res.status(400).json({ success: false, message: 'Refresh token is required' });
      }
      const userAgent = req.headers['user-agent'];
      const ipAddress = req.ip;
      const data = await authService.refreshTokens(refreshToken, userAgent, ipAddress);
      return successResponse(res, data, 'Tokens refreshed successfully');
    } catch (error) {
      next(error);
    }
  }

  /** POST /api/v1/auth/logout */
  async logout(req, res, next) {
    try {
      const { refreshToken } = req.body;
      if (refreshToken) {
        await authService.logout(refreshToken);
      }
      return successResponse(res, null, 'Logged out successfully');
    } catch (error) {
      next(error);
    }
  }

  /** POST /api/v1/auth/forgot-password */
  async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;
      await authService.forgotPassword(email);
      // Always respond with success for security (no email enumeration)
      return successResponse(res, null, 'If this email is registered, a reset link has been sent.');
    } catch (error) {
      next(error);
    }
  }

  /** POST /api/v1/auth/reset-password/:token */
  async resetPassword(req, res, next) {
    try {
      const { token } = req.params;
      const { password } = req.body;
      await authService.resetPassword(token, password);
      return successResponse(res, null, 'Password reset successful. Please log in.');
    } catch (error) {
      next(error);
    }
  }

  /** POST /api/v1/auth/change-password */
  async changePassword(req, res, next) {
    try {
      const { currentPassword, newPassword } = req.body;
      await authService.changePassword(req.user.id, currentPassword, newPassword);
      return successResponse(res, null, 'Password changed successfully.');
    } catch (error) {
      next(error);
    }
  }

  /** GET /api/v1/auth/me */
  async getMe(req, res, next) {
    try {
      return successResponse(res, { user: req.user }, 'Authenticated user profile retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
