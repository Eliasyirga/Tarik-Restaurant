const Joi = require('joi');
const STATUS = require('../../constants/status');

const placeOrderSchema = Joi.object({
  orderType: Joi.string()
    .valid(...Object.values(STATUS.ORDER_TYPE))
    .default(STATUS.ORDER_TYPE.DINE_IN),
  tableId: Joi.string().uuid().optional().allow(null),
  deliveryAddress: Joi.string().max(500).optional().allow('', null),
  specialInstructions: Joi.string().max(1000).optional().allow('', null),
  notes: Joi.string().max(1000).optional().allow('', null),
  items: Joi.array()
    .items(
      Joi.object({
        menuItemId: Joi.string().uuid().required(),
        quantity: Joi.number().integer().min(1).max(100).required(),
        variationOptionId: Joi.string().uuid().optional().allow(null),
        addons: Joi.array()
          .items(
            Joi.object({
              addonId: Joi.string().uuid().required(),
            })
          )
          .optional(),
        notes: Joi.string().max(300).optional().allow('', null),
      })
    )
    .min(1)
    .required(),
});

const updateOrderStatusSchema = Joi.object({
  status: Joi.string()
    .valid(...Object.values(STATUS.ORDER))
    .required(),
  reason: Joi.string().max(500).optional().allow('', null),
});

module.exports = {
  placeOrderSchema,
  updateOrderStatusSchema,
};
