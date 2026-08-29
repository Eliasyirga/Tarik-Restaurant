class PaymentAdapter {
  async processPayment({ amount, currency, orderId, metadata }) {
    throw new Error('processPayment must be implemented by adapter');
  }

  async processRefund({ transactionReference, amount, reason }) {
    throw new Error('processRefund must be implemented by adapter');
  }
}

class CashPaymentAdapter extends PaymentAdapter {
  async processPayment({ amount, orderId }) {
    return {
      success: true,
      transactionReference: `CASH-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      gatewayResponse: { method: 'CASH', receivedAt: new Date() },
    };
  }

  async processRefund({ transactionReference, amount }) {
    return {
      success: true,
      refundReference: `REF-CASH-${Date.now()}`,
      gatewayResponse: { method: 'CASH', refundedAt: new Date() },
    };
  }
}

class CardPaymentAdapter extends PaymentAdapter {
  async processPayment({ amount, currency = 'ETB', orderId }) {
    return {
      success: true,
      transactionReference: `CARD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      gatewayResponse: { method: 'CARD', status: 'AUTHORIZED', currency },
    };
  }

  async processRefund({ transactionReference, amount }) {
    return {
      success: true,
      refundReference: `REF-CARD-${Date.now()}`,
      gatewayResponse: { method: 'CARD', status: 'REFUNDED' },
    };
  }
}

class MobileMoneyPaymentAdapter extends PaymentAdapter {
  async processPayment({ amount, currency = 'ETB', orderId, metadata }) {
    // Supports Telebirr, CBE Birr mock adapters
    const provider = metadata && metadata.provider ? metadata.provider : 'TELEBIRR';
    return {
      success: true,
      transactionReference: `${provider}-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      gatewayResponse: { provider, status: 'SUCCESS', currency },
    };
  }

  async processRefund({ transactionReference, amount }) {
    return {
      success: true,
      refundReference: `REF-MM-${Date.now()}`,
      gatewayResponse: { status: 'REFUNDED' },
    };
  }
}

const getPaymentAdapter = (method) => {
  switch (method) {
    case 'CASH':
      return new CashPaymentAdapter();
    case 'CARD':
      return new CardPaymentAdapter();
    case 'MOBILE_MONEY':
    case 'BANK_TRANSFER':
    case 'ONLINE':
      return new MobileMoneyPaymentAdapter();
    default:
      return new CashPaymentAdapter();
  }
};

module.exports = {
  CashPaymentAdapter,
  CardPaymentAdapter,
  MobileMoneyPaymentAdapter,
  getPaymentAdapter,
};
