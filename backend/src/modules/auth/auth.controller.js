const authService = require('./auth.service');
const { successResponse } = require('../../utils/responseFormatter');

class AuthController {
  /**
   * POST /api/v1/auth/register
   * Registers a new user and returns JWT token and safe user payload.
   */
  async register(req, res, next) {
    try {
      const { fullName, email, password } = req.body;
      const data = await authService.register({ fullName, email, password });
      return successResponse(res, data, 'Registration successful', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/auth/login
   * Authenticates user credentials and returns JWT token and safe user payload.
   */
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const data = await authService.login({ email, password });
      return successResponse(res, data, 'Login successful', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/auth/me
   * Returns currently authenticated user profile from token.
   */
  async getMe(req, res, next) {
    try {
      return successResponse(
        res,
        { user: req.user },
        'Authenticated user profile retrieved',
        200
      );
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
