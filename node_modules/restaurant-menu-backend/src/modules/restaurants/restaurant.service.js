const { Restaurant, User } = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const ROLES = require('../../constants/roles');

class RestaurantService {
  /** Get the restaurant owned by the current user */
  async getByOwnerId(ownerId) {
    const restaurant = await Restaurant.findOne({
      where: { ownerId },
      include: [{ model: User, as: 'owner', attributes: ['id', 'fullName', 'email'] }],
    });
    if (!restaurant) throw new AppError('No restaurant found for this account', 404, ERROR_CODES.NOT_FOUND);
    return restaurant;
  }

  /** Get restaurant by ID (for staff) */
  async getById(restaurantId) {
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) throw new AppError('Restaurant not found', 404, ERROR_CODES.NOT_FOUND);
    return restaurant;
  }

  /** Update restaurant settings */
  async update(restaurantId, updateData) {
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) throw new AppError('Restaurant not found', 404, ERROR_CODES.NOT_FOUND);

    const allowed = [
      'name', 'description', 'phone', 'email', 'address', 'website',
      'socialLinks', 'openingHours', 'currency', 'timezone',
      'taxRate', 'serviceChargeRate', 'deliveryEnabled', 'deliveryFee',
      'deliveryRadiusKm', 'reservationEnabled', 'cateringEnabled',
    ];

    const sanitized = {};
    for (const key of allowed) {
      if (updateData[key] !== undefined) sanitized[key] = updateData[key];
    }

    await restaurant.update(sanitized);
    return restaurant;
  }

  /** Update restaurant logo */
  async updateLogo(restaurantId, logoUrl) {
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) throw new AppError('Restaurant not found', 404, ERROR_CODES.NOT_FOUND);
    await restaurant.update({ logo: logoUrl });
    return restaurant;
  }

  /** Update cover image */
  async updateCoverImage(restaurantId, coverImageUrl) {
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) throw new AppError('Restaurant not found', 404, ERROR_CODES.NOT_FOUND);
    await restaurant.update({ coverImage: coverImageUrl });
    return restaurant;
  }

  /** Resolve the restaurant ID for any user role */
  async resolveRestaurantId(user) {
    if (user.role === ROLES.RESTAURANT_ADMIN) {
      const restaurant = await Restaurant.findOne({ where: { ownerId: user.id } });
      return restaurant ? restaurant.id : null;
    }
    return user.restaurantId || null;
  }
}

module.exports = new RestaurantService();
