import React from 'react';
import { Wallet } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const ExpensesPage = () => {
  const features = [
    { title: 'Expense Categorization', desc: 'Utilities, Ingredients, Staff, Maintenance, Marketing' },
    { title: 'Receipt Attachments', desc: 'Upload and store invoices and tax receipts' },
    { title: 'Net Profit Calculations', desc: 'Real-time daily Gross Revenue minus Operating Expenses' },
  ];

  return (
    <PlaceholderPage
      title="Expense Tracking & Cost Control"
      subtitle="Track daily operating expenses, utilities, rent, ingredient purchases, and staff wages."
      category="Finance"
      icon={Wallet}
      phase="Phase 6"
      features={features}
    />
  );
};

export default ExpensesPage;
