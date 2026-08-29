const config = require('../config/env');
const ERROR_CODES = require('../constants/errorCodes');

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let errorCode = err.errorCode || ERROR_CODES.INTERNAL_SERVER_ERROR;
  let errors = [];

  if (err.details && Array.isArray(err.details)) {
    errors = err.details;
  } else if (err.errors && Array.isArray(err.errors)) {
    errors = err.errors;
  }

  // Sequelize Unique Constraint Handling
  if (err.name === 'SequelizeUniqueConstraintError') {
    statusCode = 409;
    errorCode = ERROR_CODES.CONFLICT;
    message = err.errors?.[0]?.message || 'Duplicate field value entered';
    errors = err.errors?.map((e) => ({ field: e.path, message: e.message })) || [];
  }

  // Sequelize Validation Error
  if (err.name === 'SequelizeValidationError') {
    statusCode = 400;
    errorCode = ERROR_CODES.VALIDATION_ERROR;
    message = 'Database validation error';
    errors = err.errors?.map((e) => ({ field: e.path, message: e.message })) || [];
  }

  // JWT Errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    errorCode = ERROR_CODES.UNAUTHORIZED;
    message = 'Invalid authentication token';
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    errorCode = ERROR_CODES.UNAUTHORIZED;
    message = 'Authentication token has expired';
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors,
    ...(config.nodeEnv === 'development' && {
      errorCode,
      stack: err.stack,
    }),
  });
};

module.exports = errorHandler;
