'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Create catering_requests table
    await queryInterface.createTable('catering_requests', {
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
      fullName: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      phone: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      eventDate: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      guestCount: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 10,
      },
      status: {
        type: Sequelize.ENUM('INQUIRY', 'REVIEWING', 'QUOTED', 'CONFIRMED', 'PREPARING', 'COMPLETED', 'CANCELLED'),
        allowNull: false,
        defaultValue: 'INQUIRY',
      },
      details: {
        type: Sequelize.TEXT,
        allowNull: true,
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

    await queryInterface.addIndex('catering_requests', ['restaurantId'], {
      name: 'catering_requests_restaurant_idx',
    });
    await queryInterface.addIndex('catering_requests', ['status'], {
      name: 'catering_requests_status_idx',
    });

    // 2. Create catering_quotes table
    await queryInterface.createTable('catering_quotes', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      requestId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'catering_requests', key: 'id' },
        onDelete: 'CASCADE',
      },
      items: {
        type: Sequelize.JSONB,
        allowNull: false,
        defaultValue: [],
      },
      tax: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.00,
      },
      serviceCharge: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.00,
      },
      total: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      validUntil: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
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

    await queryInterface.addIndex('catering_quotes', ['requestId'], {
      name: 'catering_quotes_request_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('catering_quotes');
    await queryInterface.dropTable('catering_requests');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_catering_requests_status";');
  },
};
