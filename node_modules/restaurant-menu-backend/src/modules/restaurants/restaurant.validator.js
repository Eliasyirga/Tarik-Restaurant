const Joi = require('joi');

const updateRestaurantSchema = Joi.object({
  name: Joi.string().min(2).max(150),
  description: Joi.string().allow('', null),
  phone: Joi.string().allow('', null),
  address: Joi.string().allow('', null),
  currency: Joi.string().max(10),
});

module.exports = {
  updateRestaurantSchema,
};
