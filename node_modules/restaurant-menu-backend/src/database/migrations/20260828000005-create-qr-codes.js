'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('qr_codes', {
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
      type: {
        type: Sequelize.ENUM('MENU_URL', 'TABLE_QR'),
        defaultValue: 'MENU_URL',
        allowNull: false,
      },
      value: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },
      qrImageUrl: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      tableNumber: {
        type: Sequelize.STRING(50),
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
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('qr_codes');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_qr_codes_type";');
  },
};
