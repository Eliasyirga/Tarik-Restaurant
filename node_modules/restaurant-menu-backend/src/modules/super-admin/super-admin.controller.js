const superAdminService = require('./super-admin.service');
const { successResponse, paginatedResponse } = require('../../utils/responseFormatter');

class SuperAdminController {
  async getSystemStats(req, res, next) {
    try {
      const stats = await superAdminService.getSystemStats();
      return successResponse(res, { stats }, 'System statistics retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getAllRestaurants(req, res, next) {
    try {
      const { page, limit, status } = req.query;
      const result = await superAdminService.getAllRestaurants({ page, limit, status });
      return paginatedResponse(res, result.restaurants, result.pagination, 'All restaurants list');
    } catch (error) {
      next(error);
    }
  }

  async updateRestaurantStatus(req, res, next) {
    try {
      const restaurant = await superAdminService.updateRestaurantStatus(
        req.params.id,
        req.body.status
      );
      return successResponse(res, { restaurant }, 'Restaurant status updated');
    } catch (error) {
      next(error);
    }
  }

  async getAllUsers(req, res, next) {
    try {
      const { page, limit, role } = req.query;
      const result = await superAdminService.getAllUsers({ page, limit, role });
      return paginatedResponse(res, result.users, result.pagination, 'All users list');
    } catch (error) {
      next(error);
    }
  }

  async getAuditLogs(req, res, next) {
    try {
      const { page, limit, module } = req.query;
      const result = await superAdminService.getAuditLogs({ page, limit, module });
      return paginatedResponse(res, result.auditLogs, result.pagination, 'Audit logs retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new SuperAdminController();
