const express = require('express');
const router = express.Router({ mergeParams: true });
const couponController = require('./coupon.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

// POST /api/v1/restaurants/:restaurantId/coupons/validate (Public / customer)
router.post('/validate', couponController.validateCoupon);

// Staff coupon management
const canManageCoupons = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER
);

// GET /api/v1/restaurants/:restaurantId/coupons
router.get('/', authenticate, canManageCoupons, couponController.listCoupons);

// POST /api/v1/restaurants/:restaurantId/coupons
router.post('/', authenticate, canManageCoupons, couponController.createCoupon);

// PUT /api/v1/restaurants/:restaurantId/coupons/:id
router.put('/:id', authenticate, canManageCoupons, couponController.updateCoupon);

// DELETE /api/v1/restaurants/:restaurantId/coupons/:id
router.delete('/:id', authenticate, canManageCoupons, couponController.deleteCoupon);

module.exports = router;
