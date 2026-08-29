const { successResponse } = require('../../utils/responseFormatter');

class CategoryController {
  async getCategories(req, res, next) {
    try {
      return successResponse(res, { categories: [] }, 'Categories retrieved');
    } catch (error) {
      next(error);
    }
  }

  async createCategory(req, res, next) {
    try {
      return successResponse(res, { category: req.body }, 'Category created', 201);
    } catch (error) {
      next(error);
    }
  }

  async updateCategory(req, res, next) {
    try {
      return successResponse(res, { category: req.body }, 'Category updated');
    } catch (error) {
      next(error);
    }
  }

  async deleteCategory(req, res, next) {
    try {
      return successResponse(res, null, 'Category deleted');
    } catch (error) {
      next(error);
    }
  }

  async reorderCategories(req, res, next) {
    try {
      return successResponse(res, null, 'Categories reordered');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CategoryController();
