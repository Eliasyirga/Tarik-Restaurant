const { InventoryItem, Supplier } = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const { Op, Sequelize } = require('sequelize');

class InventoryService {
  /** List all inventory items */
  async listItems(restaurantId, { lowStockOnly } = {}) {
    const where = { restaurantId };
    if (lowStockOnly === 'true') {
      where[Op.and] = [
        Sequelize.literal('"InventoryItem"."quantity" <= "InventoryItem"."minThreshold"'),
      ];
    }

    return InventoryItem.findAll({
      where,
      include: [{ model: Supplier, as: 'supplier', attributes: ['id', 'name', 'phone', 'email'] }],
      order: [['name', 'ASC']],
    });
  }

  /** Create an inventory item */
  async createItem(restaurantId, itemData) {
    return InventoryItem.create({
      ...itemData,
      restaurantId,
    });
  }

  /** Update an inventory item */
  async updateItem(restaurantId, id, updateData) {
    const item = await InventoryItem.findOne({ where: { id, restaurantId } });
    if (!item) throw new AppError('Inventory item not found', 404, ERROR_CODES.NOT_FOUND);

    await item.update(updateData);
    return item;
  }

  /** Delete an inventory item */
  async deleteItem(restaurantId, id) {
    const item = await InventoryItem.findOne({ where: { id, restaurantId } });
    if (!item) throw new AppError('Inventory item not found', 404, ERROR_CODES.NOT_FOUND);

    await item.destroy();
  }

  // ─── Suppliers ─────────────────────────────────────────────────────────────

  async listSuppliers(restaurantId) {
    return Supplier.findAll({ where: { restaurantId }, order: [['name', 'ASC']] });
  }

  async createSupplier(restaurantId, supplierData) {
    return Supplier.create({
      ...supplierData,
      restaurantId,
    });
  }

  async updateSupplier(restaurantId, id, updateData) {
    const supplier = await Supplier.findOne({ where: { id, restaurantId } });
    if (!supplier) throw new AppError('Supplier not found', 404, ERROR_CODES.NOT_FOUND);

    await supplier.update(updateData);
    return supplier;
  }

  async deleteSupplier(restaurantId, id) {
    const supplier = await Supplier.findOne({ where: { id, restaurantId } });
    if (!supplier) throw new AppError('Supplier not found', 404, ERROR_CODES.NOT_FOUND);

    await supplier.destroy();
  }
}

module.exports = new InventoryService();
