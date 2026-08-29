const reportService = require('./report.service');
const { successResponse } = require('../../utils/responseFormatter');

class ReportController {
  async getDashboardKPIs(req, res, next) {
    try {
      const kpis = await reportService.getDashboardKPIs(req.params.restaurantId);
      return successResponse(res, { kpis }, 'Dashboard KPIs retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getTopSellingItems(req, res, next) {
    try {
      const { limit } = req.query;
      const items = await reportService.getTopSellingItems(req.params.restaurantId, limit);
      return successResponse(res, { items }, 'Top selling items retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getPaymentMethodBreakdown(req, res, next) {
    try {
      const breakdown = await reportService.getPaymentMethodBreakdown(req.params.restaurantId);
      return successResponse(res, { breakdown }, 'Payment methods breakdown retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ReportController();
