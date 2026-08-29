'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('order_item_addons', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      orderItemId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'order_items', key: 'id' },
        onDelete: 'CASCADE',
      },
      addonId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'menu_addons', key: 'id' },
        onDelete: 'RESTRICT',
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      price: {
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

    await queryInterface.addIndex('order_item_addons', ['orderItemId'], {
      name: 'order_item_addons_item_idx',
    });
    await queryInterface.addIndex('order_item_addons', ['addonId'], {
      name: 'order_item_addons_addon_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('order_item_addons');
  },
};
