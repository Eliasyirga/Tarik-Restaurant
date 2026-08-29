const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const MenuVariation = sequelize.define(
  'MenuVariation',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    menuItemId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'menu_items', key: 'id' },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
  },
  {
    tableName: 'menu_variations',
    timestamps: true,
    indexes: [
      { fields: ['menuItemId'], name: 'menu_variations_menu_item_idx' },
    ],
  }
);

module.exports = MenuVariation;
