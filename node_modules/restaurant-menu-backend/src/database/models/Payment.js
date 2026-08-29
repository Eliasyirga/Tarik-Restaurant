const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const STATUS = require('../../constants/status');

const Payment = sequelize.define(
  'Payment',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'orders', key: 'id' },
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    method: {
      type: DataTypes.ENUM(
        STATUS.PAYMENT_METHOD.CASH,
        STATUS.PAYMENT_METHOD.CARD,
        STATUS.PAYMENT_METHOD.BANK_TRANSFER,
        STATUS.PAYMENT_METHOD.MOBILE_MONEY,
        STATUS.PAYMENT_METHOD.ONLINE
      ),
      allowNull: false,
      defaultValue: STATUS.PAYMENT_METHOD.CASH,
    },
    status: {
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
    transactionReference: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    paymentGatewayDetails: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    refundedAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
  },
  {
    tableName: 'payments',
    timestamps: true,
    indexes: [
      { fields: ['orderId'], name: 'payments_order_idx' },
      { fields: ['status'], name: 'payments_status_idx' },
    ],
  }
);

module.exports = Payment;
