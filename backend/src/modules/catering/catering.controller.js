const cateringService = require('./catering.service');
const { successResponse, paginatedResponse } = require('../../utils/responseFormatter');

class CateringController {
  async submitInquiry(req, res, next) {
    try {
      const request = await cateringService.submitInquiry(
        req.params.restaurantId,
        req.body
      );
      return successResponse(res, { request }, 'Catering inquiry submitted successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async listRequests(req, res, next) {
    try {
      const { status, page, limit } = req.query;
      const result = await cateringService.listRequests(req.params.restaurantId, { status, page, limit });
      return paginatedResponse(res, result.requests, result.pagination, 'Catering requests retrieved');
    } catch (error) {
      next(error);
    }
  }

  async createQuote(req, res, next) {
    try {
      const quote = await cateringService.createQuote(
        req.params.restaurantId,
        req.params.id,
        req.body
      );
      return successResponse(res, { quote }, 'Catering quote generated successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const request = await cateringService.updateStatus(
        req.params.restaurantId,
        req.params.id,
        req.body.status
      );
      return successResponse(res, { request }, 'Catering request status updated');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CateringController();
