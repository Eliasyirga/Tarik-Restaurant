const express = require('express');
const router = express.Router();
const superAdminController = require('./super-admin.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

router.use(authenticate);
router.use(roleMiddleware(ROLES.SUPER_ADMIN));

// GET /api/v1/admin/stats
router.get('/stats', superAdminController.getSystemStats);

// GET /api/v1/admin/restaurants
router.get('/restaurants', superAdminController.getAllRestaurants);

// PATCH /api/v1/admin/restaurants/:id/status
router.patch('/restaurants/:id/status', superAdminController.updateRestaurantStatus);

// GET /api/v1/admin/users
router.get('/users', superAdminController.getAllUsers);

// GET /api/v1/admin/audit-logs
router.get('/audit-logs', superAdminController.getAuditLogs);

module.exports = router;
