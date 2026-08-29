const jwt = require('jsonwebtoken');
const config = require('../config/env');

/**
 * Signs a short-lived access token (15 minutes).
 * @param {object} payload - Data to encode (e.g. { id, email, role })
 * @returns {string} - JWT access token
 */
const signToken = (payload, options = {}) => {
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: '15m',
    ...options,
  });
};

/**
 * Signs a long-lived refresh token (30 days by default).
 * @param {object} payload - Data to encode (e.g. { id })
 * @returns {string} - JWT refresh token
 */
const signRefreshToken = (payload) => {
  return jwt.sign(payload, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiresIn || '30d',
  });
};

/**
 * Verifies and decodes a JWT access token.
 * @param {string} token - JWT token string
 * @returns {object} - Decoded payload
 */
const verifyToken = (token) => {
  return jwt.verify(token, config.jwt.secret);
};

/**
 * Verifies and decodes a JWT refresh token.
 * @param {string} token - JWT refresh token string
 * @returns {object} - Decoded payload
 */
const verifyRefreshToken = (token) => {
  return jwt.verify(token, config.jwt.refreshSecret);
};

module.exports = {
  signToken,
  signRefreshToken,
  verifyToken,
  verifyRefreshToken,
};
