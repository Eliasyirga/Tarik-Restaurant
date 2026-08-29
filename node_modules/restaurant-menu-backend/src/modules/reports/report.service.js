const {
  Order,
  OrderItem,
  MenuItem,
  Payment,
  Reservation,
  User,
} = require('../../database/models');
const STATUS = require('../../constants/status');
const { Op, Sequelize } = require('sequelize');

class ReportService {
  /**
   * Get overall restaurant dashboard KPIs
   */
  async getDashboardKPIs(restaurantId) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const completedOrders = await Order.findAll({
      where: {
        restaurantId,
        orderStatus: STATUS.ORDER.COMPLETED,
      },
      attributes: ['total'],
    });

    const totalRevenue = completedOrders.reduce((sum, o) => sum + parseFloat(o.total || 0), 0);
    const totalOrders = completedOrders.length;
    const averageOrderValue = totalOrders > 0 ? (totalRevenue / totalOrders).toFixed(2) : 0;

    const todayOrdersCount = await Order.count({
      where: {
        restaurantId,
        createdAt: { [Op.gte]: today },
      },
    });

    const pendingReservationsCount = await Reservation.count({
      where: {
        restaurantId,
        status: STATUS.RESERVATION.PENDING,
      },
    });

    const staffCount = await User.count({
      where: {
        restaurantId,
        isActive: true,
      },
    });

    return {
      totalRevenue: totalRevenue.toFixed(2),
      totalOrders,
      averageOrderValue,
      todayOrdersCount,
      pendingReservationsCount,
      activeStaffCount: staffCount,
    };
  }

  /**
   * Get top selling menu items
   */
  async getTopSellingItems(restaurantId, limit = 5) {
    const items = await OrderItem.findAll({
      attributes: [
        'menuItemId',
        [Sequelize.fn('SUM', Sequelize.col('OrderItem.quantity')), 'totalQuantitySold'],
        [Sequelize.literal('SUM("OrderItem"."quantity" * "OrderItem"."unitPrice")'), 'totalRevenue'],
      ],
      include: [
        {
          model: Order,
          as: 'order',
          where: { restaurantId, orderStatus: STATUS.ORDER.COMPLETED },
          attributes: [],
        },
        {
          model: MenuItem,
          as: 'menuItem',
          attributes: ['id', 'name', 'price', 'image'],
        },
      ],
      group: ['OrderItem.menuItemId', 'menuItem.id', 'menuItem.name', 'menuItem.price', 'menuItem.image'],
      order: [[Sequelize.literal('"totalQuantitySold"'), 'DESC']],
      limit: parseInt(limit),
      raw: false,
    });

    return items;
  }

  /**
   * Get payment methods breakdown
   */
  async getPaymentMethodBreakdown(restaurantId) {
    const payments = await Payment.findAll({
      attributes: [
        'method',
        [Sequelize.fn('COUNT', Sequelize.col('Payment.id')), 'transactionCount'],
        [Sequelize.fn('SUM', Sequelize.col('amount')), 'totalCollected'],
      ],
      include: [
        {
          model: Order,
          as: 'order',
          where: { restaurantId },
          attributes: [],
        },
      ],
      where: { status: STATUS.PAYMENT.PAID },
      group: ['Payment.method'],
    });

    return payments;
  }
}

module.exports = new ReportService();
