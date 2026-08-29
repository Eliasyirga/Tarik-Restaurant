const restaurantService = require('./restaurant.service');
const { successResponse } = require('../../utils/responseFormatter');
const ROLES = require('../../constants/roles');

class RestaurantController {
  async getMyRestaurant(req, res, next) {
    try {
      const restaurant = await restaurantService.getByOwnerId(req.user.id);
      return successResponse(res, { restaurant }, 'Restaurant profile retrieved');
    } catch (error) { next(error); }
  }

  async updateMyRestaurant(req, res, next) {
    try {
      const restaurantId = await restaurantService.resolveRestaurantId(req.user);
      const restaurant = await restaurantService.update(restaurantId, req.body);
      return successResponse(res, { restaurant }, 'Restaurant updated successfully');
    } catch (error) { next(error); }
  }

  async updateLogo(req, res, next) {
    try {
      const restaurantId = await restaurantService.resolveRestaurantId(req.user);
      const restaurant = await restaurantService.updateLogo(restaurantId, req.body.logoUrl);
      return successResponse(res, { logo: restaurant.logo }, 'Logo updated successfully');
    } catch (error) { next(error); }
  }

  async updateCoverImage(req, res, next) {
    try {
      const restaurantId = await restaurantService.resolveRestaurantId(req.user);
      const restaurant = await restaurantService.updateCoverImage(restaurantId, req.body.coverImageUrl);
      return successResponse(res, { coverImage: restaurant.coverImage }, 'Cover image updated');
    } catch (error) { next(error); }
  }
}

module.exports = new RestaurantController();
