const { Payment, Order, OrderItem, MenuItem, Invoice, InvoiceItem } = require('../../database/models');
const { getPaymentAdapter } = require('./payment.adapters');
const AppError = require('../../errors/AppError');
const ERROR_CODES = require('../../constants/errorCodes');
const STATUS = require('../../constants/status');
const sequelize = require('../../config/database');
const crypto = require('crypto');

class PaymentService {
  /**
   * Record and process a payment against an order
   */
  async processPayment(restaurantId, orderId, { amount, method = STATUS.PAYMENT_METHOD.CASH, metadata = {} }) {
    const order = await Order.findOne({
      where: { id: orderId, restaurantId },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: MenuItem, as: 'menuItem' }],
        },
      ],
    });

    if (!order) throw new AppError('Order not found', 404, ERROR_CODES.NOT_FOUND);

    const paymentAmount = parseFloat(amount);
    if (isNaN(paymentAmount) || paymentAmount <= 0) {
      throw new AppError('Payment amount must be greater than 0', 400, ERROR_CODES.VALIDATION_ERROR);
    }

    const adapter = getPaymentAdapter(method);
    const adapterResult = await adapter.processPayment({
      amount: paymentAmount,
      orderId: order.id,
      metadata,
    });

    if (!adapterResult.success) {
      throw new AppError('Payment processing failed', 400, 'PAYMENT_FAILED');
    }

    const transaction = await sequelize.transaction();

    try {
      const payment = await Payment.create(
        {
          orderId: order.id,
          amount: paymentAmount,
          method,
          status: STATUS.PAYMENT.PAID,
          transactionReference: adapterResult.transactionReference,
          paymentGatewayDetails: adapterResult.gatewayResponse,
        },
        { transaction }
      );

      // Check all payments for this order
      const allPayments = await Payment.findAll({
        where: { orderId: order.id, status: STATUS.PAYMENT.PAID },
        transaction,
      });

      const totalPaid = allPayments.reduce(
        (sum, p) => sum + parseFloat(p.amount) - parseFloat(p.refundedAmount || 0),
        0
      );

      const orderTotal = parseFloat(order.total);
      let newPaymentStatus = STATUS.PAYMENT.PARTIAL;

      if (totalPaid >= orderTotal) {
        newPaymentStatus = STATUS.PAYMENT.PAID;
      }

      await order.update({ paymentStatus: newPaymentStatus }, { transaction });

      // If fully paid and no invoice exists, generate invoice
      if (newPaymentStatus === STATUS.PAYMENT.PAID) {
        const existingInvoice = await Invoice.findOne({ where: { orderId: order.id }, transaction });
        if (!existingInvoice) {
          const invoiceNumber = `INV-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
          const invoice = await Invoice.create(
            {
              orderId: order.id,
              invoiceNumber,
              subtotal: order.subtotal,
              discount: order.discount,
              tax: order.tax,
              serviceCharge: order.serviceCharge,
              deliveryFee: order.deliveryFee,
              total: order.total,
              status: 'PAID',
            },
            { transaction }
          );

          for (const item of order.items) {
            await InvoiceItem.create(
              {
                invoiceId: invoice.id,
                name: item.menuItem ? item.menuItem.name : 'Item',
                quantity: item.quantity,
                unitPrice: item.unitPrice,
                totalPrice: (parseFloat(item.unitPrice) * item.quantity).toFixed(2),
              },
              { transaction }
            );
          }
        }
      }

      await transaction.commit();
      return payment;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  /**
   * Refund a payment
   */
  async refundPayment(restaurantId, paymentId, { amount, reason = null }) {
    const payment = await Payment.findByPk(paymentId, {
      include: [{ model: Order, as: 'order' }],
    });

    if (!payment || payment.order.restaurantId !== restaurantId) {
      throw new AppError('Payment record not found', 404, ERROR_CODES.NOT_FOUND);
    }

    const refundAmount = amount ? parseFloat(amount) : parseFloat(payment.amount);
    const availableToRefund = parseFloat(payment.amount) - parseFloat(payment.refundedAmount || 0);

    if (refundAmount > availableToRefund) {
      throw new AppError('Refund amount exceeds refundable balance', 400, 'INVALID_REFUND_AMOUNT');
    }

    const adapter = getPaymentAdapter(payment.method);
    const adapterResult = await adapter.processRefund({
      transactionReference: payment.transactionReference,
      amount: refundAmount,
      reason,
    });

    const newRefundedAmount = parseFloat(payment.refundedAmount || 0) + refundAmount;
    const newStatus = newRefundedAmount >= parseFloat(payment.amount) ? STATUS.PAYMENT.REFUNDED : STATUS.PAYMENT.PARTIAL;

    await payment.update({
      refundedAmount: newRefundedAmount.toFixed(2),
      status: newStatus,
    });

    return payment;
  }

  /**
   * List payments for an order
   */
  async getOrderPayments(restaurantId, orderId) {
    const order = await Order.findOne({ where: { id: orderId, restaurantId } });
    if (!order) throw new AppError('Order not found', 404, ERROR_CODES.NOT_FOUND);

    return Payment.findAll({ where: { orderId } });
  }
}

module.exports = new PaymentService();
