const express = require('express');
const router = express.Router({ mergeParams: true });
const reservationController = require('./reservation.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const validateRequest = require('../../middleware/validateRequest');
const {
  createReservationSchema,
  updateReservationStatusSchema,
  assignTableSchema,
} = require('./reservation.validator');
const ROLES = require('../../constants/roles');

// ─── Public Endpoints ──────────────────────────────────────────────────────────
// POST /api/v1/restaurants/:restaurantId/reservations (Public submission)
router.post(
  '/',
  validateRequest(createReservationSchema),
  reservationController.create
);

// GET /api/v1/restaurants/:restaurantId/reservations/lookup/:reservationNumber (Public tracking)
router.get(
  '/lookup/:reservationNumber',
  reservationController.getByNumber
);

// ─── Staff Protected Endpoints ────────────────────────────────────────────────
const canManageReservations = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER,
  ROLES.WAITER
);

// GET /api/v1/restaurants/:restaurantId/reservations
router.get('/', authenticate, canManageReservations, reservationController.list);

// PATCH /api/v1/restaurants/:restaurantId/reservations/:id/status
router.patch(
  '/:id/status',
  authenticate,
  canManageReservations,
  validateRequest(updateReservationStatusSchema),
  reservationController.updateStatus
);

// PATCH /api/v1/restaurants/:restaurantId/reservations/:id/assign-table
router.patch(
  '/:id/assign-table',
  authenticate,
  canManageReservations,
  validateRequest(assignTableSchema),
  reservationController.assignTable
);

module.exports = router;
