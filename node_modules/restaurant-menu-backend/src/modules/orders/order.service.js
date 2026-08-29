const {
  Order,
  OrderItem,
  OrderItemAddon,
  MenuItem,
  MenuVariationOption,
  MenuAddon,
  Restaurant,
  Customer,
  Table,
  Notification,
} = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const STATUS = require('../../constants/status');
const crypto = require('crypto');
const sequelize = require('../../config/database');

class OrderService {
  /**
   * Place an order (by customer or guest)
   * Calculates all prices strictly from the database!
   */
  async createOrder(restaurantId, orderData, customerId = null) {
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) throw new AppError('Restaurant not found', 404, ERROR_CODES.NOT_FOUND);

    const {
      items,
      orderType = STATUS.ORDER_TYPE.DINE_IN,
      tableId = null,
      deliveryAddress = null,
      specialInstructions = null,
      notes = null,
    } = orderData;

    if (!items || !items.length) {
      throw new AppError('Order must contain at least one item', 400, ERROR_CODES.VALIDATION_ERROR);
    }

    // Verify delivery is enabled if delivery order requested
    if (orderType === STATUS.ORDER_TYPE.DELIVERY && !restaurant.deliveryEnabled) {
      throw new AppError('Delivery is not enabled for this restaurant', 400, 'DELIVERY_DISABLED');
    }

    // Validate table if DINE_IN
    if (tableId) {
      const table = await Table.findOne({ where: { id: tableId, restaurantId } });
      if (!table) throw new AppError('Specified table does not exist', 400, 'INVALID_TABLE');
    }

    // Start transaction
    const transaction = await sequelize.transaction();

    try {
      let calculatedSubtotal = 0;
      const orderItemsToCreate = [];

      for (const item of items) {
        const menuItem = await MenuItem.findOne({
          where: { id: item.menuItemId, restaurantId },
          transaction,
        });

        if (!menuItem) {
          throw new AppError(`Menu item ${item.menuItemId} not found`, 404, ERROR_CODES.NOT_FOUND);
        }

        if (!menuItem.isAvailable) {
          throw new AppError(`Menu item "${menuItem.name}" is currently unavailable`, 400, 'ITEM_UNAVAILABLE');
        }

        // Base price from DB (use discounted price if set)
        let itemUnitPrice = parseFloat(menuItem.discountedPrice || menuItem.price);
        let variationDetails = null;

        // Check variation if selected
        if (item.variationOptionId) {
          const option = await MenuVariationOption.findByPk(item.variationOptionId, {
            transaction,
          });
          if (option) {
            itemUnitPrice += parseFloat(option.priceModifier || 0);
            variationDetails = {
              optionId: option.id,
              optionName: option.name,
              priceModifier: parseFloat(option.priceModifier),
            };
          }
        }

        let lineItemSubtotal = itemUnitPrice * item.quantity;
        const addonRecords = [];

        // Check addons if selected
        if (item.addons && item.addons.length) {
          for (const addonReq of item.addons) {
            const addon = await MenuAddon.findByPk(addonReq.addonId, { transaction });
            if (addon) {
              const addonPrice = parseFloat(addon.price || 0);
              lineItemSubtotal += addonPrice * item.quantity;
              addonRecords.push({
                addonId: addon.id,
                name: addon.name,
                price: addonPrice,
              });
            }
          }
        }

        calculatedSubtotal += lineItemSubtotal;

        orderItemsToCreate.push({
          menuItemId: menuItem.id,
          quantity: item.quantity,
          unitPrice: itemUnitPrice,
          notes: item.notes || null,
          variationDetails,
          addons: addonRecords,
        });
      }

      // Calculate totals
      const taxRate = parseFloat(restaurant.taxRate || 0) / 100;
      const serviceChargeRate = parseFloat(restaurant.serviceChargeRate || 0) / 100;
      const deliveryFee = orderType === STATUS.ORDER_TYPE.DELIVERY ? parseFloat(restaurant.deliveryFee || 0) : 0;

      const tax = calculatedSubtotal * taxRate;
      const serviceCharge = calculatedSubtotal * serviceChargeRate;
      const discount = 0; // Coupons handled in coupon module
      const total = calculatedSubtotal + tax + serviceCharge + deliveryFee - discount;

      const orderNumber = `ORD-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

      const order = await Order.create(
        {
          orderNumber,
          restaurantId,
          customerId,
          tableId,
          orderType,
          subtotal: calculatedSubtotal.toFixed(2),
          tax: tax.toFixed(2),
          serviceCharge: serviceCharge.toFixed(2),
          deliveryFee: deliveryFee.toFixed(2),
          discount: discount.toFixed(2),
          total: total.toFixed(2),
          paymentStatus: STATUS.PAYMENT.PENDING,
          orderStatus: STATUS.ORDER.PENDING,
          deliveryAddress,
          specialInstructions,
          notes,
        },
        { transaction }
      );

      for (const itemData of orderItemsToCreate) {
        const createdOrderItem = await OrderItem.create(
          {
            orderId: order.id,
            menuItemId: itemData.menuItemId,
            quantity: itemData.quantity,
            unitPrice: itemData.unitPrice,
            notes: itemData.notes,
            variationDetails: itemData.variationDetails,
          },
          { transaction }
        );

        if (itemData.addons && itemData.addons.length) {
          for (const addon of itemData.addons) {
            await OrderItemAddon.create(
              {
                orderItemId: createdOrderItem.id,
                addonId: addon.addonId,
                name: addon.name,
                price: addon.price,
              },
              { transaction }
            );
          }
        }
      }

      // Update customer last order timestamp
      if (customerId) {
        await Customer.update({ lastOrderAt: new Date() }, { where: { id: customerId }, transaction });
      }

      await transaction.commit();

      // Trigger in-app notification
      await Notification.create({
        customerId,
        title: 'Order Placed',
        message: `Your order #${order.orderNumber} has been received!`,
        type: 'ORDER_PLACED',
        link: `/orders/${order.id}`,
      }).catch(() => {});

      return this.getOrderById(restaurantId, order.id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  /**
   * Get an order by ID with all items and relations
   */
  async getOrderById(restaurantId, orderId) {
    const order = await Order.findOne({
      where: { id: orderId, restaurantId },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [
            { model: MenuItem, as: 'menuItem', attributes: ['id', 'name', 'image'] },
            { model: OrderItemAddon, as: 'addons' },
          ],
        },
        { model: Table, as: 'table', attributes: ['id', 'tableNumber', 'section'] },
        { model: Customer, as: 'customer', attributes: ['id', 'fullName', 'email', 'phone'] },
      ],
    });

    if (!order) throw new AppError('Order not found', 404, ERROR_CODES.NOT_FOUND);
    return order;
  }

  /**
   * List orders for a restaurant (staff)
   */
  async listOrders(restaurantId, { status, orderType, page = 1, limit = 20 } = {}) {
    const where = { restaurantId };
    if (status) where.orderStatus = status;
    if (orderType) where.orderType = orderType;

    const offset = (page - 1) * limit;

    const { rows, count } = await Order.findAndCountAll({
      where,
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: MenuItem, as: 'menuItem', attributes: ['id', 'name'] }],
        },
        { model: Table, as: 'table', attributes: ['id', 'tableNumber'] },
        { model: Customer, as: 'customer', attributes: ['id', 'fullName', 'phone'] },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      orders: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }

  /**
   * Update order status with strict lifecycle transition checks
   */
  async updateOrderStatus(restaurantId, orderId, newStatus, reason = null) {
    const order = await Order.findOne({ where: { id: orderId, restaurantId } });
    if (!order) throw new AppError('Order not found', 404, ERROR_CODES.NOT_FOUND);

    const validTransitions = {
      [STATUS.ORDER.PENDING]: [STATUS.ORDER.CONFIRMED, STATUS.ORDER.CANCELLED],
      [STATUS.ORDER.CONFIRMED]: [STATUS.ORDER.PREPARING, STATUS.ORDER.CANCELLED],
      [STATUS.ORDER.PREPARING]: [STATUS.ORDER.READY, STATUS.ORDER.CANCELLED],
      [STATUS.ORDER.READY]: [STATUS.ORDER.OUT_FOR_DELIVERY, STATUS.ORDER.COMPLETED, STATUS.ORDER.CANCELLED],
      [STATUS.ORDER.OUT_FOR_DELIVERY]: [STATUS.ORDER.COMPLETED, STATUS.ORDER.CANCELLED],
      [STATUS.ORDER.COMPLETED]: [],
      [STATUS.ORDER.CANCELLED]: [],
    };

    const allowed = validTransitions[order.orderStatus];
    if (!allowed || !allowed.includes(newStatus)) {
      throw new AppError(
        `Invalid status transition from ${order.orderStatus} to ${newStatus}`,
        400,
        'INVALID_STATUS_TRANSITION'
      );
    }

    const updates = { orderStatus: newStatus };
    if (newStatus === STATUS.ORDER.CANCELLED && reason) {
      updates.notes = order.notes ? `${order.notes} | Cancellation reason: ${reason}` : `Cancellation reason: ${reason}`;
    }

    await order.update(updates);

    // Notify customer
    if (order.customerId) {
      await Notification.create({
        customerId: order.customerId,
        title: `Order Status: ${newStatus}`,
        message: `Your order #${order.orderNumber} is now ${newStatus.replace(/_/g, ' ').toLowerCase()}.`,
        type: 'ORDER_STATUS_UPDATE',
        link: `/orders/${order.id}`,
      }).catch(() => {});
    }

    return order;
  }
}

module.exports = new OrderService();
