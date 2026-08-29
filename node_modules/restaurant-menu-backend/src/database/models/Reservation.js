const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const STATUS = require('../../constants/status');

const Reservation = sequelize.define(
  'Reservation',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    reservationNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    restaurantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'restaurants', key: 'id' },
    },
    customerId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'customers', key: 'id' },
    },
    tableId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'tables', key: 'id' },
    },
    customerName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    customerEmail: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    customerPhone: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    reservationDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    reservationTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    durationMinutes: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 120,
    },
    guestCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 2,
    },
    tablePreference: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    specialRequests: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(
        STATUS.RESERVATION.PENDING,
        STATUS.RESERVATION.CONFIRMED,
        STATUS.RESERVATION.SEATED,
        STATUS.RESERVATION.COMPLETED,
        STATUS.RESERVATION.CANCELLED,
        STATUS.RESERVATION.NO_SHOW
      ),
      allowNull: false,
      defaultValue: STATUS.RESERVATION.PENDING,
    },
  },
  {
    tableName: 'reservations',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['reservationNumber'],
        name: 'reservations_number_unique',
      },
      {
        fields: ['restaurantId', 'reservationDate'],
        name: 'reservations_date_idx',
      },
    ],
  }
);

module.exports = Reservation;
