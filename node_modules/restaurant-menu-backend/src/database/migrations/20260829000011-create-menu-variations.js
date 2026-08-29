'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Create menu_variations table
    await queryInterface.createTable('menu_variations', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      menuItemId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'menu_items', key: 'id' },
        onDelete: 'CASCADE',
      },
      name: {
        type: Sequelize.STRING(100),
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

    await queryInterface.addIndex('menu_variations', ['menuItemId'], {
      name: 'menu_variations_menu_item_idx',
    });

    // 2. Create menu_variation_options table
    await queryInterface.createTable('menu_variation_options', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      variationId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'menu_variations', key: 'id' },
        onDelete: 'CASCADE',
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      priceModifier: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.00,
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

    await queryInterface.addIndex('menu_variation_options', ['variationId'], {
      name: 'menu_variation_options_variation_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('menu_variation_options');
    await queryInterface.dropTable('menu_variations');
  },
};
