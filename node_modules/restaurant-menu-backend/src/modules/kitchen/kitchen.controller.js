const kitchenService = require('./kitchen.service');
const { successResponse } = require('../../utils/responseFormatter');

class KitchenController {
  async getActiveOrders(req, res, next) {
    try {
      const orders = await kitchenService.getActiveOrders(req.params.restaurantId);
      return successResponse(res, { orders }, 'Active kitchen orders retrieved');
    } catch (error) {
      next(error);
    }
  }

  async acceptOrder(req, res, next) {
    try {
      const order = await kitchenService.acceptOrder(
        req.params.restaurantId,
        req.params.id
      );
      return successResponse(res, { order }, 'Order moved to preparing state');
    } catch (error) {
      next(error);
    }
  }

  async markOrderReady(req, res, next) {
    try {
      const order = await kitchenService.markOrderReady(
        req.params.restaurantId,
        req.params.id
      );
      return successResponse(res, { order }, 'Order marked as ready');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new KitchenController();
