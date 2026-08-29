'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const tableInfo = await queryInterface.describeTable('menu_items');

    if (!tableInfo.slug) {
      await queryInterface.addColumn('menu_items', 'slug', {
        type: Sequelize.STRING(170),
        allowNull: true,
      });
    }
    if (!tableInfo.discountedPrice) {
      await queryInterface.addColumn('menu_items', 'discountedPrice', {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      });
    }
    if (!tableInfo.preparationTime) {
      await queryInterface.addColumn('menu_items', 'preparationTime', {
        type: Sequelize.INTEGER,
        allowNull: true,
      });
    }
    if (!tableInfo.calories) {
      await queryInterface.addColumn('menu_items', 'calories', {
        type: Sequelize.INTEGER,
        allowNull: true,
      });
    }
    if (!tableInfo.allergens) {
      await queryInterface.addColumn('menu_items', 'allergens', {
        type: Sequelize.TEXT,
        allowNull: true,
      });
    }
    if (!tableInfo.isFeatured) {
      await queryInterface.addColumn('menu_items', 'isFeatured', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      });
    }
    if (!tableInfo.isVegan) {
      await queryInterface.addColumn('menu_items', 'isVegan', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      });
    }
    if (!tableInfo.spiceLevel) {
      try {
        await queryInterface.addColumn('menu_items', 'spiceLevel', {
          type: Sequelize.ENUM('NONE', 'MILD', 'MEDIUM', 'SPICY', 'EXTRA_SPICY'),
          allowNull: true,
          defaultValue: 'NONE',
        });
      } catch (err) {
        // Enums can cause issues if already created via sync
      }
    }
    if (!tableInfo.gallery) {
      await queryInterface.addColumn('menu_items', 'gallery', {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: [],
      });
    }
    if (!tableInfo.tags) {
      await queryInterface.addColumn('menu_items', 'tags', {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: [],
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    const columns = [
      'slug', 'discountedPrice', 'preparationTime', 'calories',
      'allergens', 'isFeatured', 'isVegan', 'spiceLevel', 'gallery', 'tags'
    ];
    for (const col of columns) {
      try {
        await queryInterface.removeColumn('menu_items', col);
      } catch (err) {
        // Ignore
      }
    }
  },
};
