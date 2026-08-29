const express = require('express');
const router = express.Router({ mergeParams: true });
const cateringController = require('./catering.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

// POST /api/v1/restaurants/:restaurantId/catering/inquiry (Public submission)
router.post('/inquiry', cateringController.submitInquiry);

// Protected staff routes
const canManageCatering = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER
);

// GET /api/v1/restaurants/:restaurantId/catering
router.get('/', authenticate, canManageCatering, cateringController.listRequests);

// POST /api/v1/restaurants/:restaurantId/catering/:id/quote
router.post('/:id/quote', authenticate, canManageCatering, cateringController.createQuote);

// PATCH /api/v1/restaurants/:restaurantId/catering/:id/status
router.patch('/:id/status', authenticate, canManageCatering, cateringController.updateStatus);

module.exports = router;
