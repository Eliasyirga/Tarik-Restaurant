const orderService = require('./order.service');
const { successResponse, paginatedResponse } = require('../../utils/responseFormatter');

class OrderController {
  async placeOrder(req, res, next) {
    try {
      const customerId = req.customer ? req.customer.id : (req.user ? req.user.id : null);
      const order = await orderService.createOrder(
        req.params.restaurantId,
        req.body,
        customerId
      );
      return successResponse(res, { order }, 'Order placed successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getOrderById(req, res, next) {
    try {
      const order = await orderService.getOrderById(
        req.params.restaurantId,
        req.params.id
      );
      return successResponse(res, { order }, 'Order retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async listOrders(req, res, next) {
    try {
      const { status, orderType, page, limit } = req.query;
      const result = await orderService.listOrders(req.params.restaurantId, {
        status,
        orderType,
        page,
        limit,
      });
      return paginatedResponse(res, result.orders, result.pagination, 'Orders retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateOrderStatus(req, res, next) {
    try {
      const { status, reason } = req.body;
      const order = await orderService.updateOrderStatus(
        req.params.restaurantId,
        req.params.id,
        status,
        reason
      );
      return successResponse(res, { order }, 'Order status updated successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OrderController();
