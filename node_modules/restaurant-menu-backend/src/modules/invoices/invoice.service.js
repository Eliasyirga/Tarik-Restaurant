const {
  Invoice,
  InvoiceItem,
  Order,
  Restaurant,
  Customer,
} = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');

class InvoiceService {
  /**
   * Get invoice by invoice number (publicly accessible by customers with link)
   */
  async getByInvoiceNumber(invoiceNumber) {
    const invoice = await Invoice.findOne({
      where: { invoiceNumber },
      include: [
        { model: InvoiceItem, as: 'items' },
        {
          model: Order,
          as: 'order',
          include: [
            {
              model: Restaurant,
              as: 'restaurant',
              attributes: ['name', 'phone', 'email', 'address', 'currency'],
            },
            {
              model: Customer,
              as: 'customer',
              attributes: ['fullName', 'email', 'phone'],
            },
          ],
        },
      ],
    });

    if (!invoice) throw new AppError('Invoice not found', 404, ERROR_CODES.NOT_FOUND);
    return invoice;
  }

  /**
   * List invoices for a restaurant
   */
  async listInvoices(restaurantId, { page = 1, limit = 20 } = {}) {
    const offset = (page - 1) * limit;

    const { rows, count } = await Invoice.findAndCountAll({
      include: [
        {
          model: Order,
          as: 'order',
          where: { restaurantId },
          include: [{ model: Customer, as: 'customer', attributes: ['fullName'] }],
        },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      invoices: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }
}

module.exports = new InvoiceService();
