const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const ROLES = require('../../constants/roles');

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    fullName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Full name cannot be empty' },
        len: { args: [2, 100], msg: 'Full name must be between 2 and 100 characters' },
      },
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: {
        name: 'users_email_unique',
        msg: 'An account with this email address already exists',
      },
      validate: {
        isEmail: { msg: 'Must be a valid email address' },
        notEmpty: { msg: 'Email cannot be empty' },
      },
      set(value) {
        this.setDataValue('email', value ? value.trim().toLowerCase() : value);
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Password is required' },
      },
    },
    role: {
      type: DataTypes.ENUM(
        ROLES.SUPER_ADMIN,
        ROLES.RESTAURANT_ADMIN,
        ROLES.MANAGER,
        ROLES.WAITER,
        ROLES.CASHIER,
        ROLES.KITCHEN_STAFF
      ),
      defaultValue: ROLES.RESTAURANT_ADMIN,
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false,
    },
  },
  {
    tableName: 'users',
    timestamps: true,
  }
);

/**
 * Strips sensitive fields (password) when serializing user model to JSON.
 */
User.prototype.toJSON = function () {
  const values = { ...this.get() };
  delete values.password;
  delete values.passwordHash;
  return values;
};

module.exports = User;
