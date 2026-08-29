const {
  Order,
  OrderItem,
  OrderItemAddon,
  MenuItem,
  Table,
} = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const STATUS = require('../../constants/status');
const { Op } = require('sequelize');

class KitchenService {
  /**
   * Get active orders for kitchen display (CONFIRMED and PREPARING)
   */
  async getActiveOrders(restaurantId) {
    const orders = await Order.findAll({
      where: {
        restaurantId,
        orderStatus: {
          [Op.in]: [STATUS.ORDER.CONFIRMED, STATUS.ORDER.PREPARING],
        },
      },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [
            { model: MenuItem, as: 'menuItem', attributes: ['id', 'name', 'preparationTime'] },
            { model: OrderItemAddon, as: 'addons' },
          ],
        },
        { model: Table, as: 'table', attributes: ['id', 'tableNumber', 'section'] },
      ],
      order: [['createdAt', 'ASC']],
    });

    return orders;
  }

  /**
   * Accept an order into preparation (CONFIRMED -> PREPARING)
   */
  async acceptOrder(restaurantId, orderId) {
    const order = await Order.findOne({ where: { id: orderId, restaurantId } });
    if (!order) throw new AppError('Order not found', 404, ERROR_CODES.NOT_FOUND);

    if (order.orderStatus !== STATUS.ORDER.CONFIRMED) {
      throw new AppError(`Cannot accept order with status ${order.orderStatus}`, 400, 'INVALID_TRANSITION');
    }

    await order.update({ orderStatus: STATUS.ORDER.PREPARING });
    return order;
  }

  /**
   * Mark an order as ready (PREPARING -> READY)
   */
  async markOrderReady(restaurantId, orderId) {
    const order = await Order.findOne({ where: { id: orderId, restaurantId } });
    if (!order) throw new AppError('Order not found', 404, ERROR_CODES.NOT_FOUND);

    if (order.orderStatus !== STATUS.ORDER.PREPARING) {
      throw new AppError(`Cannot mark order as ready with status ${order.orderStatus}`, 400, 'INVALID_TRANSITION');
    }

    await order.update({ orderStatus: STATUS.ORDER.READY });
    return order;
  }
}

module.exports = new KitchenService();
