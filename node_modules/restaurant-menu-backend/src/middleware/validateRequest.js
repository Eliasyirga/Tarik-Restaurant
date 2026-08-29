const AppError = require('../errors/AppError');
const ERROR_CODES = require('../constants/errorCodes');

/**
 * Request Validation Middleware using Joi schemas:
 * Validates req.body, req.query, or req.params against provided schema.
 */
const validateRequest = (schema, property = 'body') => {
  return (req, res, next) => {
    if (!schema) return next();

    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const details = error.details.map((detail) => ({
        message: detail.message.replace(/['"]/g, ''),
        path: detail.path.join('.'),
      }));
      return next(
        new AppError('Validation Error', 400, ERROR_CODES.VALIDATION_ERROR, details)
      );
    }

    req[property] = value;
    next();
  };
};

module.exports = validateRequest;
