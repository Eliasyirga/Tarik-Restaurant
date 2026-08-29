const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const STATUS = require('../../constants/status');

const Review = sequelize.define(
  'Review',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    restaurantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'restaurants', key: 'id' },
    },
    customerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'customers', key: 'id' },
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'orders', key: 'id' },
    },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5,
      },
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(
        STATUS.REVIEW.PENDING,
        STATUS.REVIEW.APPROVED,
        STATUS.REVIEW.REJECTED
      ),
      allowNull: false,
      defaultValue: STATUS.REVIEW.PENDING,
    },
  },
  {
    tableName: 'reviews',
    timestamps: true,
    indexes: [
      { fields: ['restaurantId'], name: 'reviews_restaurant_idx' },
      { fields: ['customerId'], name: 'reviews_customer_idx' },
      { fields: ['orderId'], name: 'reviews_order_idx' },
    ],
  }
);

module.exports = Review;
