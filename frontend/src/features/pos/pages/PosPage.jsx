import React from 'react';
import { CreditCard } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const PosPage = () => {
  const features = [
    { title: 'Touch-Friendly Speed POS', desc: 'Fast item selection with category tabs and dish search' },
    { title: 'Multiple Payment Methods', desc: 'Cash, Telebirr, CBE Birr, Debit/Credit Card splits' },
    { title: 'Fiscal Receipt Printing', desc: 'Instant receipt generation and digital customer copy' },
  ];

  return (
    <PlaceholderPage
      title="Point of Sale (POS) Billing"
      subtitle="Fast counter cashier terminal for taking orders, applying discounts, and processing cash, card, and mobile payments."
      category="Sales & Billing"
      icon={CreditCard}
      phase="Phase 4"
      features={features}
    />
  );
};

export default PosPage;
