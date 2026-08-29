'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const tableInfo = await queryInterface.describeTable('restaurants');

    if (!tableInfo.email) {
      await queryInterface.addColumn('restaurants', 'email', {
        type: Sequelize.STRING(255),
        allowNull: true,
      });
    }
    if (!tableInfo.website) {
      await queryInterface.addColumn('restaurants', 'website', {
        type: Sequelize.STRING(255),
        allowNull: true,
      });
    }
    if (!tableInfo.socialLinks) {
      await queryInterface.addColumn('restaurants', 'socialLinks', {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: {},
      });
    }
    if (!tableInfo.openingHours) {
      await queryInterface.addColumn('restaurants', 'openingHours', {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: {},
      });
    }
    if (!tableInfo.timezone) {
      await queryInterface.addColumn('restaurants', 'timezone', {
        type: Sequelize.STRING(60),
        allowNull: true,
        defaultValue: 'Africa/Addis_Ababa',
      });
    }
    if (!tableInfo.taxRate) {
      await queryInterface.addColumn('restaurants', 'taxRate', {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 0,
      });
    }
    if (!tableInfo.serviceChargeRate) {
      await queryInterface.addColumn('restaurants', 'serviceChargeRate', {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 0,
      });
    }
    if (!tableInfo.deliveryEnabled) {
      await queryInterface.addColumn('restaurants', 'deliveryEnabled', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      });
    }
    if (!tableInfo.deliveryFee) {
      await queryInterface.addColumn('restaurants', 'deliveryFee', {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        defaultValue: 0,
      });
    }
    if (!tableInfo.deliveryRadiusKm) {
      await queryInterface.addColumn('restaurants', 'deliveryRadiusKm', {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
      });
    }
    if (!tableInfo.reservationEnabled) {
      await queryInterface.addColumn('restaurants', 'reservationEnabled', {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
        allowNull: false,
      });
    }
    if (!tableInfo.cateringEnabled) {
      await queryInterface.addColumn('restaurants', 'cateringEnabled', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    // Only remove columns if we want to rollback fully
    const columns = [
      'email', 'website', 'socialLinks', 'openingHours', 'timezone',
      'taxRate', 'serviceChargeRate', 'deliveryEnabled', 'deliveryFee',
      'deliveryRadiusKm', 'reservationEnabled', 'cateringEnabled'
    ];
    for (const col of columns) {
      try {
        await queryInterface.removeColumn('restaurants', col);
      } catch (err) {
        // Ignore if column doesn't exist
      }
    }
  },
};
