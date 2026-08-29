const { successResponse } = require('../../utils/responseFormatter');

class RestaurantController {
  async getMyRestaurant(req, res, next) {
    try {
      return successResponse(res, { restaurant: null }, 'Restaurant profile retrieved');
    } catch (error) {
      next(error);
    }
  }

  async updateMyRestaurant(req, res, next) {
    try {
      return successResponse(res, { restaurant: req.body }, 'Restaurant updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateLogo(req, res, next) {
    try {
      return successResponse(res, { logo: req.body.logoUrl }, 'Logo updated successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RestaurantController();
