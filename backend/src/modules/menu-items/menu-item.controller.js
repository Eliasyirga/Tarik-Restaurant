const { successResponse } = require('../../utils/responseFormatter');

class MenuItemController {
  async getMenuItems(req, res, next) {
    try {
      return successResponse(res, { items: [] }, 'Menu items retrieved');
    } catch (error) {
      next(error);
    }
  }

  async createMenuItem(req, res, next) {
    try {
      return successResponse(res, { item: req.body }, 'Menu item created', 201);
    } catch (error) {
      next(error);
    }
  }

  async updateMenuItem(req, res, next) {
    try {
      return successResponse(res, { item: req.body }, 'Menu item updated');
    } catch (error) {
      next(error);
    }
  }

  async toggleAvailability(req, res, next) {
    try {
      return successResponse(res, { isAvailable: req.body.isAvailable }, 'Availability updated');
    } catch (error) {
      next(error);
    }
  }

  async deleteMenuItem(req, res, next) {
    try {
      return successResponse(res, null, 'Menu item deleted');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new MenuItemController();
