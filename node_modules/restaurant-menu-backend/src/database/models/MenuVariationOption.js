const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const MenuVariationOption = sequelize.define(
  'MenuVariationOption',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    variationId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'menu_variations', key: 'id' },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    priceModifier: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
  },
  {
    tableName: 'menu_variation_options',
    timestamps: true,
    indexes: [
      { fields: ['variationId'], name: 'menu_variation_options_variation_idx' },
    ],
  }
);

module.exports = MenuVariationOption;
