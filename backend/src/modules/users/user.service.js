const { User, Restaurant } = require('../../database/models');
const { hashPassword } = require('../../utils/password');
const ROLES = require('../../constants/roles');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const { Op } = require('sequelize');

// Roles that are considered "staff" under a restaurant admin
const STAFF_ROLES = [ROLES.MANAGER, ROLES.WAITER, ROLES.CASHIER, ROLES.KITCHEN_STAFF, ROLES.DELIVERY, ROLES.STAFF];

class UserService {
  /**
   * List all staff members for a restaurant.
   * Super admin can list all users.
   */
  async listStaff(requestingUser, { page = 1, limit = 20, role, isActive } = {}) {
    const offset = (page - 1) * limit;
    const where = {};

    if (requestingUser.role === ROLES.SUPER_ADMIN) {
      // Super admin sees everyone
      if (role) where.role = role;
    } else {
      // Restaurant admin/manager sees their own staff
      where.restaurantId = requestingUser.restaurantId ||
        (await this._getOwnRestaurantId(requestingUser.id));
      where.role = { [Op.in]: STAFF_ROLES };
      if (role && STAFF_ROLES.includes(role)) where.role = role;
    }

    if (isActive !== undefined) where.isActive = isActive === 'true';

    const { rows, count } = await User.findAndCountAll({
      where,
      attributes: { exclude: ['password', 'passwordResetToken', 'passwordResetExpires'] },
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      users: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }

  /**
   * Create a new staff member under a restaurant.
   */
  async createStaff(requestingUser, { fullName, email, password, role, phone }) {
    if (!STAFF_ROLES.includes(role)) {
      throw new AppError(`Invalid staff role. Allowed: ${STAFF_ROLES.join(', ')}`, 400, 'INVALID_ROLE');
    }

    const restaurantId = requestingUser.restaurantId ||
      (await this._getOwnRestaurantId(requestingUser.id));

    if (!restaurantId) {
      throw new AppError('No restaurant found for this account', 404, ERROR_CODES.NOT_FOUND);
    }

    const existing = await User.findOne({ where: { email: email.trim().toLowerCase() } });
    if (existing) {
      throw new AppError('An account with this email already exists', 409, ERROR_CODES.CONFLICT);
    }

    const hashedPassword = await hashPassword(password);
    const staff = await User.create({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      role,
      phone,
      restaurantId,
      isActive: true,
    });

    return staff.toJSON();
  }

  /**
   * Get a single staff member by ID.
   */
  async getStaffById(requestingUser, staffId) {
    const user = await User.findByPk(staffId, {
      attributes: { exclude: ['password', 'passwordResetToken', 'passwordResetExpires'] },
    });
    if (!user) throw new AppError('User not found', 404, ERROR_CODES.NOT_FOUND);

    this._assertSameRestaurant(requestingUser, user);
    return user;
  }

  /**
   * Update a staff member's details.
   */
  async updateStaff(requestingUser, staffId, updates) {
    const user = await User.findByPk(staffId);
    if (!user) throw new AppError('User not found', 404, ERROR_CODES.NOT_FOUND);

    this._assertSameRestaurant(requestingUser, user);

    const allowed = ['fullName', 'phone', 'role'];
    const updateData = {};
    for (const key of allowed) {
      if (updates[key] !== undefined) updateData[key] = updates[key];
    }

    if (updateData.role && !STAFF_ROLES.includes(updateData.role)) {
      throw new AppError(`Invalid staff role`, 400, 'INVALID_ROLE');
    }

    await user.update(updateData);
    return user.toJSON();
  }

  /**
   * Deactivate a staff member.
   */
  async deactivateStaff(requestingUser, staffId) {
    const user = await User.findByPk(staffId);
    if (!user) throw new AppError('User not found', 404, ERROR_CODES.NOT_FOUND);

    this._assertSameRestaurant(requestingUser, user);
    await user.update({ isActive: false });
    return user.toJSON();
  }

  /**
   * Reactivate a staff member.
   */
  async reactivateStaff(requestingUser, staffId) {
    const user = await User.findByPk(staffId);
    if (!user) throw new AppError('User not found', 404, ERROR_CODES.NOT_FOUND);

    this._assertSameRestaurant(requestingUser, user);
    await user.update({ isActive: true });
    return user.toJSON();
  }

  // ─── Helpers ─────────────────────────────────────────────────────────────

  async _getOwnRestaurantId(ownerId) {
    const restaurant = await Restaurant.findOne({ where: { ownerId } });
    return restaurant ? restaurant.id : null;
  }

  _assertSameRestaurant(requestingUser, targetUser) {
    if (requestingUser.role === ROLES.SUPER_ADMIN) return;
    // Check the target belongs to same restaurant
    const myRestaurantId = requestingUser.restaurantId;
    if (targetUser.restaurantId !== myRestaurantId) {
      throw new AppError('Access denied', 403, 'FORBIDDEN');
    }
  }
}

module.exports = new UserService();
