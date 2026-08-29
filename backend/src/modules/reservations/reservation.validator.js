const Joi = require('joi');
const STATUS = require('../../constants/status');

const createReservationSchema = Joi.object({
  tableId: Joi.string().uuid().optional().allow(null),
  customerName: Joi.string().trim().min(2).max(100).required(),
  customerEmail: Joi.string().trim().email().required(),
  customerPhone: Joi.string().trim().min(5).max(50).required(),
  reservationDate: Joi.string().isoDate().required(),
  reservationTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/)
    .required()
    .messages({
      'string.pattern.base': 'Reservation time must be in HH:mm or HH:mm:ss format',
    }),
  durationMinutes: Joi.number().integer().min(15).max(480).default(120),
  guestCount: Joi.number().integer().min(1).max(50).default(2),
  tablePreference: Joi.string().max(100).optional().allow('', null),
  specialRequests: Joi.string().max(1000).optional().allow('', null),
});

const updateReservationStatusSchema = Joi.object({
  status: Joi.string()
    .valid(...Object.values(STATUS.RESERVATION))
    .required(),
});

const assignTableSchema = Joi.object({
  tableId: Joi.string().uuid().required(),
});

module.exports = {
  createReservationSchema,
  updateReservationStatusSchema,
  assignTableSchema,
};
