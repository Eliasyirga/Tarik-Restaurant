const express = require('express');
const router = express.Router({ mergeParams: true });
const paymentController = require('./payment.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

router.use(authenticate);

const canManagePayments = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER,
  ROLES.CASHIER
);

// POST /api/v1/restaurants/:restaurantId/payments/orders/:orderId
router.post('/orders/:orderId', canManagePayments, paymentController.processPayment);

// GET /api/v1/restaurants/:restaurantId/payments/orders/:orderId
router.get('/orders/:orderId', canManagePayments, paymentController.getOrderPayments);

// POST /api/v1/restaurants/:restaurantId/payments/:id/refund
router.post('/:id/refund', canManagePayments, paymentController.refundPayment);

module.exports = router;
