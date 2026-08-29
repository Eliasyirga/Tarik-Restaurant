const notificationService = require('./notification.service');
const { successResponse, paginatedResponse } = require('../../utils/responseFormatter');

class NotificationController {
  async list(req, res, next) {
    try {
      const userId = req.user ? req.user.id : null;
      const customerId = req.customer ? req.customer.id : null;
      const { page, limit } = req.query;

      const result = await notificationService.listNotifications({
        userId,
        customerId,
        page,
        limit,
      });

      return paginatedResponse(res, result.notifications, result.pagination, 'Notifications retrieved');
    } catch (error) {
      next(error);
    }
  }

  async markRead(req, res, next) {
    try {
      const userId = req.user ? req.user.id : null;
      const customerId = req.customer ? req.customer.id : null;

      const notification = await notificationService.markRead(req.params.id, {
        userId,
        customerId,
      });

      return successResponse(res, { notification }, 'Notification marked as read');
    } catch (error) {
      next(error);
    }
  }

  async markAllRead(req, res, next) {
    try {
      const userId = req.user ? req.user.id : null;
      const customerId = req.customer ? req.customer.id : null;

      await notificationService.markAllRead({ userId, customerId });
      return successResponse(res, null, 'All notifications marked as read');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new NotificationController();
