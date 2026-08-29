const express = require('express');
const router = express.Router({ mergeParams: true });
const qrCodeController = require('./qr-code.controller');
const authMiddleware = require('../../middleware/authMiddleware');
const tenantMiddleware = require('../../middleware/tenantMiddleware');

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', qrCodeController.getQrCodes);
router.post('/generate', qrCodeController.generateQrCode);

module.exports = router;
