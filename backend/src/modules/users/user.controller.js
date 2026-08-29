const userService = require('./user.service');
const { successResponse, paginatedResponse } = require('../../utils/responseFormatter');

class UserController {
  async listStaff(req, res, next) {
    try {
      const { page, limit, role, isActive } = req.query;
      const result = await userService.listStaff(req.user, { page, limit, role, isActive });
      return paginatedResponse(res, result.users, result.pagination, 'Staff list retrieved');
    } catch (error) { next(error); }
  }

  async createStaff(req, res, next) {
    try {
      const staff = await userService.createStaff(req.user, req.body);
      return successResponse(res, { user: staff }, 'Staff member created successfully', 201);
    } catch (error) { next(error); }
  }

  async getStaffById(req, res, next) {
    try {
      const user = await userService.getStaffById(req.user, req.params.id);
      return successResponse(res, { user }, 'Staff member retrieved');
    } catch (error) { next(error); }
  }

  async updateStaff(req, res, next) {
    try {
      const user = await userService.updateStaff(req.user, req.params.id, req.body);
      return successResponse(res, { user }, 'Staff member updated successfully');
    } catch (error) { next(error); }
  }

  async deactivateStaff(req, res, next) {
    try {
      const user = await userService.deactivateStaff(req.user, req.params.id);
      return successResponse(res, { user }, 'Staff member deactivated');
    } catch (error) { next(error); }
  }

  async reactivateStaff(req, res, next) {
    try {
      const user = await userService.reactivateStaff(req.user, req.params.id);
      return successResponse(res, { user }, 'Staff member reactivated');
    } catch (error) { next(error); }
  }
}

module.exports = new UserController();
