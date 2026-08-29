const inventoryService = require('./inventory.service');
const { successResponse } = require('../../utils/responseFormatter');

class InventoryController {
  async listItems(req, res, next) {
    try {
      const items = await inventoryService.listItems(req.params.restaurantId, req.query);
      return successResponse(res, { items }, 'Inventory items retrieved');
    } catch (error) {
      next(error);
    }
  }

  async createItem(req, res, next) {
    try {
      const item = await inventoryService.createItem(req.params.restaurantId, req.body);
      return successResponse(res, { item }, 'Inventory item created', 201);
    } catch (error) {
      next(error);
    }
  }

  async updateItem(req, res, next) {
    try {
      const item = await inventoryService.updateItem(
        req.params.restaurantId,
        req.params.id,
        req.body
      );
      return successResponse(res, { item }, 'Inventory item updated');
    } catch (error) {
      next(error);
    }
  }

  async deleteItem(req, res, next) {
    try {
      await inventoryService.deleteItem(req.params.restaurantId, req.params.id);
      return successResponse(res, null, 'Inventory item deleted');
    } catch (error) {
      next(error);
    }
  }

  // ─── Suppliers ─────────────────────────────────────────────────────────────

  async listSuppliers(req, res, next) {
    try {
      const suppliers = await inventoryService.listSuppliers(req.params.restaurantId);
      return successResponse(res, { suppliers }, 'Suppliers retrieved');
    } catch (error) {
      next(error);
    }
  }

  async createSupplier(req, res, next) {
    try {
      const supplier = await inventoryService.createSupplier(req.params.restaurantId, req.body);
      return successResponse(res, { supplier }, 'Supplier created', 201);
    } catch (error) {
      next(error);
    }
  }

  async updateSupplier(req, res, next) {
    try {
      const supplier = await inventoryService.updateSupplier(
        req.params.restaurantId,
        req.params.id,
        req.body
      );
      return successResponse(res, { supplier }, 'Supplier updated');
    } catch (error) {
      next(error);
    }
  }

  async deleteSupplier(req, res, next) {
    try {
      await inventoryService.deleteSupplier(req.params.restaurantId, req.params.id);
      return successResponse(res, null, 'Supplier deleted');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new InventoryController();
