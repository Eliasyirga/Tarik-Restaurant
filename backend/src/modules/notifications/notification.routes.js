const express = require('express');
const router = express.Router();
const notificationController = require('./notification.controller');
const authenticate = require('../../middleware/authMiddleware');

router.use(authenticate);

// GET /api/v1/notifications
router.get('/', notificationController.list);

// PATCH /api/v1/notifications/:id/read
router.patch('/:id/read', notificationController.markRead);

// PATCH /api/v1/notifications/read-all
router.patch('/read-all', notificationController.markAllRead);

module.exports = router;
