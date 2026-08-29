const menuService = require('./menu.service');
const { successResponse } = require('../../utils/responseFormatter');

class MenuCustomizationController {
  // ─── Variations ─────────────────────────────────────────────────────────────

  async addVariationGroup(req, res, next) {
    try {
      const group = await menuService.addVariationGroup(
        req.params.restaurantId,
        req.params.itemId,
        req.body
      );
      return successResponse(res, { group }, 'Variation group created', 201);
    } catch (error) {
      next(error);
    }
  }

  async addVariationOption(req, res, next) {
    try {
      const option = await menuService.addVariationOption(
        req.params.restaurantId,
        req.params.variationId,
        req.body
      );
      return successResponse(res, { option }, 'Variation option created', 201);
    } catch (error) {
      next(error);
    }
  }

  async updateVariationOption(req, res, next) {
    try {
      const option = await menuService.updateVariationOption(
        req.params.restaurantId,
        req.params.optionId,
        req.body
      );
      return successResponse(res, { option }, 'Variation option updated');
    } catch (error) {
      next(error);
    }
  }

  async deleteVariationGroup(req, res, next) {
    try {
      await menuService.deleteVariationGroup(
        req.params.restaurantId,
        req.params.variationId
      );
      return successResponse(res, null, 'Variation group deleted');
    } catch (error) {
      next(error);
    }
  }

  async deleteVariationOption(req, res, next) {
    try {
      await menuService.deleteVariationOption(
        req.params.restaurantId,
        req.params.optionId
      );
      return successResponse(res, null, 'Variation option deleted');
    } catch (error) {
      next(error);
    }
  }

  // ─── Addons ─────────────────────────────────────────────────────────────────

  async addAddonGroup(req, res, next) {
    try {
      const group = await menuService.addAddonGroup(
        req.params.restaurantId,
        req.params.itemId,
        req.body
      );
      return successResponse(res, { group }, 'Addon group created', 201);
    } catch (error) {
      next(error);
    }
  }

  async addAddon(req, res, next) {
    try {
      const addon = await menuService.addAddon(
        req.params.restaurantId,
        req.params.addonGroupId,
        req.body
      );
      return successResponse(res, { addon }, 'Addon created', 201);
    } catch (error) {
      next(error);
    }
  }

  async updateAddon(req, res, next) {
    try {
      const addon = await menuService.updateAddon(
        req.params.restaurantId,
        req.params.addonId,
        req.body
      );
      return successResponse(res, { addon }, 'Addon updated');
    } catch (error) {
      next(error);
    }
  }

  async deleteAddonGroup(req, res, next) {
    try {
      await menuService.deleteAddonGroup(
        req.params.restaurantId,
        req.params.addonGroupId
      );
      return successResponse(res, null, 'Addon group deleted');
    } catch (error) {
      next(error);
    }
  }

  async deleteAddon(req, res, next) {
    try {
      await menuService.deleteAddon(
        req.params.restaurantId,
        req.params.addonId
      );
      return successResponse(res, null, 'Addon deleted');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new MenuCustomizationController();
