'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('reservations', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      reservationNumber: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true,
      },
      restaurantId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'restaurants', key: 'id' },
        onDelete: 'CASCADE',
      },
      customerId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'customers', key: 'id' },
        onDelete: 'SET NULL',
      },
      tableId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'tables', key: 'id' },
        onDelete: 'SET NULL',
      },
      customerName: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      customerEmail: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      customerPhone: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      reservationDate: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      reservationTime: {
        type: Sequelize.TIME,
        allowNull: false,
      },
      durationMinutes: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 120,
      },
      guestCount: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 2,
      },
      tablePreference: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      specialRequests: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM('PENDING', 'CONFIRMED', 'SEATED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'),
        allowNull: false,
        defaultValue: 'PENDING',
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

    await queryInterface.addIndex('reservations', ['reservationNumber'], {
      unique: true,
      name: 'reservations_number_unique',
    });
    await queryInterface.addIndex('reservations', ['restaurantId', 'reservationDate'], {
      name: 'reservations_date_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('reservations');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_reservations_status";');
  },
};
