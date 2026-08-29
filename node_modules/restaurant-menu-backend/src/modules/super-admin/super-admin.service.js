const {
  User,
  Restaurant,
  Order,
  AuditLog,
} = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const STATUS = require('../../constants/status');

class SuperAdminService {
  async getSystemStats() {
    const totalUsers = await User.count();
    const totalRestaurants = await Restaurant.count();
    const activeRestaurants = await Restaurant.count({
      where: { status: STATUS.RESTAURANT.ACTIVE },
    });
    const totalOrders = await Order.count();

    const completedOrders = await Order.findAll({
      where: { orderStatus: STATUS.ORDER.COMPLETED },
      attributes: ['total'],
    });
    const platformRevenue = completedOrders.reduce((sum, o) => sum + parseFloat(o.total || 0), 0);

    return {
      totalUsers,
      totalRestaurants,
      activeRestaurants,
      totalOrders,
      platformRevenue: platformRevenue.toFixed(2),
    };
  }

  async getAllRestaurants({ page = 1, limit = 20, status } = {}) {
    const where = {};
    if (status) where.status = status;
    const offset = (page - 1) * limit;

    const { rows, count } = await Restaurant.findAndCountAll({
      where,
      include: [{ model: User, as: 'owner', attributes: ['id', 'fullName', 'email'] }],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      restaurants: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }

  async updateRestaurantStatus(restaurantId, status) {
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) throw new AppError('Restaurant not found', 404, ERROR_CODES.NOT_FOUND);

    await restaurant.update({ status });
    return restaurant;
  }

  async getAllUsers({ page = 1, limit = 20, role } = {}) {
    const where = {};
    if (role) where.role = role;
    const offset = (page - 1) * limit;

    const { rows, count } = await User.findAndCountAll({
      where,
      attributes: { exclude: ['password', 'passwordResetToken', 'passwordResetExpires'] },
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      users: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }

  async getAuditLogs({ page = 1, limit = 50, module } = {}) {
    const where = {};
    if (module) where.module = module;
    const offset = (page - 1) * limit;

    const { rows, count } = await AuditLog.findAndCountAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['id', 'fullName', 'email', 'role'] }],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      auditLogs: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }
}

module.exports = new SuperAdminService();
