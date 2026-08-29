const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const STATUS = require('../../constants/status');

const Coupon = sequelize.define(
  'Coupon',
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
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM(
        STATUS.COUPON.PERCENTAGE,
        STATUS.COUPON.FIXED,
        STATUS.COUPON.FREE_DELIVERY
      ),
      allowNull: false,
      defaultValue: STATUS.COUPON.PERCENTAGE,
    },
    value: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    minOrderAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    maxDiscount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    usageLimit: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    usageCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: 'coupons',
    timestamps: true,
    indexes: [
      { fields: ['restaurantId', 'code'], unique: true, name: 'coupons_restaurant_code_idx' },
    ],
  }
);

module.exports = Coupon;
