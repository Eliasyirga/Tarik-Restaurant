const { Customer, Order, Reservation } = require('../../database/models');
const { hashPassword, comparePassword } = require('../../utils/password');
const { signToken, signRefreshToken } = require('../../utils/jwt');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');

class CustomerService {
  /** Register a new customer account */
  async register({ fullName, email, phone, password }) {
    const normalizedEmail = email ? email.trim().toLowerCase() : null;

    if (normalizedEmail) {
      const existing = await Customer.findOne({ where: { email: normalizedEmail } });
      if (existing) {
        throw new AppError('An account with this email already exists', 409, ERROR_CODES.CONFLICT);
      }
    }

    const hashedPassword = password ? await hashPassword(password) : null;

    const customer = await Customer.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone,
      password: hashedPassword,
      isGuest: false,
      isActive: true,
    });

    const accessToken = signToken({ id: customer.id, type: 'customer' });
    const refreshToken = signRefreshToken({ id: customer.id, type: 'customer' });

    return { customer: customer.toJSON(), accessToken, refreshToken };
  }

  /** Authenticate a customer */
  async login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const customer = await Customer.findOne({ where: { email: normalizedEmail } });

    if (!customer || !customer.password) {
      throw new AppError('Invalid email or password', 401, ERROR_CODES.UNAUTHORIZED);
    }
    if (!customer.isActive) {
      throw new AppError('Account is inactive', 401, ERROR_CODES.UNAUTHORIZED);
    }

    const isValid = await comparePassword(password, customer.password);
    if (!isValid) {
      throw new AppError('Invalid email or password', 401, ERROR_CODES.UNAUTHORIZED);
    }

    const accessToken = signToken({ id: customer.id, type: 'customer' });
    const refreshToken = signRefreshToken({ id: customer.id, type: 'customer' });

    return { customer: customer.toJSON(), accessToken, refreshToken };
  }

  /** Get customer profile */
  async getProfile(customerId) {
    const customer = await Customer.findByPk(customerId);
    if (!customer) throw new AppError('Customer not found', 404, ERROR_CODES.NOT_FOUND);
    return customer.toJSON();
  }

  /** Update customer profile */
  async updateProfile(customerId, updates) {
    const customer = await Customer.findByPk(customerId);
    if (!customer) throw new AppError('Customer not found', 404, ERROR_CODES.NOT_FOUND);

    const allowed = ['fullName', 'phone', 'addresses'];
    const updateData = {};
    for (const key of allowed) {
      if (updates[key] !== undefined) updateData[key] = updates[key];
    }

    await customer.update(updateData);
    return customer.toJSON();
  }

  /** Get customer order history */
  async getOrderHistory(customerId, { page = 1, limit = 10 } = {}) {
    const offset = (page - 1) * limit;

    const { rows, count } = await Order.findAndCountAll({
      where: { customerId },
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      orders: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }

  /** Get customer reservation history */
  async getReservationHistory(customerId, { page = 1, limit = 10 } = {}) {
    const offset = (page - 1) * limit;

    const { rows, count } = await Reservation.findAndCountAll({
      where: { customerId },
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      reservations: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }
}

module.exports = new CustomerService();
