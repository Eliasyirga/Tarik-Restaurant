const express = require('express');
const router = express.Router();
const superAdminController = require('./super-admin.controller');
const authMiddleware = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

router.use(authMiddleware);
router.use(roleMiddleware(ROLES.SUPER_ADMIN));

router.get('/stats', superAdminController.getSystemStats);
router.get('/restaurants', superAdminController.getAllRestaurants);
router.patch('/restaurants/:id/status', superAdminController.updateRestaurantStatus);
router.get('/users', superAdminController.getAllUsers);

module.exports = router;
