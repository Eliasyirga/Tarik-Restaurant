'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Create carts table
    await queryInterface.createTable('carts', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      customerId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'customers', key: 'id' },
        onDelete: 'CASCADE',
      },
      guestSessionId: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      restaurantId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'restaurants', key: 'id' },
        onDelete: 'CASCADE',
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

    await queryInterface.addIndex('carts', ['customerId'], {
      name: 'carts_customer_idx',
    });
    await queryInterface.addIndex('carts', ['guestSessionId'], {
      name: 'carts_guest_session_idx',
    });
    await queryInterface.addIndex('carts', ['restaurantId'], {
      name: 'carts_restaurant_idx',
    });

    // 2. Create cart_items table
    await queryInterface.createTable('cart_items', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      cartId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'carts', key: 'id' },
        onDelete: 'CASCADE',
      },
      menuItemId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'menu_items', key: 'id' },
        onDelete: 'CASCADE',
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      variationOptionId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'menu_variation_options', key: 'id' },
        onDelete: 'SET NULL',
      },
      addons: {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: [],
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

    await queryInterface.addIndex('cart_items', ['cartId'], {
      name: 'cart_items_cart_idx',
    });
    await queryInterface.addIndex('cart_items', ['menuItemId'], {
      name: 'cart_items_menu_item_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('cart_items');
    await queryInterface.dropTable('carts');
  },
};
