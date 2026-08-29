const customerService = require('./customer.service');
const { successResponse, paginatedResponse } = require('../../utils/responseFormatter');

class CustomerController {
  async register(req, res, next) {
    try {
      const data = await customerService.register(req.body);
      return successResponse(res, data, 'Customer registered successfully', 201);
    } catch (error) { next(error); }
  }

  async login(req, res, next) {
    try {
      const data = await customerService.login(req.body);
      return successResponse(res, data, 'Login successful');
    } catch (error) { next(error); }
  }

  async getProfile(req, res, next) {
    try {
      const customer = await customerService.getProfile(req.customer.id);
      return successResponse(res, { customer }, 'Profile retrieved');
    } catch (error) { next(error); }
  }

  async updateProfile(req, res, next) {
    try {
      const customer = await customerService.updateProfile(req.customer.id, req.body);
      return successResponse(res, { customer }, 'Profile updated successfully');
    } catch (error) { next(error); }
  }

  async getOrderHistory(req, res, next) {
    try {
      const { page, limit } = req.query;
      const result = await customerService.getOrderHistory(req.customer.id, { page, limit });
      return paginatedResponse(res, result.orders, result.pagination, 'Order history retrieved');
    } catch (error) { next(error); }
  }

  async getReservationHistory(req, res, next) {
    try {
      const { page, limit } = req.query;
      const result = await customerService.getReservationHistory(req.customer.id, { page, limit });
      return paginatedResponse(res, result.reservations, result.pagination, 'Reservation history retrieved');
    } catch (error) { next(error); }
  }
}

module.exports = new CustomerController();
