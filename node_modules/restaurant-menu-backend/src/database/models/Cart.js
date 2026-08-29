const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Cart = sequelize.define(
  'Cart',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    customerId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'customers', key: 'id' },
    },
    guestSessionId: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    restaurantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'restaurants', key: 'id' },
    },
  },
  {
    tableName: 'carts',
    timestamps: true,
    indexes: [
      { fields: ['customerId'], name: 'carts_customer_idx' },
      { fields: ['guestSessionId'], name: 'carts_guest_session_idx' },
      { fields: ['restaurantId'], name: 'carts_restaurant_idx' },
    ],
  }
);

module.exports = Cart;
