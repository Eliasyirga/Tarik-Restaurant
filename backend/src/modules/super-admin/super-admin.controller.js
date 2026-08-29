const { successResponse } = require('../../utils/responseFormatter');

class SuperAdminController {
  async getSystemStats(req, res, next) {
    try {
      return successResponse(res, { stats: {} }, 'System statistics');
    } catch (error) {
      next(error);
    }
  }

  async getAllRestaurants(req, res, next) {
    try {
      return successResponse(res, { restaurants: [] }, 'All restaurants list');
    } catch (error) {
      next(error);
    }
  }

  async updateRestaurantStatus(req, res, next) {
    try {
      return successResponse(res, { status: req.body.status }, 'Restaurant status updated');
    } catch (error) {
      next(error);
    }
  }

  async getAllUsers(req, res, next) {
    try {
      return successResponse(res, { users: [] }, 'All users list');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new SuperAdminController();
