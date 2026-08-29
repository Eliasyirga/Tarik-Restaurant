const express = require('express');
const router = express.Router({ mergeParams: true });
const kitchenController = require('./kitchen.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

router.use(authenticate);

const canAccessKitchen = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER,
  ROLES.KITCHEN_STAFF
);

// GET /api/v1/restaurants/:restaurantId/kitchen/orders
router.get('/orders', canAccessKitchen, kitchenController.getActiveOrders);

// PATCH /api/v1/restaurants/:restaurantId/kitchen/orders/:id/accept
router.patch('/orders/:id/accept', canAccessKitchen, kitchenController.acceptOrder);

// PATCH /api/v1/restaurants/:restaurantId/kitchen/orders/:id/ready
router.patch('/orders/:id/ready', canAccessKitchen, kitchenController.markOrderReady);

module.exports = router;
