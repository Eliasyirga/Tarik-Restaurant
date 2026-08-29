'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Create menu_addon_groups table
    await queryInterface.createTable('menu_addon_groups', {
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
      minSelect: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      maxSelect: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1,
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

    await queryInterface.addIndex('menu_addon_groups', ['menuItemId'], {
      name: 'menu_addon_groups_menu_item_idx',
    });

    // 2. Create menu_addons table
    await queryInterface.createTable('menu_addons', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      addonGroupId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'menu_addon_groups', key: 'id' },
        onDelete: 'CASCADE',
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

    await queryInterface.addIndex('menu_addons', ['addonGroupId'], {
      name: 'menu_addons_group_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('menu_addons');
    await queryInterface.dropTable('menu_addon_groups');
  },
};
