const express = require('express');
const router = express.Router({ mergeParams: true });
const menuItemController = require('./menu-item.controller');
const authMiddleware = require('../../middleware/authMiddleware');
const tenantMiddleware = require('../../middleware/tenantMiddleware');

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', menuItemController.getMenuItems);
router.post('/', menuItemController.createMenuItem);
router.put('/:id', menuItemController.updateMenuItem);
router.patch('/:id/availability', menuItemController.toggleAvailability);
router.delete('/:id', menuItemController.deleteMenuItem);

module.exports = router;
