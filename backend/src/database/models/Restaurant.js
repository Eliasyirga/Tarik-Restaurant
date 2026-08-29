const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const STATUS = require('../../constants/status');

const Restaurant = sequelize.define(
  'Restaurant',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    ownerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    name: { type: DataTypes.STRING(150), allowNull: false },
    slug: { type: DataTypes.STRING(150), allowNull: false, unique: true },
    logo: { type: DataTypes.STRING(500), allowNull: true },
    coverImage: { type: DataTypes.STRING(500), allowNull: true },
    description: { type: DataTypes.TEXT, allowNull: true },
    phone: { type: DataTypes.STRING(50), allowNull: true },
    email: { type: DataTypes.STRING(255), allowNull: true },
    address: { type: DataTypes.TEXT, allowNull: true },
    website: { type: DataTypes.STRING(255), allowNull: true },
    socialLinks: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
      comment: '{ facebook, instagram, twitter, tiktok }',
    },
    openingHours: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
      comment: '{ monday: { open: "08:00", close: "22:00", closed: false }, ... }',
    },
    currency: { type: DataTypes.STRING(10), allowNull: false, defaultValue: 'ETB' },
    timezone: { type: DataTypes.STRING(60), allowNull: true, defaultValue: 'Africa/Addis_Ababa' },
    taxRate: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false,
      defaultValue: 0,
      comment: 'Tax percentage e.g. 15 for 15%',
    },
    serviceChargeRate: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false,
      defaultValue: 0,
      comment: 'Service charge percentage e.g. 5 for 5%',
    },
    deliveryEnabled: { type: DataTypes.BOOLEAN, defaultValue: false },
    deliveryFee: { type: DataTypes.DECIMAL(10, 2), allowNull: true, defaultValue: 0 },
    deliveryRadiusKm: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
    reservationEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
    cateringEnabled: { type: DataTypes.BOOLEAN, defaultValue: false },
    status: {
      type: DataTypes.ENUM(
        STATUS.RESTAURANT.ACTIVE,
        STATUS.RESTAURANT.INACTIVE,
        STATUS.RESTAURANT.PENDING
      ),
      defaultValue: STATUS.RESTAURANT.ACTIVE,
      allowNull: false,
    },
  },
  {
    tableName: 'restaurants',
    timestamps: true,
    indexes: [
      { fields: ['slug'], unique: true, name: 'restaurants_slug_idx' },
      { fields: ['ownerId'], name: 'restaurants_owner_idx' },
    ],
  }
);

module.exports = Restaurant;
