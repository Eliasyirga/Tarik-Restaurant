'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Create coupons table
    await queryInterface.createTable('coupons', {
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
      code: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      type: {
        type: Sequelize.ENUM('PERCENTAGE', 'FIXED', 'FREE_DELIVERY'),
        allowNull: false,
        defaultValue: 'PERCENTAGE',
      },
      value: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      minOrderAmount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.00,
      },
      maxDiscount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      },
      expiresAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      usageLimit: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      usageCount: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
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

    await queryInterface.addIndex('coupons', ['restaurantId', 'code'], {
      unique: true,
      name: 'coupons_restaurant_code_idx',
    });

    // 2. Create coupon_usages table
    await queryInterface.createTable('coupon_usages', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      couponId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'coupons', key: 'id' },
        onDelete: 'CASCADE',
      },
      customerId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'customers', key: 'id' },
        onDelete: 'SET NULL',
      },
      orderId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'orders', key: 'id' },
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

    await queryInterface.addIndex('coupon_usages', ['couponId'], {
      name: 'coupon_usages_coupon_idx',
    });
    await queryInterface.addIndex('coupon_usages', ['customerId'], {
      name: 'coupon_usages_customer_idx',
    });
    await queryInterface.addIndex('coupon_usages', ['orderId'], {
      name: 'coupon_usages_order_idx',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('coupon_usages');
    await queryInterface.dropTable('coupons');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_coupons_type";');
  },
};
