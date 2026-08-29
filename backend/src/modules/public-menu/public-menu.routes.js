const express = require('express');
const router = express.Router();
const publicMenuController = require('./public-menu.controller');

// Public Customer Menu Endpoints (No Auth Required)
router.get('/restaurants/:slug', publicMenuController.getRestaurantBySlug);
router.get('/restaurants/:slug/menu', publicMenuController.getPublicMenu);
router.get('/restaurants/:slug/search', publicMenuController.searchMenuItems);

module.exports = router;
