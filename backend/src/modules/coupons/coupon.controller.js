const couponService = require('./coupon.service');
const { successResponse } = require('../../utils/responseFormatter');

class CouponController {
  async validateCoupon(req, res, next) {
    try {
      const customerId = req.customer ? req.customer.id : (req.user ? req.user.id : null);
      const { code, subtotal } = req.body;
      const result = await couponService.validateCoupon(
        req.params.restaurantId,
        code,
        subtotal,
        customerId
      );
      return successResponse(res, result, 'Coupon is valid');
    } catch (error) {
      next(error);
    }
  }

  async listCoupons(req, res, next) {
    try {
      const coupons = await couponService.listCoupons(req.params.restaurantId);
      return successResponse(res, { coupons }, 'Coupons retrieved');
    } catch (error) {
      next(error);
    }
  }

  async createCoupon(req, res, next) {
    try {
      const coupon = await couponService.createCoupon(req.params.restaurantId, req.body);
      return successResponse(res, { coupon }, 'Coupon created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async updateCoupon(req, res, next) {
    try {
      const coupon = await couponService.updateCoupon(
        req.params.restaurantId,
        req.params.id,
        req.body
      );
      return successResponse(res, { coupon }, 'Coupon updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteCoupon(req, res, next) {
    try {
      await couponService.deleteCoupon(req.params.restaurantId, req.params.id);
      return successResponse(res, null, 'Coupon deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CouponController();
