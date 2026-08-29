const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const InventoryItem = sequelize.define(
  'InventoryItem',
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
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    sku: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    unit: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: 'pcs',
    },
    minThreshold: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    supplierId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'suppliers', key: 'id' },
    },
  },
  {
    tableName: 'inventory_items',
    timestamps: true,
    indexes: [
      { fields: ['restaurantId'], name: 'inventory_items_restaurant_idx' },
      { fields: ['supplierId'], name: 'inventory_items_supplier_idx' },
    ],
  }
);

module.exports = InventoryItem;
