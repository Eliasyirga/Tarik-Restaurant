const tableService = require('./table.service');
const { successResponse } = require('../../utils/responseFormatter');

class TableController {
  async list(req, res, next) {
    try {
      const { restaurantId } = req.params;
      const { section, status } = req.query;
      const tables = await tableService.list(restaurantId, { section, status });
      return successResponse(res, { tables }, 'Tables retrieved');
    } catch (e) { next(e); }
  }
  async create(req, res, next) {
    try {
      const table = await tableService.create(req.params.restaurantId, req.body);
      return successResponse(res, { table }, 'Table created', 201);
    } catch (e) { next(e); }
  }
  async getById(req, res, next) {
    try {
      const table = await tableService.getById(req.params.restaurantId, req.params.id);
      return successResponse(res, { table }, 'Table retrieved');
    } catch (e) { next(e); }
  }
  async update(req, res, next) {
    try {
      const table = await tableService.update(req.params.restaurantId, req.params.id, req.body);
      return successResponse(res, { table }, 'Table updated');
    } catch (e) { next(e); }
  }
  async updateStatus(req, res, next) {
    try {
      const table = await tableService.updateStatus(req.params.restaurantId, req.params.id, req.body.status);
      return successResponse(res, { table }, 'Table status updated');
    } catch (e) { next(e); }
  }
  async remove(req, res, next) {
    try {
      await tableService.remove(req.params.restaurantId, req.params.id);
      return successResponse(res, null, 'Table deleted');
    } catch (e) { next(e); }
  }
}

module.exports = new TableController();
