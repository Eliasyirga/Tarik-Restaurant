const express = require('express');
const router = express.Router();
const restaurantController = require('./restaurant.controller');
const authMiddleware = require('../../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/mine', restaurantController.getMyRestaurant);
router.put('/mine', restaurantController.updateMyRestaurant);
router.patch('/mine/logo', restaurantController.updateLogo);

module.exports = router;
