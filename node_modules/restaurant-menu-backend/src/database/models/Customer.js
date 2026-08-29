const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Customer = sequelize.define(
  'Customer',
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    restaurantId: {
      type: DataTypes.UUID,
      allowNull: true,
      comment: 'Null for platform-wide customers',
    },
    fullName: { type: DataTypes.STRING(100), allowNull: false },
    email: {
      type: DataTypes.STRING(255),
      allowNull: true,
      unique: { name: 'customers_email_unique' },
      set(value) {
        this.setDataValue('email', value ? value.trim().toLowerCase() : null);
      },
    },
    phone: { type: DataTypes.STRING(30), allowNull: true },
    password: { type: DataTypes.STRING(255), allowNull: true, comment: 'Null for guest orders' },
    addresses: {
      type: DataTypes.JSONB,
      defaultValue: [],
      comment: 'Array of saved delivery addresses',
    },
    isGuest: { type: DataTypes.BOOLEAN, defaultValue: true },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    lastOrderAt: { type: DataTypes.DATE, allowNull: true },
  },
  {
    tableName: 'customers',
    timestamps: true,
    indexes: [
      { fields: ['email'], name: 'customers_email_idx' },
      { fields: ['phone'], name: 'customers_phone_idx' },
    ],
  }
);

Customer.prototype.toJSON = function () {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = Customer;
