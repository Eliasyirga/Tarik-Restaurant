const express = require('express');
const router = express.Router({ mergeParams: true });
const orderController = require('./order.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const validateRequest = require('../../middleware/validateRequest');
const { placeOrderSchema, updateOrderStatusSchema } = require('./order.validator');
const ROLES = require('../../constants/roles');

// POST /api/v1/restaurants/:restaurantId/orders (Public or authenticated customer/staff)
router.post(
  '/',
  validateRequest(placeOrderSchema),
  orderController.placeOrder
);

// Protected routes for staff
const canManageOrders = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER,
  ROLES.WAITER,
  ROLES.CASHIER,
  ROLES.KITCHEN_STAFF
);

// GET /api/v1/restaurants/:restaurantId/orders
router.get('/', authenticate, canManageOrders, orderController.listOrders);

// GET /api/v1/restaurants/:restaurantId/orders/:id
router.get('/:id', authenticate, canManageOrders, orderController.getOrderById);

// PATCH /api/v1/restaurants/:restaurantId/orders/:id/status
router.patch(
  '/:id/status',
  authenticate,
  canManageOrders,
  validateRequest(updateOrderStatusSchema),
  orderController.updateOrderStatus
);

module.exports = router;
