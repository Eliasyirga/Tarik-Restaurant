const { Notification } = require('../../database/models');

class NotificationService {
  /** List notifications for user or customer */
  async listNotifications({ userId, customerId, page = 1, limit = 20 } = {}) {
    const where = {};
    if (userId) where.userId = userId;
    if (customerId) where.customerId = customerId;

    const offset = (page - 1) * limit;

    const { rows, count } = await Notification.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    return {
      notifications: rows,
      pagination: { total: count, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(count / limit) },
    };
  }

  /** Mark single notification as read */
  async markRead(id, { userId, customerId }) {
    const where = { id };
    if (userId) where.userId = userId;
    if (customerId) where.customerId = customerId;

    const notification = await Notification.findOne({ where });
    if (notification) {
      await notification.update({ isRead: true });
    }
    return notification;
  }

  /** Mark all notifications as read */
  async markAllRead({ userId, customerId }) {
    const where = {};
    if (userId) where.userId = userId;
    if (customerId) where.customerId = customerId;

    await Notification.update({ isRead: true }, { where });
  }

  /** Create a notification */
  async create({ userId, customerId, title, message, type, link }) {
    return Notification.create({
      userId,
      customerId,
      title,
      message,
      type,
      link,
    });
  }
}

module.exports = new NotificationService();
