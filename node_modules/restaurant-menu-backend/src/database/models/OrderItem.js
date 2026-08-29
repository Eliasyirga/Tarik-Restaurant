const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const OrderItem = sequelize.define(
  'OrderItem',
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
    menuItemId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'menu_items', key: 'id' },
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        min: 1,
      },
    },
    unitPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    variationDetails: {
      type: DataTypes.JSONB,
      allowNull: true,
      comment: '{ variationName, optionName, priceModifier }',
    },
  },
  {
    tableName: 'order_items',
    timestamps: true,
    indexes: [
      { fields: ['orderId'], name: 'order_items_order_idx' },
      { fields: ['menuItemId'], name: 'order_items_menu_item_idx' },
    ],
  }
);

module.exports = OrderItem;
