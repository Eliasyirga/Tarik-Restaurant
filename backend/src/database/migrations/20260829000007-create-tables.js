'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('tables', {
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
      tableNumber: {
        type: Sequelize.STRING(30),
        allowNull: false,
      },
      capacity: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 2,
      },
      section: {
        type: Sequelize.STRING(100),
        allowNull: true,
        defaultValue: 'Main Hall',
      },
      status: {
        type: Sequelize.ENUM('AVAILABLE', 'RESERVED', 'OCCUPIED', 'CLEANING', 'UNAVAILABLE'),
        allowNull: false,
        defaultValue: 'AVAILABLE',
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

    await queryInterface.addIndex('tables', ['restaurantId', 'tableNumber'], {
      unique: true,
      name: 'tables_restaurant_number_unique',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('tables');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_tables_status";');
  },
};
