const express = require('express');
const router = express.Router();
const userController = require('./user.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const validateRequest = require('../../middleware/validateRequest');
const { createStaffSchema, updateStaffSchema } = require('./user.validator');
const ROLES = require('../../constants/roles');

router.use(authenticate);

const canManageStaff = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER,
);

// GET  /api/v1/users          — list staff
router.get('/', canManageStaff, userController.listStaff);

// POST /api/v1/users          — create staff member
router.post('/', canManageStaff, validateRequest(createStaffSchema), userController.createStaff);

// GET  /api/v1/users/:id      — get one staff member
router.get('/:id', canManageStaff, userController.getStaffById);

// PUT  /api/v1/users/:id      — update staff member
router.put('/:id', canManageStaff, validateRequest(updateStaffSchema), userController.updateStaff);

// PATCH /api/v1/users/:id/deactivate
router.patch('/:id/deactivate', canManageStaff, userController.deactivateStaff);

// PATCH /api/v1/users/:id/reactivate
router.patch('/:id/reactivate', canManageStaff, userController.reactivateStaff);

module.exports = router;
