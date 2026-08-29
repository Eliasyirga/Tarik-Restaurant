const express = require('express');
const router = express.Router({ mergeParams: true });
const categoryController = require('./category.controller');
const authMiddleware = require('../../middleware/authMiddleware');
const tenantMiddleware = require('../../middleware/tenantMiddleware');

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', categoryController.getCategories);
router.post('/', categoryController.createCategory);
router.put('/:id', categoryController.updateCategory);
router.delete('/:id', categoryController.deleteCategory);
router.patch('/reorder', categoryController.reorderCategories);

module.exports = router;
