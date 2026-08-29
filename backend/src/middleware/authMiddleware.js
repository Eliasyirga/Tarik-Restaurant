const { verifyToken } = require('../utils/jwt');
const { User } = require('../database/models');
const AppError = require('../errors/AppError');
const ERROR_CODES = require('../constants/errorCodes');

/**
 * Authentication Middleware:
 * Validates incoming Bearer JWT token, fetches active user from database,
 * and attaches safe user instance to req.user.
 */
const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(
        new AppError('Authentication token is required', 401, ERROR_CODES.UNAUTHORIZED)
      );
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return next(
        new AppError('Authentication token is missing', 401, ERROR_CODES.UNAUTHORIZED)
      );
    }

    let decoded;
    try {
      decoded = verifyToken(token);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return next(
          new AppError('Authentication token has expired. Please log in again.', 401, ERROR_CODES.UNAUTHORIZED)
        );
      }
      return next(
        new AppError('Invalid authentication token', 401, ERROR_CODES.UNAUTHORIZED)
      );
    }

    if (!decoded || !decoded.id) {
      return next(
        new AppError('Invalid token payload', 401, ERROR_CODES.UNAUTHORIZED)
      );
    }

    // Verify user still exists in database
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return next(
        new AppError('The user belonging to this token no longer exists', 401, ERROR_CODES.UNAUTHORIZED)
      );
    }

    // Confirm user is active
    if (!user.isActive) {
      return next(
        new AppError('This user account is deactivated. Please contact support.', 401, ERROR_CODES.UNAUTHORIZED)
      );
    }

    // Attach safe user object to request
    req.user = user.toJSON();
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authenticate;
module.exports.authenticate = authenticate;
module.exports.authMiddleware = authenticate;
