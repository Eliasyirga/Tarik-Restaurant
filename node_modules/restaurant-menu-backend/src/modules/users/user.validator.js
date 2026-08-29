const Joi = require('joi');
const ROLES = require('../../constants/roles');

const STAFF_ROLES = [
  ROLES.MANAGER, ROLES.WAITER, ROLES.CASHIER,
  ROLES.KITCHEN_STAFF, ROLES.DELIVERY, ROLES.STAFF,
];

const createStaffSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(8).max(128).required(),
  role: Joi.string().valid(...STAFF_ROLES).required(),
  phone: Joi.string().max(30).optional(),
});

const updateStaffSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(100).optional(),
  phone: Joi.string().max(30).optional().allow('', null),
  role: Joi.string().valid(...STAFF_ROLES).optional(),
}).min(1);

module.exports = { createStaffSchema, updateStaffSchema };
