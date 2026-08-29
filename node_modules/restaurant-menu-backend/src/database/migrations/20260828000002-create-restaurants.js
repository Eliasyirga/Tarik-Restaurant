'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('restaurants', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      ownerId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      slug: {
        type: Sequelize.STRING(150),
        allowNull: false,
        unique: true,
      },
      logo: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      coverImage: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      phone: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      email: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      address: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      website: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      socialLinks: {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: {},
      },
      openingHours: {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: {},
      },
      currency: {
        type: Sequelize.STRING(10),
        allowNull: false,
        defaultValue: 'ETB',
      },
      timezone: {
        type: Sequelize.STRING(60),
        allowNull: true,
        defaultValue: 'Africa/Addis_Ababa',
      },
      taxRate: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 0,
      },
      serviceChargeRate: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 0,
      },
      deliveryEnabled: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      deliveryFee: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        defaultValue: 0,
      },
      deliveryRadiusKm: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
      },
      reservationEnabled: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
        allowNull: false,
      },
      cateringEnabled: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM('ACTIVE', 'INACTIVE', 'PENDING'),
        defaultValue: 'ACTIVE',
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

    await queryInterface.addIndex('restaurants', ['slug'], {
      unique: true,
      name: 'restaurants_slug_idx',
    });
    await queryInterface.addIndex('restaurants', ['ownerId'], {
      name: 'restaurants_owner_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('restaurants');
    // Drop enum type manually in down to ensure clean rollbacks
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_restaurants_status";');
  },
};
