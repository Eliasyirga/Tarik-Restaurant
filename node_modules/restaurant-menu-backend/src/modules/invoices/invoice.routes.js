const express = require('express');
const router = express.Router({ mergeParams: true });
const invoiceController = require('./invoice.controller');
const authenticate = require('../../middleware/authMiddleware');
const roleMiddleware = require('../../middleware/roleMiddleware');
const ROLES = require('../../constants/roles');

// GET /api/v1/invoices/:invoiceNumber (Public lookup)
router.get('/lookup/:invoiceNumber', invoiceController.getByInvoiceNumber);

// GET /api/v1/restaurants/:restaurantId/invoices (Staff listing)
const canViewInvoices = roleMiddleware(
  ROLES.SUPER_ADMIN,
  ROLES.RESTAURANT_ADMIN,
  ROLES.MANAGER,
  ROLES.CASHIER
);

router.get('/', authenticate, canViewInvoices, invoiceController.listInvoices);

module.exports = router;
