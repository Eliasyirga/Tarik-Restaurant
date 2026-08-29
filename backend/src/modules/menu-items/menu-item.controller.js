const menuItemService = require('./menu-item.service');
const { successResponse, paginatedResponse } = require('../../utils/responseFormatter');

class MenuItemController {
  async getMenuItems(req, res, next) {
    try {
      const { restaurantId } = req.params;
      const { categoryId, isFeatured, isAvailable, search, page, limit } = req.query;
      const result = await menuItemService.getByRestaurantId(restaurantId, {
        categoryId,
        isFeatured,
        isAvailable,
        search,
        page,
        limit,
      });

      if (result.pagination) {
        return paginatedResponse(res, result.items, result.pagination, 'Menu items retrieved');
      }
      return successResponse(res, { items: result.items }, 'Menu items retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getMenuItemById(req, res, next) {
    try {
      const item = await menuItemService.getById(req.params.id, req.params.restaurantId);
      return successResponse(res, { item }, 'Menu item retrieved');
    } catch (error) {
      next(error);
    }
  }

  async createMenuItem(req, res, next) {
    try {
      const item = await menuItemService.create(req.params.restaurantId, req.body);
      return successResponse(res, { item }, 'Menu item created', 201);
    } catch (error) {
      next(error);
    }
  }

  async updateMenuItem(req, res, next) {
    try {
      const item = await menuItemService.update(req.params.id, req.params.restaurantId, req.body);
      return successResponse(res, { item }, 'Menu item updated');
    } catch (error) {
      next(error);
    }
  }

  async toggleAvailability(req, res, next) {
    try {
      const item = await menuItemService.toggleAvailability(
        req.params.id,
        req.params.restaurantId,
        req.body.isAvailable
      );
      return successResponse(res, { item }, 'Availability updated');
    } catch (error) {
      next(error);
    }
  }

  async deleteMenuItem(req, res, next) {
    try {
      await menuItemService.delete(req.params.id, req.params.restaurantId);
      return successResponse(res, null, 'Menu item deleted');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new MenuItemController();
