const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const STATUS = require('../../constants/status');

const QrCode = sequelize.define(
  'QrCode',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    restaurantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'restaurants',
        key: 'id',
      },
    },
    type: {
      type: DataTypes.ENUM(
        STATUS.QR_CODE_TYPES.MENU_URL,
        STATUS.QR_CODE_TYPES.TABLE_QR
      ),
      defaultValue: STATUS.QR_CODE_TYPES.MENU_URL,
      allowNull: false,
    },
    value: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    qrImageUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    tableNumber: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
  },
  {
    tableName: 'qr_codes',
    timestamps: true,
  }
);

module.exports = QrCode;
