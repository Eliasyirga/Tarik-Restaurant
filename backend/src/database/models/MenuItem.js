const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const MenuItem = sequelize.define(
  'MenuItem',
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
    categoryId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'categories', key: 'id' },
    },
    name: { type: DataTypes.STRING(150), allowNull: false },
    slug: { type: DataTypes.STRING(170), allowNull: true },
    description: { type: DataTypes.TEXT, allowNull: true },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    discountedPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
    image: { type: DataTypes.STRING(500), allowNull: true },
    gallery: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: [],
      comment: 'Array of additional image URLs',
    },
    preparationTime: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Estimated prep time in minutes',
    },
    calories: { type: DataTypes.INTEGER, allowNull: true },
    ingredients: { type: DataTypes.TEXT, allowNull: true },
    allergens: { type: DataTypes.TEXT, allowNull: true },
    spiceLevel: {
      type: DataTypes.ENUM('NONE', 'MILD', 'MEDIUM', 'SPICY', 'EXTRA_SPICY'),
      allowNull: true,
      defaultValue: 'NONE',
    },
    tags: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: [],
      comment: 'Custom tags e.g. ["popular", "chef-special", "seasonal"]',
    },
    isVegan: { type: DataTypes.BOOLEAN, defaultValue: false },
    isFeatured: { type: DataTypes.BOOLEAN, defaultValue: false },
    isAvailable: { type: DataTypes.BOOLEAN, defaultValue: true },
    displayOrder: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  {
    tableName: 'menu_items',
    timestamps: true,
    indexes: [
      { fields: ['restaurantId', 'categoryId'], name: 'menu_items_restaurant_category_idx' },
      { fields: ['restaurantId', 'isFeatured'], name: 'menu_items_featured_idx' },
      { fields: ['restaurantId', 'isAvailable'], name: 'menu_items_available_idx' },
    ],
  }
);

module.exports = MenuItem;
