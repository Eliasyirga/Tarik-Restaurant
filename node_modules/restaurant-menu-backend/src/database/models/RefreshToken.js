const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const RefreshToken = sequelize.define(
  'RefreshToken',
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    token: { type: DataTypes.STRING(512), allowNull: false, unique: true },
    expiresAt: { type: DataTypes.DATE, allowNull: false },
    isRevoked: { type: DataTypes.BOOLEAN, defaultValue: false },
    replacedByToken: { type: DataTypes.STRING(512), allowNull: true },
    userAgent: { type: DataTypes.STRING(500), allowNull: true },
    ipAddress: { type: DataTypes.STRING(50), allowNull: true },
  },
  {
    tableName: 'refresh_tokens',
    timestamps: true,
    indexes: [
      { fields: ['userId'], name: 'refresh_tokens_user_idx' },
      { fields: ['token'], unique: true, name: 'refresh_tokens_token_idx' },
    ],
  }
);

module.exports = RefreshToken;
