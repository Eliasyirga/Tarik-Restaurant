const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const CartItem = sequelize.define(
  'CartItem',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    cartId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'carts', key: 'id' },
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
    variationOptionId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'menu_variation_options', key: 'id' },
    },
    addons: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: [],
      comment: 'Array of selected addons: [{ addonId, quantity }]',
    },
  },
  {
    tableName: 'cart_items',
    timestamps: true,
    indexes: [
      { fields: ['cartId'], name: 'cart_items_cart_idx' },
      { fields: ['menuItemId'], name: 'cart_items_menu_item_idx' },
    ],
  }
);

module.exports = CartItem;
