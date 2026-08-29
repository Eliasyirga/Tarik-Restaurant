const { Table } = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const STATUS = require('../../constants/status');

class TableService {
  async list(restaurantId, { section, status } = {}) {
    const where = { restaurantId };
    if (section) where.section = section;
    if (status) where.status = status;
    return Table.findAll({ where, order: [['tableNumber', 'ASC']] });
  }

  async create(restaurantId, { tableNumber, capacity, section }) {
    const existing = await Table.findOne({ where: { restaurantId, tableNumber } });
    if (existing) throw new AppError(`Table "${tableNumber}" already exists`, 409, ERROR_CODES.CONFLICT);
    return Table.create({ restaurantId, tableNumber, capacity, section });
  }

  async getById(restaurantId, tableId) {
    const table = await Table.findOne({ where: { id: tableId, restaurantId } });
    if (!table) throw new AppError('Table not found', 404, ERROR_CODES.NOT_FOUND);
    return table;
  }

  async update(restaurantId, tableId, updates) {
    const table = await this.getById(restaurantId, tableId);
    const allowed = ['tableNumber', 'capacity', 'section'];
    const data = {};
    for (const k of allowed) if (updates[k] !== undefined) data[k] = updates[k];
    await table.update(data);
    return table;
  }

  async updateStatus(restaurantId, tableId, status) {
    if (!Object.values(STATUS.TABLE).includes(status)) {
      throw new AppError('Invalid table status', 400, 'INVALID_STATUS');
    }
    const table = await this.getById(restaurantId, tableId);
    await table.update({ status });
    return table;
  }

  async remove(restaurantId, tableId) {
    const table = await this.getById(restaurantId, tableId);
    await table.destroy();
  }
}

module.exports = new TableService();
