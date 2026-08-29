const { successResponse } = require('../../utils/responseFormatter');

class UploadController {
  async uploadImage(req, res, next) {
    try {
      return successResponse(res, { url: '' }, 'Image uploaded successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UploadController();
