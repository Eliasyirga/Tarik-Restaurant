const Joi = require('joi');
const STATUS = require('../../constants/status');

const updateStatusSchema = Joi.object({
  status: Joi.string().valid(STATUS.RESTAURANT.ACTIVE, STATUS.RESTAURANT.INACTIVE, STATUS.RESTAURANT.PENDING).required(),
});

module.exports = {
  updateStatusSchema,
};
