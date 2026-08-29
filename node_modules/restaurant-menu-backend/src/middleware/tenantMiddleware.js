const AppError = require('../errors/AppError');
const ERROR_CODES = require('../constants/errorCodes');
const ROLES = require('../constants/roles');
const { Restaurant } = require('../database/models');

/**
 * Multi-Restaurant Tenant Isolation Middleware:
 * Enforces that the authenticated user owns or belongs to
 * the requested restaurantId parameter.
 */
const tenantMiddleware = async (req, res, next) => {
  try {
    const restaurantId = req.params.restaurantId || req.body.restaurantId || req.query.restaurantId;

    if (!restaurantId) {
      return next(new AppError('Restaurant ID is required for this operation', 400, ERROR_CODES.VALIDATION_ERROR));
    }

    // Super Admin bypasses ownership check
    if (req.user && req.user.role === ROLES.SUPER_ADMIN) {
      req.restaurantId = restaurantId;
      return next();
    }

    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) {
      return next(new AppError('Restaurant not found', 404, ERROR_CODES.NOT_FOUND));
    }

    // Ensure logged-in user is the owner or assigned staff of this restaurant
    const isOwner = restaurant.ownerId === req.user.id;
    const isStaff = req.user.restaurantId === restaurantId;

    if (!isOwner && !isStaff) {
      return next(new AppError('Access denied: You do not have permission for this restaurant', 403, ERROR_CODES.FORBIDDEN));
    }

    req.restaurant = restaurant;
    req.restaurantId = restaurantId;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = tenantMiddleware;
