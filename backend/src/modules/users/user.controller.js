const { successResponse } = require('../../utils/responseFormatter');

class UserController {
  async getProfile(req, res, next) {
    try {
      return successResponse(res, { user: req.user }, 'User profile');
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req, res, next) {
    try {
      return successResponse(res, { user: req.body }, 'User profile updated');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UserController();
