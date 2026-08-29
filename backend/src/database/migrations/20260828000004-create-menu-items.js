'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('menu_items', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      restaurantId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'restaurants', key: 'id' },
        onDelete: 'CASCADE',
      },
      categoryId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'categories', key: 'id' },
        onDelete: 'SET NULL',
      },
      name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      slug: {
        type: Sequelize.STRING(170),
        allowNull: true,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      discountedPrice: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      },
      image: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      gallery: {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: [],
      },
      preparationTime: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      calories: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      ingredients: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      allergens: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      spiceLevel: {
        type: Sequelize.ENUM('NONE', 'MILD', 'MEDIUM', 'SPICY', 'EXTRA_SPICY'),
        allowNull: true,
        defaultValue: 'NONE',
      },
      tags: {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: [],
      },
      isVegan: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      isFeatured: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      isAvailable: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
        allowNull: false,
      },
      displayOrder: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
        allowNull: false,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
    });

    await queryInterface.addIndex('menu_items', ['restaurantId', 'categoryId'], {
      name: 'menu_items_restaurant_category_idx',
    });
    await queryInterface.addIndex('menu_items', ['restaurantId', 'isFeatured'], {
      name: 'menu_items_featured_idx',
    });
    await queryInterface.addIndex('menu_items', ['restaurantId', 'isAvailable'], {
      name: 'menu_items_available_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('menu_items');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_menu_items_spiceLevel";');
  },
};
