const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const CateringQuote = sequelize.define(
  'CateringQuote',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    requestId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'catering_requests', key: 'id' },
    },
    items: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
      comment: 'Array of quote line items: [{ name, quantity, price }]',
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
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    validUntil: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'catering_quotes',
    timestamps: true,
    indexes: [
      { fields: ['requestId'], name: 'catering_quotes_request_idx' },
    ],
  }
);

module.exports = CateringQuote;
