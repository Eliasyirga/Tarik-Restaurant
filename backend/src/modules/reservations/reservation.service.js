const { Reservation, Table, Restaurant } = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const STATUS = require('../../constants/status');
const { Op } = require('sequelize');
const crypto = require('crypto');
const emailService = require('../../utils/emailService');

class ReservationService {
  /** Submit a public/guest reservation */
  async create(restaurantId, data) {
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) throw new AppError('Restaurant not found', 404, ERROR_CODES.NOT_FOUND);
    if (!restaurant.reservationEnabled) throw new AppError('Reservations are not enabled for this restaurant', 400, 'RESERVATIONS_DISABLED');

    const { tableId, reservationDate, reservationTime, durationMinutes = 120, guestCount, customerName, customerEmail, customerPhone, specialRequests, tablePreference } = data;

    // Conflict check if a specific table was requested
    if (tableId) {
      await this._checkConflict(restaurantId, tableId, reservationDate, reservationTime, durationMinutes);
    }

    const reservationNumber = `RES-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const reservation = await Reservation.create({
      reservationNumber,
      restaurantId,
      tableId: tableId || null,
      customerName,
      customerEmail,
      customerPhone,
      reservationDate,
      reservationTime,
      durationMinutes,
      guestCount,
      specialRequests,
      tablePreference,
      status: STATUS.RESERVATION.PENDING,
    });

    // Send confirmation email asynchronously (fire & forget)
    emailService.sendReservationConfirmation(customerEmail, reservation).catch(() => {});

    return reservation;
  }

  /** Get reservation by number (public lookup) */
  async getByNumber(restaurantId, reservationNumber) {
    const reservation = await Reservation.findOne({
      where: { restaurantId, reservationNumber },
      include: [{ model: Table, as: 'table', attributes: ['tableNumber', 'section', 'capacity'] }],
    });
    if (!reservation) throw new AppError('Reservation not found', 404, ERROR_CODES.NOT_FOUND);
    return reservation;
  }

  /** List reservations for a restaurant (staff) */
  async list(restaurantId, { date, status, page = 1, limit = 20 } = {}) {
    const where = { restaurantId };
    if (date) where.reservationDate = date;
    if (status) where.status = status;
    const offset = (page - 1) * limit;

    const { rows, count } = await Reservation.findAndCountAll({
      where,
      include: [{ model: Table, as: 'table', attributes: ['tableNumber', 'section'] }],
      order: [['reservationDate', 'ASC'], ['reservationTime', 'ASC']],
      limit: parseInt(limit),
      offset,
    });

    return { reservations: rows, pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) } };
  }

  /** Staff: update reservation status */
  async updateStatus(restaurantId, reservationId, newStatus, staffId) {
    const reservation = await Reservation.findOne({ where: { id: reservationId, restaurantId } });
    if (!reservation) throw new AppError('Reservation not found', 404, ERROR_CODES.NOT_FOUND);

    const validTransitions = {
      [STATUS.RESERVATION.PENDING]: [STATUS.RESERVATION.CONFIRMED, STATUS.RESERVATION.CANCELLED],
      [STATUS.RESERVATION.CONFIRMED]: [STATUS.RESERVATION.SEATED, STATUS.RESERVATION.CANCELLED, STATUS.RESERVATION.NO_SHOW],
      [STATUS.RESERVATION.SEATED]: [STATUS.RESERVATION.COMPLETED],
    };

    const allowed = validTransitions[reservation.status];
    if (!allowed || !allowed.includes(newStatus)) {
      throw new AppError(`Cannot transition from ${reservation.status} to ${newStatus}`, 400, 'INVALID_TRANSITION');
    }

    await reservation.update({ status: newStatus });

    // If confirmed, send email
    if (newStatus === STATUS.RESERVATION.CONFIRMED) {
      emailService.sendReservationConfirmation(reservation.customerEmail, reservation).catch(() => {});
    }

    return reservation;
  }

  /** Assign a table to a reservation */
  async assignTable(restaurantId, reservationId, tableId) {
    const reservation = await Reservation.findOne({ where: { id: reservationId, restaurantId } });
    if (!reservation) throw new AppError('Reservation not found', 404, ERROR_CODES.NOT_FOUND);

    await this._checkConflict(
      restaurantId, tableId,
      reservation.reservationDate, reservation.reservationTime,
      reservation.durationMinutes, reservationId
    );

    await reservation.update({ tableId });
    return reservation;
  }

  // ─── Private ─────────────────────────────────────────────────────────────

  async _checkConflict(restaurantId, tableId, date, time, durationMinutes, excludeReservationId = null) {
    // Calculate the window in raw time strings for comparison
    // We check: any reservation on same date for same table that overlaps
    const conflictingWhere = {
      restaurantId,
      tableId,
      reservationDate: date,
      status: { [Op.notIn]: [STATUS.RESERVATION.CANCELLED, STATUS.RESERVATION.NO_SHOW] },
    };
    if (excludeReservationId) conflictingWhere.id = { [Op.ne]: excludeReservationId };

    const existing = await Reservation.findAll({ where: conflictingWhere });

    // Parse times for overlap check
    const toMinutes = (t) => {
      const [h, m] = t.split(':').map(Number);
      return h * 60 + m;
    };
    const newStart = toMinutes(time);
    const newEnd = newStart + durationMinutes;

    for (const res of existing) {
      const existStart = toMinutes(res.reservationTime);
      const existEnd = existStart + res.durationMinutes;
      if (newStart < existEnd && newEnd > existStart) {
        throw new AppError(
          `Table is already reserved during this time window (${res.reservationTime} for ${res.durationMinutes} min). Please choose a different time.`,
          409,
          'TABLE_CONFLICT'
        );
      }
    }
  }
}

module.exports = new ReservationService();
