const Joi = require('joi');
const STATUS = require('../../constants/status');

const qrCodeGenerateSchema = Joi.object({
  type: Joi.string().valid(STATUS.QR_CODE_TYPES.MENU_URL, STATUS.QR_CODE_TYPES.TABLE_QR).default(STATUS.QR_CODE_TYPES.MENU_URL),
  tableNumber: Joi.string().allow('', null),
});

module.exports = {
  qrCodeGenerateSchema,
};
