const {
  Restaurant,
  Category,
  MenuItem,
  MenuVariation,
  MenuVariationOption,
  MenuAddonGroup,
  MenuAddon,
} = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const STATUS = require('../../constants/status');
const { Op } = require('sequelize');

class PublicMenuService {
  /**
   * Get restaurant information by slug
   */
  async getRestaurantBySlug(slug) {
    const restaurant = await Restaurant.findOne({
      where: { slug, status: STATUS.RESTAURANT.ACTIVE },
      attributes: [
        'id',
        'name',
        'slug',
        'logo',
        'coverImage',
        'description',
        'phone',
        'email',
        'address',
        'website',
        'socialLinks',
        'openingHours',
        'currency',
        'timezone',
        'taxRate',
        'serviceChargeRate',
        'deliveryEnabled',
        'deliveryFee',
        'deliveryRadiusKm',
        'reservationEnabled',
        'cateringEnabled',
      ],
    });

    if (!restaurant) {
      throw new AppError('Restaurant not found or inactive', 404, ERROR_CODES.NOT_FOUND);
    }

    return restaurant;
  }

  /**
   * Get full public menu grouped by category with variations and addons
   */
  async getMenuBySlug(slug) {
    const restaurant = await this.getRestaurantBySlug(slug);

    const categories = await Category.findAll({
      where: { restaurantId: restaurant.id, isActive: true },
      order: [['displayOrder', 'ASC']],
      include: [
        {
          model: MenuItem,
          as: 'items',
          where: { isAvailable: true },
          required: false,
          include: [
            {
              model: MenuVariation,
              as: 'variations',
              include: [{ model: MenuVariationOption, as: 'options' }],
            },
            {
              model: MenuAddonGroup,
              as: 'addonGroups',
              include: [{ model: MenuAddon, as: 'addons' }],
            },
          ],
        },
      ],
    });

    // Also get uncategorized items if any
    const uncategorizedItems = await MenuItem.findAll({
      where: { restaurantId: restaurant.id, categoryId: null, isAvailable: true },
      include: [
        {
          model: MenuVariation,
          as: 'variations',
          include: [{ model: MenuVariationOption, as: 'options' }],
        },
        {
          model: MenuAddonGroup,
          as: 'addonGroups',
          include: [{ model: MenuAddon, as: 'addons' }],
        },
      ],
    });

    return {
      restaurant,
      categories,
      uncategorizedItems,
    };
  }

  /**
   * Search menu items in a restaurant
   */
  async search(slug, query) {
    const restaurant = await this.getRestaurantBySlug(slug);
    if (!query || query.trim() === '') return { results: [] };

    const searchTerm = `%${query.trim().toLowerCase()}%`;

    const results = await MenuItem.findAll({
      where: {
        restaurantId: restaurant.id,
        isAvailable: true,
        [Op.or]: [
          { name: { [Op.iLike]: searchTerm } },
          { description: { [Op.iLike]: searchTerm } },
          { ingredients: { [Op.iLike]: searchTerm } },
        ],
      },
      include: [
        { model: Category, as: 'category', attributes: ['id', 'name'] },
        {
          model: MenuVariation,
          as: 'variations',
          include: [{ model: MenuVariationOption, as: 'options' }],
        },
        {
          model: MenuAddonGroup,
          as: 'addonGroups',
          include: [{ model: MenuAddon, as: 'addons' }],
        },
      ],
    });

    return { results };
  }
}

module.exports = new PublicMenuService();
