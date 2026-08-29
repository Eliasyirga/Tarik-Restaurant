/**
 * Standardized API response formatters
 */

/**
 * Success response formatter
 * @param {object} res - Express response object
 * @param {any} data - Response payload
 * @param {string} message - Human-readable success message
 * @param {number} statusCode - HTTP status code (default: 200)
 */
const successResponse = (res, data = null, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Error response formatter
 * @param {object} res - Express response object
 * @param {string} message - Human-readable error message
 * @param {Array} errors - Array of error messages or validation details
 * @param {number} statusCode - HTTP status code (default: 400)
 * @param {string} errorCode - Machine-readable error code
 */
const errorResponse = (res, message = 'Error', errors = [], statusCode = 400, errorCode = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors: Array.isArray(errors) ? errors : [errors],
    ...(errorCode && { errorCode }),
  });
};

const paginatedResponse = (res, data, pagination, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    pagination,
  });
};

module.exports = {
  successResponse,
  errorResponse,
  paginatedResponse,
};
