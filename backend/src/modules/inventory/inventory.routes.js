const express = require('express');
const router = express.Router({ mergeParams: true });
const inventoryController = require('./inventory.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

router.use(authenticate);

const canManageInventory = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER
);

// ─── Inventory Items ──────────────────────────────────────────────────────────
router.get('/items', canManageInventory, inventoryController.listItems);
router.post('/items', canManageInventory, inventoryController.createItem);
router.put('/items/:id', canManageInventory, inventoryController.updateItem);
router.delete('/items/:id', canManageInventory, inventoryController.deleteItem);

// ─── Suppliers ────────────────────────────────────────────────────────────────
router.get('/suppliers', canManageInventory, inventoryController.listSuppliers);
router.post('/suppliers', canManageInventory, inventoryController.createSupplier);
router.put('/suppliers/:id', canManageInventory, inventoryController.updateSupplier);
router.delete('/suppliers/:id', canManageInventory, inventoryController.deleteSupplier);

module.exports = router;
