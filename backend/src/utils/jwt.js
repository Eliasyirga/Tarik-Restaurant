const jwt = require('jsonwebtoken');
const config = require('../config/env');

/**
 * Signs a payload to generate a JWT token.
 * @param {object} payload - Data to encode (e.g. { id, email, role })
 * @param {object} options - Optional jwt sign options
 * @returns {string} - JWT token
 */
const signToken = (payload, options = {}) => {
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn || '7d',
    ...options,
  });
};

/**
 * Verifies and decodes a JWT token.
 * @param {string} token - JWT token string
 * @returns {object} - Decoded payload
 */
const verifyToken = (token) => {
  return jwt.verify(token, config.jwt.secret);
};

module.exports = {
  signToken,
  verifyToken,
};
