const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const OrderItemAddon = sequelize.define(
  'OrderItemAddon',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    orderItemId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'order_items', key: 'id' },
    },
    addonId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'menu_addons', key: 'id' },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
  },
  {
    tableName: 'order_item_addons',
    timestamps: true,
    indexes: [
      { fields: ['orderItemId'], name: 'order_item_addons_item_idx' },
      { fields: ['addonId'], name: 'order_item_addons_addon_idx' },
    ],
  }
);

module.exports = OrderItemAddon;
