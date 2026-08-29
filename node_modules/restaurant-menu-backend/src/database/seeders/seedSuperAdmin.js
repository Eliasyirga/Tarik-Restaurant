const { User } = require('../models');
const { hashPassword } = require('../../utils/password');
const ROLES = require('../../constants/roles');
const logger = require('../../utils/logger');

/**
 * Controlled administrative script to seed a Super Admin user.
 */
const seedSuperAdmin = async () => {
  try {
    const adminEmail = process.env.SUPER_ADMIN_EMAIL || 'superadmin@menucraft.com';
    const adminPassword = process.env.SUPER_ADMIN_PASSWORD || 'SuperAdminSecurePass123!';
    const adminFullName = process.env.SUPER_ADMIN_NAME || 'Platform Super Admin';

    const existingAdmin = await User.findOne({ where: { email: adminEmail } });
    if (existingAdmin) {
      logger.info(`Super Admin account (${adminEmail}) already exists.`);
      return;
    }

    const hashedPassword = await hashPassword(adminPassword);

    const superAdmin = await User.create({
      fullName: adminFullName,
      email: adminEmail,
      password: hashedPassword,
      role: ROLES.SUPER_ADMIN,
      isActive: true,
    });

    logger.info(`Super Admin successfully created: ${superAdmin.email}`);
  } catch (error) {
    logger.error('Failed to seed Super Admin user:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedSuperAdmin().then(() => process.exit(0));
}

module.exports = seedSuperAdmin;
