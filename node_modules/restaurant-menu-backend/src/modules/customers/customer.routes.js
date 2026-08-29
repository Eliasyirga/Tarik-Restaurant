const express = require('express');
const router = express.Router();
const customerController = require('./customer.controller');
const authenticateCustomer = require('../../middleware/customerAuthMiddleware');
const validateRequest = require('../../middleware/validateRequest');
const { authLimiter } = require('../../middleware/rateLimiter');
const Joi = require('joi');

const registerSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().trim().email().optional(),
  phone: Joi.string().max(30).optional(),
  password: Joi.string().min(8).max(128).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required(),
});

// POST /api/v1/customers/register
router.post('/register', authLimiter, validateRequest(registerSchema), customerController.register);

// POST /api/v1/customers/login
router.post('/login', authLimiter, validateRequest(loginSchema), customerController.login);

// All routes below require customer auth
// GET  /api/v1/customers/profile
router.get('/profile', authenticateCustomer, customerController.getProfile);

// PUT  /api/v1/customers/profile
router.put('/profile', authenticateCustomer, customerController.updateProfile);

// GET  /api/v1/customers/orders
router.get('/orders', authenticateCustomer, customerController.getOrderHistory);

// GET  /api/v1/customers/reservations
router.get('/reservations', authenticateCustomer, customerController.getReservationHistory);

module.exports = router;
