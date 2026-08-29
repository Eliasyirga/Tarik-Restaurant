const express = require('express');
const router = express.Router({ mergeParams: true });
const tableController = require('./table.controller');
const authenticate = require('../../middleware/authMiddleware');
const authorize = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

router.use(authenticate);

const staff = authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.MANAGER, ROLES.WAITER);
const admin = authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.MANAGER);

router.get('/', staff, tableController.list);
router.post('/', admin, tableController.create);
router.get('/:id', staff, tableController.getById);
router.put('/:id', admin, tableController.update);
router.patch('/:id/status', staff, tableController.updateStatus);
router.delete('/:id', admin, tableController.remove);

module.exports = router;
