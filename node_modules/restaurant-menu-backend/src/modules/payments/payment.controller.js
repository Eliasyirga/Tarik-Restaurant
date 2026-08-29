const paymentService = require('./payment.service');
const { successResponse } = require('../../utils/responseFormatter');

class PaymentController {
  async processPayment(req, res, next) {
    try {
      const payment = await paymentService.processPayment(
        req.params.restaurantId,
        req.params.orderId,
        req.body
      );
      return successResponse(res, { payment }, 'Payment processed successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async refundPayment(req, res, next) {
    try {
      const payment = await paymentService.refundPayment(
        req.params.restaurantId,
        req.params.id,
        req.body
      );
      return successResponse(res, { payment }, 'Refund processed successfully');
    } catch (error) {
      next(error);
    }
  }

  async getOrderPayments(req, res, next) {
    try {
      const payments = await paymentService.getOrderPayments(
        req.params.restaurantId,
        req.params.orderId
      );
      return successResponse(res, { payments }, 'Payments retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PaymentController();
