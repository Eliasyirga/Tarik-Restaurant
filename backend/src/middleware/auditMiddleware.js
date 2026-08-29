const { AuditLog } = require('../database/models');

/**
 * Creates an audit log middleware helper.
 * @param {string} moduleName
 * @param {string} actionName
 */
const auditLog = (moduleName, actionName) => {
  return async (req, res, next) => {
    // Intercept response to log only on success
    const originalJson = res.json;

    res.json = function (data) {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        AuditLog.create({
          userId: req.user ? req.user.id : null,
          action: actionName,
          module: moduleName,
          targetId: req.params.id || req.params.orderId || null,
          newValues: req.body || null,
          ipAddress: req.ip,
        }).catch((err) => {
          console.error('AuditLog creation error:', err);
        });
      }
      return originalJson.apply(this, arguments);
    };

    next();
  };
};

module.exports = auditLog;
