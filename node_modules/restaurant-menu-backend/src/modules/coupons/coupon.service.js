const { Coupon, CouponUsage, Order } = require('../../database/models');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const STATUS = require('../../constants/status');
const { Op } = require('sequelize');

class CouponService {
  /**
   * Validate and calculate discount for a coupon code on an order subtotal
   */
  async validateCoupon(restaurantId, code, subtotal, customerId = null) {
    const coupon = await Coupon.findOne({
      where: {
        restaurantId,
        code: code.trim().toUpperCase(),
        isActive: true,
        expiresAt: { [Op.gt]: new Date() },
      },
    });

    if (!coupon) {
      throw new AppError('Invalid or expired coupon code', 400, 'INVALID_COUPON');
    }

    if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
      throw new AppError('Coupon usage limit reached', 400, 'COUPON_LIMIT_REACHED');
    }

    if (parseFloat(subtotal) < parseFloat(coupon.minOrderAmount)) {
      throw new AppError(
        `Minimum order amount of ${coupon.minOrderAmount} required for this coupon`,
        400,
        'MINIMUM_ORDER_NOT_MET'
      );
    }

    // Check if customer already used coupon if usage is restricted
    if (customerId) {
      const alreadyUsed = await CouponUsage.findOne({
        where: { couponId: coupon.id, customerId },
      });
      if (alreadyUsed) {
        throw new AppError('You have already used this coupon code', 400, 'COUPON_ALREADY_USED');
      }
    }

    let discount = 0;
    if (coupon.type === STATUS.COUPON.PERCENTAGE) {
      discount = (parseFloat(subtotal) * parseFloat(coupon.value)) / 100;
      if (coupon.maxDiscount && discount > parseFloat(coupon.maxDiscount)) {
        discount = parseFloat(coupon.maxDiscount);
      }
    } else if (coupon.type === STATUS.COUPON.FIXED) {
      discount = parseFloat(coupon.value);
    }

    return {
      coupon,
      discount: discount.toFixed(2),
    };
  }

  /**
   * List coupons for a restaurant
   */
  async listCoupons(restaurantId) {
    return Coupon.findAll({ where: { restaurantId }, order: [['createdAt', 'DESC']] });
  }

  /**
   * Create a new coupon
   */
  async createCoupon(restaurantId, couponData) {
    const existing = await Coupon.findOne({
      where: { restaurantId, code: couponData.code.trim().toUpperCase() },
    });
    if (existing) throw new AppError('Coupon with this code already exists', 409, ERROR_CODES.CONFLICT);

    return Coupon.create({
      ...couponData,
      restaurantId,
      code: couponData.code.trim().toUpperCase(),
    });
  }

  /**
   * Update a coupon
   */
  async updateCoupon(restaurantId, couponId, updateData) {
    const coupon = await Coupon.findOne({ where: { id: couponId, restaurantId } });
    if (!coupon) throw new AppError('Coupon not found', 404, ERROR_CODES.NOT_FOUND);

    await coupon.update(updateData);
    return coupon;
  }

  /**
   * Delete a coupon
   */
  async deleteCoupon(restaurantId, couponId) {
    const coupon = await Coupon.findOne({ where: { id: couponId, restaurantId } });
    if (!coupon) throw new AppError('Coupon not found', 404, ERROR_CODES.NOT_FOUND);

    await coupon.destroy();
  }
}

module.exports = new CouponService();
