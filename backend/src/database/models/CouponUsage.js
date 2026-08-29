const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const CouponUsage = sequelize.define(
  'CouponUsage',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    couponId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'coupons', key: 'id' },
    },
    customerId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'customers', key: 'id' },
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'orders', key: 'id' },
    },
  },
  {
    tableName: 'coupon_usages',
    timestamps: true,
    indexes: [
      { fields: ['couponId'], name: 'coupon_usages_coupon_idx' },
      { fields: ['customerId'], name: 'coupon_usages_customer_idx' },
      { fields: ['orderId'], name: 'coupon_usages_order_idx' },
    ],
  }
);

module.exports = CouponUsage;
