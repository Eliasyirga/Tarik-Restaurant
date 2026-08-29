const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const STATUS = require('../../constants/status');

const Order = sequelize.define(
  'Order',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    orderNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    restaurantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'restaurants', key: 'id' },
    },
    customerId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'customers', key: 'id' },
    },
    tableId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'tables', key: 'id' },
    },
    orderType: {
      type: DataTypes.ENUM(
        STATUS.ORDER_TYPE.DINE_IN,
        STATUS.ORDER_TYPE.PICKUP,
        STATUS.ORDER_TYPE.DELIVERY,
        STATUS.ORDER_TYPE.ONLINE,
        STATUS.ORDER_TYPE.CATERING
      ),
      allowNull: false,
      defaultValue: STATUS.ORDER_TYPE.DINE_IN,
    },
    subtotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    discount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    tax: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    serviceCharge: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    deliveryFee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    paymentStatus: {
      type: DataTypes.ENUM(
        STATUS.PAYMENT.PENDING,
        STATUS.PAYMENT.PROCESSING,
        STATUS.PAYMENT.PAID,
        STATUS.PAYMENT.PARTIAL,
        STATUS.PAYMENT.FAILED,
        STATUS.PAYMENT.REFUNDED
      ),
      allowNull: false,
      defaultValue: STATUS.PAYMENT.PENDING,
    },
    orderStatus: {
      type: DataTypes.ENUM(
        STATUS.ORDER.PENDING,
        STATUS.ORDER.CONFIRMED,
        STATUS.ORDER.PREPARING,
        STATUS.ORDER.READY,
        STATUS.ORDER.OUT_FOR_DELIVERY,
        STATUS.ORDER.COMPLETED,
        STATUS.ORDER.CANCELLED
      ),
      allowNull: false,
      defaultValue: STATUS.ORDER.PENDING,
    },
    deliveryAddress: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    specialInstructions: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'orders',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['orderNumber'],
        name: 'orders_number_unique',
      },
      {
        fields: ['restaurantId', 'orderStatus'],
        name: 'orders_restaurant_status_idx',
      },
    ],
  }
);

module.exports = Order;
