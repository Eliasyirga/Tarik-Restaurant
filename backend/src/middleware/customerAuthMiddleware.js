const { Customer } = require('../database/models');
const { verifyToken } = require('../utils/jwt');
const AppError = require('../errors/AppError');
const ERROR_CODES = require('../constants/errorCodes');

/**
 * Customer authentication middleware.
 * Validates Bearer token with type=customer, attaches req.customer.
 */
const authenticateCustomer = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('Customer authentication required', 401, ERROR_CODES.UNAUTHORIZED));
    }

    const token = authHeader.split(' ')[1];
    let decoded;
    try {
      decoded = verifyToken(token);
    } catch (err) {
      return next(new AppError('Invalid or expired token', 401, ERROR_CODES.UNAUTHORIZED));
    }

    if (!decoded || decoded.type !== 'customer') {
      return next(new AppError('Invalid customer token', 401, ERROR_CODES.UNAUTHORIZED));
    }

    const customer = await Customer.findByPk(decoded.id);
    if (!customer || !customer.isActive) {
      return next(new AppError('Customer not found or inactive', 401, ERROR_CODES.UNAUTHORIZED));
    }

    req.customer = customer.toJSON();
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authenticateCustomer;
