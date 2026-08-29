const { successResponse } = require('../../utils/responseFormatter');

class QrCodeController {
  async getQrCodes(req, res, next) {
    try {
      return successResponse(res, { qrCodes: [] }, 'QR codes retrieved');
    } catch (error) {
      next(error);
    }
  }

  async generateQrCode(req, res, next) {
    try {
      return successResponse(res, { qrCodeUrl: '' }, 'QR code generated successfully', 201);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new QrCodeController();
