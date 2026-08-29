const {
  CateringRequest,
  CateringQuote,
  Restaurant,
} = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const STATUS = require('../../constants/status');

class CateringService {
  /**
   * Submit a catering inquiry (public)
   */
  async submitInquiry(restaurantId, data) {
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) throw new AppError('Restaurant not found', 404, ERROR_CODES.NOT_FOUND);
    if (!restaurant.cateringEnabled) {
      throw new AppError('Catering service is not enabled for this restaurant', 400, 'CATERING_DISABLED');
    }

    const { fullName, email, phone, eventDate, guestCount, details } = data;

    const request = await CateringRequest.create({
      restaurantId,
      fullName,
      email,
      phone,
      eventDate,
      guestCount,
      details,
      status: STATUS.CATERING.INQUIRY,
    });

    return request;
  }

  /**
   * List catering requests for a restaurant
   */
  async listRequests(restaurantId, { status, page = 1, limit = 20 } = {}) {
    const where = { restaurantId };
    if (status) where.status = status;

    const offset = (page - 1) * limit;

    const { rows, count } = await CateringRequest.findAndCountAll({
      where,
      include: [{ model: CateringQuote, as: 'quote' }],
      order: [['eventDate', 'ASC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      requests: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }

  /**
   * Create or update a catering quote for a request
   */
  async createQuote(restaurantId, requestId, { items, tax = 0, serviceCharge = 0, total, validUntil, notes }) {
    const request = await CateringRequest.findOne({ where: { id: requestId, restaurantId } });
    if (!request) throw new AppError('Catering request not found', 404, ERROR_CODES.NOT_FOUND);

    let quote = await CateringQuote.findOne({ where: { requestId } });
    if (quote) {
      await quote.update({ items, tax, serviceCharge, total, validUntil, notes });
    } else {
      quote = await CateringQuote.create({
        requestId,
        items,
        tax,
        serviceCharge,
        total,
        validUntil,
        notes,
      });
    }

    await request.update({ status: STATUS.CATERING.QUOTED });
    return quote;
  }

  /**
   * Update catering status
   */
  async updateStatus(restaurantId, requestId, status) {
    const request = await CateringRequest.findOne({ where: { id: requestId, restaurantId } });
    if (!request) throw new AppError('Catering request not found', 404, ERROR_CODES.NOT_FOUND);

    await request.update({ status });
    return request;
  }
}

module.exports = new CateringService();
