'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Alter Enum Type to add 'DELIVERY' and 'STAFF' values
    // In PostgreSQL, we can use ALTER TYPE ADD VALUE.
    // Wrap in try/catch or use ADD VALUE IF NOT EXISTS (requires pg 9.3+)
    try {
      await queryInterface.sequelize.query("ALTER TYPE enum_users_role ADD VALUE IF NOT EXISTS 'DELIVERY';");
      await queryInterface.sequelize.query("ALTER TYPE enum_users_role ADD VALUE IF NOT EXISTS 'STAFF';");
    } catch (err) {
      // Ignore if not postgres or if they already exist
      console.warn('Altering users enum role warning:', err.message);
    }

    // 2. Add columns
    await queryInterface.addColumn('users', 'phone', {
      type: Sequelize.STRING(30),
      allowNull: true,
    });
    await queryInterface.addColumn('users', 'avatar', {
      type: Sequelize.STRING(500),
      allowNull: true,
    });
    await queryInterface.addColumn('users', 'restaurantId', {
      type: Sequelize.UUID,
      allowNull: true,
      references: { model: 'restaurants', key: 'id' },
      onDelete: 'SET NULL',
    });
    await queryInterface.addColumn('users', 'lastLoginAt', {
      type: Sequelize.DATE,
      allowNull: true,
    });
    await queryInterface.addColumn('users', 'passwordResetToken', {
      type: Sequelize.STRING(255),
      allowNull: true,
    });
    await queryInterface.addColumn('users', 'passwordResetExpires', {
      type: Sequelize.DATE,
      allowNull: true,
    });

    await queryInterface.addIndex('users', ['restaurantId'], {
      name: 'users_restaurant_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeIndex('users', 'users_restaurant_idx');
    await queryInterface.removeColumn('users', 'phone');
    await queryInterface.removeColumn('users', 'avatar');
    await queryInterface.removeColumn('users', 'restaurantId');
    await queryInterface.removeColumn('users', 'lastLoginAt');
    await queryInterface.removeColumn('users', 'passwordResetToken');
    await queryInterface.removeColumn('users', 'passwordResetExpires');
  },
};
