const sequelize = require('../../config/database');
const User = require('./User');
const Restaurant = require('./Restaurant');
const Category = require('./Category');
const MenuItem = require('./MenuItem');
const QrCode = require('./QrCode');

// User <-> Restaurant (1:N or 1:1)
User.hasMany(Restaurant, { foreignKey: 'ownerId', as: 'restaurants', onDelete: 'CASCADE' });
Restaurant.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

// Restaurant <-> Category (1:N)
Restaurant.hasMany(Category, { foreignKey: 'restaurantId', as: 'categories', onDelete: 'CASCADE' });
Category.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Restaurant <-> MenuItem (1:N)
Restaurant.hasMany(MenuItem, { foreignKey: 'restaurantId', as: 'menuItems', onDelete: 'CASCADE' });
MenuItem.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Category <-> MenuItem (1:N)
Category.hasMany(MenuItem, { foreignKey: 'categoryId', as: 'items', onDelete: 'CASCADE' });
MenuItem.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

// Restaurant <-> QrCode (1:N)
Restaurant.hasMany(QrCode, { foreignKey: 'restaurantId', as: 'qrCodes', onDelete: 'CASCADE' });
QrCode.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

module.exports = {
  sequelize,
  User,
  Restaurant,
  Category,
  MenuItem,
  QrCode,
};
