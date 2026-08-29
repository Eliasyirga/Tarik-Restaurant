const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const { authLimiter } = require('../../middleware/rateLimiter');
const authenticate = require('../../middleware/authMiddleware');
const validateRequest = require('../../middleware/validateRequest');
const { registerSchema, loginSchema } = require('./auth.validator');

// 1. User Registration
router.post(
  '/register',
  authLimiter,
  validateRequest(registerSchema),
  authController.register
);

// 2. User Login
router.post(
  '/login',
  authLimiter,
  validateRequest(loginSchema),
  authController.login
);

// 3. Get Authenticated User Profile
router.get(
  '/me',
  authenticate,
  authController.getMe
);

module.exports = router;
