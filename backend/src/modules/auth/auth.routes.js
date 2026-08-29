const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const { authLimiter } = require('../../middleware/rateLimiter');
const authenticate = require('../../middleware/authMiddleware');
const validateRequest = require('../../middleware/validateRequest');
const {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
} = require('./auth.validator');

// 1. Register
router.post('/register', authLimiter, validateRequest(registerSchema), authController.register);

// 2. Login
router.post('/login', authLimiter, validateRequest(loginSchema), authController.login);

// 3. Refresh access token using refresh token
router.post('/refresh', authController.refresh);

// 4. Logout (revoke refresh token)
router.post('/logout', authController.logout);

// 5. Forgot Password — send reset link
router.post('/forgot-password', authLimiter, validateRequest(forgotPasswordSchema), authController.forgotPassword);

// 6. Reset Password — validate token from email link
router.post('/reset-password/:token', validateRequest(resetPasswordSchema), authController.resetPassword);

// 7. Change Password (authenticated)
router.post('/change-password', authenticate, validateRequest(changePasswordSchema), authController.changePassword);

// 8. Get current authenticated user
router.get('/me', authenticate, authController.getMe);

module.exports = router;
