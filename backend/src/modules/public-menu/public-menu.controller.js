const { successResponse } = require('../../utils/responseFormatter');

class PublicMenuController {
  async getRestaurantBySlug(req, res, next) {
    try {
      const { slug } = req.params;
      return successResponse(res, { slug, restaurant: null }, 'Public restaurant details');
    } catch (error) {
      next(error);
    }
  }

  async getPublicMenu(req, res, next) {
    try {
      const { slug } = req.params;
      return successResponse(res, { slug, categories: [] }, 'Public menu retrieved');
    } catch (error) {
      next(error);
    }
  }

  async searchMenuItems(req, res, next) {
    try {
      const { slug } = req.params;
      const { q } = req.query;
      return successResponse(res, { query: q, results: [] }, 'Menu search results');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PublicMenuController();
