const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Invoice = sequelize.define(
  'Invoice',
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
    invoiceNumber: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: { name: 'invoices_number_unique_idx' },
    },
    subtotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    discount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    tax: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    serviceCharge: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    deliveryFee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    status: {
      type: DataTypes.ENUM('UNPAID', 'PAID', 'PARTIALLY_PAID', 'VOID'),
      allowNull: false,
      defaultValue: 'UNPAID',
    },
  },
  {
    tableName: 'invoices',
    timestamps: true,
    indexes: [
      { fields: ['orderId'], name: 'invoices_order_idx' },
      { fields: ['invoiceNumber'], unique: true, name: 'invoices_number_idx' },
    ],
  }
);

module.exports = Invoice;
