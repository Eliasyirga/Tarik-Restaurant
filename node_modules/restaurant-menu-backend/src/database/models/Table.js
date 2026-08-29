const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const STATUS = require('../../constants/status');

const Table = sequelize.define(
  'Table',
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
    tableNumber: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 2,
    },
    section: {
      type: DataTypes.STRING(100),
      allowNull: true,
      defaultValue: 'Main Hall',
      comment: 'e.g. Balcony, VIP, Main Hall, Garden',
    },
    status: {
      type: DataTypes.ENUM(
        STATUS.TABLE.AVAILABLE,
        STATUS.TABLE.RESERVED,
        STATUS.TABLE.OCCUPIED,
        STATUS.TABLE.CLEANING,
        STATUS.TABLE.UNAVAILABLE
      ),
      allowNull: false,
      defaultValue: STATUS.TABLE.AVAILABLE,
    },
  },
  {
    tableName: 'tables',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['restaurantId', 'tableNumber'],
        name: 'tables_restaurant_number_unique',
      },
    ],
  }
);

module.exports = Table;
