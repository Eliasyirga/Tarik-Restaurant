const invoiceService = require('./invoice.service');
const { successResponse, paginatedResponse } = require('../../utils/responseFormatter');

class InvoiceController {
  async getByInvoiceNumber(req, res, next) {
    try {
      const invoice = await invoiceService.getByInvoiceNumber(req.params.invoiceNumber);
      return successResponse(res, { invoice }, 'Invoice retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async listInvoices(req, res, next) {
    try {
      const { page, limit } = req.query;
      const result = await invoiceService.listInvoices(req.params.restaurantId, { page, limit });
      return paginatedResponse(res, result.invoices, result.pagination, 'Invoices retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new InvoiceController();
