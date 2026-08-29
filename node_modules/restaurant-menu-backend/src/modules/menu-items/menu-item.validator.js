const Joi = require('joi');

const menuItemSchema = Joi.object({
  categoryId: Joi.string().uuid().required(),
  name: Joi.string().min(2).max(150).required(),
  description: Joi.string().allow('', null),
  price: Joi.number().positive().precision(2).required(),
  image: Joi.string().uri().allow('', null),
  isAvailable: Joi.boolean().default(true),
  displayOrder: Joi.number().integer().min(0).default(0),
});

module.exports = {
  menuItemSchema,
};
