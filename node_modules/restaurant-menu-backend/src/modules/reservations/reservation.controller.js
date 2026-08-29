const reservationService = require('./reservation.service');
const { successResponse, paginatedResponse } = require('../../utils/responseFormatter');

class ReservationController {
  /** Public: Submit a reservation */
  async create(req, res, next) {
    try {
      const reservation = await reservationService.create(req.params.restaurantId, req.body);
      return successResponse(res, { reservation }, 'Reservation submitted successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  /** Public: Check reservation status by number */
  async getByNumber(req, res, next) {
    try {
      const reservation = await reservationService.getByNumber(
        req.params.restaurantId,
        req.params.reservationNumber
      );
      return successResponse(res, { reservation }, 'Reservation retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  /** Staff: List reservations */
  async list(req, res, next) {
    try {
      const { date, status, page, limit } = req.query;
      const result = await reservationService.list(req.params.restaurantId, {
        date,
        status,
        page,
        limit,
      });
      return paginatedResponse(res, result.reservations, result.pagination, 'Reservations retrieved');
    } catch (error) {
      next(error);
    }
  }

  /** Staff: Update reservation status */
  async updateStatus(req, res, next) {
    try {
      const reservation = await reservationService.updateStatus(
        req.params.restaurantId,
        req.params.id,
        req.body.status,
        req.user.id
      );
      return successResponse(res, { reservation }, 'Reservation status updated successfully');
    } catch (error) {
      next(error);
    }
  }

  /** Staff: Assign table to reservation */
  async assignTable(req, res, next) {
    try {
      const reservation = await reservationService.assignTable(
        req.params.restaurantId,
        req.params.id,
        req.body.tableId
      );
      return successResponse(res, { reservation }, 'Table assigned to reservation successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ReservationController();
