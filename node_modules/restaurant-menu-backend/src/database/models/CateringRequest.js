const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const STATUS = require('../../constants/status');

const CateringRequest = sequelize.define(
  'CateringRequest',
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
    fullName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    eventDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    guestCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 10,
    },
    status: {
      type: DataTypes.ENUM(
        STATUS.CATERING.INQUIRY,
        STATUS.CATERING.REVIEWING,
        STATUS.CATERING.QUOTED,
        STATUS.CATERING.CONFIRMED,
        STATUS.CATERING.PREPARING,
        STATUS.CATERING.COMPLETED,
        STATUS.CATERING.CANCELLED
      ),
      allowNull: false,
      defaultValue: STATUS.CATERING.INQUIRY,
    },
    details: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'catering_requests',
    timestamps: true,
    indexes: [
      { fields: ['restaurantId'], name: 'catering_requests_restaurant_idx' },
      { fields: ['status'], name: 'catering_requests_status_idx' },
    ],
  }
);

module.exports = CateringRequest;
