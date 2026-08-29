const express = require('express');
const router = express.Router({ mergeParams: true });
const menuController = require('./menu.controller');
const authenticate = require('../../middleware/authMiddleware');
const tenantMiddleware = require('../../middleware/tenantMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

router.use(authenticate);
router.use(tenantMiddleware);

const canManage = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER
);

// ─── Variation Routes ────────────────────────────────────────────────────────
// POST /api/v1/restaurants/:restaurantId/menu/items/:itemId/variations
router.post('/items/:itemId/variations', canManage, menuController.addVariationGroup);

// POST /api/v1/restaurants/:restaurantId/menu/variations/:variationId/options
router.post('/variations/:variationId/options', canManage, menuController.addVariationOption);

// PUT /api/v1/restaurants/:restaurantId/menu/options/:optionId
router.put('/options/:optionId', canManage, menuController.updateVariationOption);

// DELETE /api/v1/restaurants/:restaurantId/menu/variations/:variationId
router.delete('/variations/:variationId', canManage, menuController.deleteVariationGroup);

// DELETE /api/v1/restaurants/:restaurantId/menu/options/:optionId
router.delete('/options/:optionId', canManage, menuController.deleteVariationOption);

// ─── Addon Routes ─────────────────────────────────────────────────────────────
// POST /api/v1/restaurants/:restaurantId/menu/items/:itemId/addon-groups
router.post('/items/:itemId/addon-groups', canManage, menuController.addAddonGroup);

// POST /api/v1/restaurants/:restaurantId/menu/addon-groups/:addonGroupId/addons
router.post('/addon-groups/:addonGroupId/addons', canManage, menuController.addAddon);

// PUT /api/v1/restaurants/:restaurantId/menu/addons/:addonId
router.put('/addons/:addonId', canManage, menuController.updateAddon);

// DELETE /api/v1/restaurants/:restaurantId/menu/addon-groups/:addonGroupId
router.delete('/addon-groups/:addonGroupId', canManage, menuController.deleteAddonGroup);

// DELETE /api/v1/restaurants/:restaurantId/menu/addons/:addonId
router.delete('/addons/:addonId', canManage, menuController.deleteAddon);

module.exports = router;
