const {
  MenuItem,
  MenuVariation,
  MenuVariationOption,
  MenuAddonGroup,
  MenuAddon,
} = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');

class MenuCustomizationService {
  // ─── Variations ─────────────────────────────────────────────────────────────

  async addVariationGroup(restaurantId, menuItemId, { name }) {
    const item = await MenuItem.findOne({ where: { id: menuItemId, restaurantId } });
    if (!item) throw new AppError('Menu item not found', 404, ERROR_CODES.NOT_FOUND);

    return MenuVariation.create({ menuItemId, name });
  }

  async addVariationOption(restaurantId, variationId, { name, priceModifier }) {
    const variation = await MenuVariation.findByPk(variationId, {
      include: [{ model: MenuItem, as: 'menuItem' }],
    });
    if (!variation || variation.menuItem.restaurantId !== restaurantId) {
      throw new AppError('Variation group not found', 404, ERROR_CODES.NOT_FOUND);
    }

    return MenuVariationOption.create({
      variationId,
      name,
      priceModifier: priceModifier || 0.0,
    });
  }

  async updateVariationOption(restaurantId, optionId, updates) {
    const option = await MenuVariationOption.findByPk(optionId, {
      include: [
        {
          model: MenuVariation,
          as: 'variation',
          include: [{ model: MenuItem, as: 'menuItem' }],
        },
      ],
    });
    if (!option || option.variation.menuItem.restaurantId !== restaurantId) {
      throw new AppError('Variation option not found', 404, ERROR_CODES.NOT_FOUND);
    }

    await option.update(updates);
    return option;
  }

  async deleteVariationGroup(restaurantId, variationId) {
    const variation = await MenuVariation.findByPk(variationId, {
      include: [{ model: MenuItem, as: 'menuItem' }],
    });
    if (!variation || variation.menuItem.restaurantId !== restaurantId) {
      throw new AppError('Variation group not found', 404, ERROR_CODES.NOT_FOUND);
    }

    await variation.destroy();
  }

  async deleteVariationOption(restaurantId, optionId) {
    const option = await MenuVariationOption.findByPk(optionId, {
      include: [
        {
          model: MenuVariation,
          as: 'variation',
          include: [{ model: MenuItem, as: 'menuItem' }],
        },
      ],
    });
    if (!option || option.variation.menuItem.restaurantId !== restaurantId) {
      throw new AppError('Variation option not found', 404, ERROR_CODES.NOT_FOUND);
    }

    await option.destroy();
  }

  // ─── Addons ─────────────────────────────────────────────────────────────────

  async addAddonGroup(restaurantId, menuItemId, { name, minSelect = 0, maxSelect = 1 }) {
    const item = await MenuItem.findOne({ where: { id: menuItemId, restaurantId } });
    if (!item) throw new AppError('Menu item not found', 404, ERROR_CODES.NOT_FOUND);

    return MenuAddonGroup.create({ menuItemId, name, minSelect, maxSelect });
  }

  async addAddon(restaurantId, addonGroupId, { name, price }) {
    const group = await MenuAddonGroup.findByPk(addonGroupId, {
      include: [{ model: MenuItem, as: 'menuItem' }],
    });
    if (!group || group.menuItem.restaurantId !== restaurantId) {
      throw new AppError('Addon group not found', 404, ERROR_CODES.NOT_FOUND);
    }

    return MenuAddon.create({ addonGroupId, name, price: price || 0.0 });
  }

  async updateAddon(restaurantId, addonId, updates) {
    const addon = await MenuAddon.findByPk(addonId, {
      include: [
        {
          model: MenuAddonGroup,
          as: 'addonGroup',
          include: [{ model: MenuItem, as: 'menuItem' }],
        },
      ],
    });
    if (!addon || addon.addonGroup.menuItem.restaurantId !== restaurantId) {
      throw new AppError('Addon not found', 404, ERROR_CODES.NOT_FOUND);
    }

    await addon.update(updates);
    return addon;
  }

  async deleteAddonGroup(restaurantId, addonGroupId) {
    const group = await MenuAddonGroup.findByPk(addonGroupId, {
      include: [{ model: MenuItem, as: 'menuItem' }],
    });
    if (!group || group.menuItem.restaurantId !== restaurantId) {
      throw new AppError('Addon group not found', 404, ERROR_CODES.NOT_FOUND);
    }

    await group.destroy();
  }

  async deleteAddon(restaurantId, addonId) {
    const addon = await MenuAddon.findByPk(addonId, {
      include: [
        {
          model: MenuAddonGroup,
          as: 'addonGroup',
          include: [{ model: MenuItem, as: 'menuItem' }],
        },
      ],
    });
    if (!addon || addon.addonGroup.menuItem.restaurantId !== restaurantId) {
      throw new AppError('Addon not found', 404, ERROR_CODES.NOT_FOUND);
    }

    await addon.destroy();
  }
}

module.exports = new MenuCustomizationService();
