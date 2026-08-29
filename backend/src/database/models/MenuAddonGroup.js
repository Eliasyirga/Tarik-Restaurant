const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const MenuAddonGroup = sequelize.define(
  'MenuAddonGroup',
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
    minSelect: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    maxSelect: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
  },
  {
    tableName: 'menu_addon_groups',
    timestamps: true,
    indexes: [
      { fields: ['menuItemId'], name: 'menu_addon_groups_menu_item_idx' },
    ],
  }
);

module.exports = MenuAddonGroup;
