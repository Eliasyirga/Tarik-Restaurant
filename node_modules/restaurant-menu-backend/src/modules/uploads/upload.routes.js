const express = require('express');
const router = express.Router();
const uploadController = require('./upload.controller');
const authMiddleware = require('../../middleware/authMiddleware');

router.use(authMiddleware);

router.post('/image', uploadController.uploadImage);

module.exports = router;
