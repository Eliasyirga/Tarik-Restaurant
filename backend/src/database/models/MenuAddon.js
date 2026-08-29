const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const MenuAddon = sequelize.define(
  'MenuAddon',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    addonGroupId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'menu_addon_groups', key: 'id' },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
  },
  {
    tableName: 'menu_addons',
    timestamps: true,
    indexes: [
      { fields: ['addonGroupId'], name: 'menu_addons_group_idx' },
    ],
  }
);

module.exports = MenuAddon;
