const publicMenuService = require('./public-menu.service');
const { successResponse } = require('../../utils/responseFormatter');

class PublicMenuController {
  async getRestaurantBySlug(req, res, next) {
    try {
      const { slug } = req.params;
      const restaurant = await publicMenuService.getRestaurantBySlug(slug);
      return successResponse(res, { restaurant }, 'Public restaurant details retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getPublicMenu(req, res, next) {
    try {
      const { slug } = req.params;
      const menuData = await publicMenuService.getMenuBySlug(slug);
      return successResponse(res, menuData, 'Public menu retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async searchMenuItems(req, res, next) {
    try {
      const { slug } = req.params;
      const { q } = req.query;
      const { results } = await publicMenuService.search(slug, q);
      return successResponse(res, { query: q, results }, 'Menu search results');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PublicMenuController();
