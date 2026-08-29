const { MenuItem, Category, MenuVariation, MenuVariationOption, MenuAddonGroup, MenuAddon } = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const slugify = require('slugify');

class MenuItemService {
  /** Get all menu items for a restaurant */
  async getByRestaurantId(restaurantId, { categoryId, isFeatured, isAvailable, search, page, limit } = {}) {
    const where = { restaurantId };
    if (categoryId) where.categoryId = categoryId;
    if (isFeatured !== undefined) where.isFeatured = isFeatured === 'true' || isFeatured === true;
    if (isAvailable !== undefined) where.isAvailable = isAvailable === 'true' || isAvailable === true;

    const queryOptions = {
      where,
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
      order: [['displayOrder', 'ASC'], ['createdAt', 'DESC']],
    };

    if (page && limit) {
      const offset = (page - 1) * limit;
      const { rows, count } = await MenuItem.findAndCountAll({
        ...queryOptions,
        limit: parseInt(limit),
        offset,
      });
      return {
        items: rows,
        pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
      };
    }

    const items = await MenuItem.findAll(queryOptions);
    return { items };
  }

  /** Get a single menu item by ID */
  async getById(id, restaurantId) {
    const item = await MenuItem.findOne({
      where: { id, restaurantId },
      include: [
        { model: Category, as: 'category' },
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
    if (!item) throw new AppError('Menu item not found', 404, ERROR_CODES.NOT_FOUND);
    return item;
  }

  /** Create a new menu item */
  async create(restaurantId, itemData) {
    const slug = slugify(itemData.name, { lower: true, strict: true }) + '-' + Math.floor(1000 + Math.random() * 9000);

    const item = await MenuItem.create({
      ...itemData,
      restaurantId,
      slug,
    });

    return this.getById(item.id, restaurantId);
  }

  /** Update a menu item */
  async update(id, restaurantId, updateData) {
    const item = await MenuItem.findOne({ where: { id, restaurantId } });
    if (!item) throw new AppError('Menu item not found', 404, ERROR_CODES.NOT_FOUND);

    if (updateData.name && updateData.name !== item.name) {
      updateData.slug = slugify(updateData.name, { lower: true, strict: true }) + '-' + Math.floor(1000 + Math.random() * 9000);
    }

    await item.update(updateData);
    return this.getById(item.id, restaurantId);
  }

  /** Toggle availability */
  async toggleAvailability(id, restaurantId, isAvailable) {
    const item = await MenuItem.findOne({ where: { id, restaurantId } });
    if (!item) throw new AppError('Menu item not found', 404, ERROR_CODES.NOT_FOUND);

    const newStatus = isAvailable !== undefined ? isAvailable : !item.isAvailable;
    await item.update({ isAvailable: newStatus });
    return item;
  }

  /** Delete a menu item */
  async delete(id, restaurantId) {
    const item = await MenuItem.findOne({ where: { id, restaurantId } });
    if (!item) throw new AppError('Menu item not found', 404, ERROR_CODES.NOT_FOUND);
    await item.destroy();
  }
}

module.exports = new MenuItemService();
