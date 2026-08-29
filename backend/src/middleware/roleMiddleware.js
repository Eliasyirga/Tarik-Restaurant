const AppError = require('../errors/AppError');
const ERROR_CODES = require('../constants/errorCodes');

/**
 * Reusable Role-Based Access Control (RBAC) Authorization Middleware
 * Example usages:
 *   authorize('SUPER_ADMIN')
 *   authorize('SUPER_ADMIN', 'RESTAURANT_ADMIN')
 *
 * @param  {...string} allowedRoles - List of allowed roles
 * @returns {Function} Express middleware function
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(
        new AppError('User authentication required before authorization', 401, ERROR_CODES.UNAUTHORIZED)
      );
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError(
          `Forbidden: Role '${req.user.role}' is not authorized to access this resource`,
          403,
          ERROR_CODES.FORBIDDEN
        )
      );
    }

    next();
  };
};

module.exports = authorize;
module.exports.authorize = authorize;
module.exports.roleMiddleware = authorize;
