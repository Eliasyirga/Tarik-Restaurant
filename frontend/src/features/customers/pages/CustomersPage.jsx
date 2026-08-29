import React from 'react';
import { Heart } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const CustomersPage = () => {
  const features = [
    { title: 'Customer Profiles', desc: 'Contact details, dietary preferences (e.g., Fasting/Vegan)' },
    { title: 'Order History', desc: 'Complete record of past visits, favorite dishes, and spend total' },
    { title: 'Loyalty & Discounts', desc: 'Reward frequent diners and run automated return campaigns' },
  ];

  return (
    <PlaceholderPage
      title="Customer CRM & Dining History"
      subtitle="Maintain customer profiles, dining preferences, order history, and loyalty programs."
      category="CRM & Growth"
      icon={Heart}
      phase="Phase 6"
      features={features}
    />
  );
};

export default CustomersPage;
