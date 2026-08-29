const express = require('express');
const router = express.Router({ mergeParams: true });
const reportController = require('./report.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

router.use(authenticate);

const canViewReports = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER
);

// GET /api/v1/restaurants/:restaurantId/reports/kpis
router.get('/kpis', canViewReports, reportController.getDashboardKPIs);

// GET /api/v1/restaurants/:restaurantId/reports/top-selling
router.get('/top-selling', canViewReports, reportController.getTopSellingItems);

// GET /api/v1/restaurants/:restaurantId/reports/payment-methods
router.get('/payment-methods', canViewReports, reportController.getPaymentMethodBreakdown);

module.exports = router;
