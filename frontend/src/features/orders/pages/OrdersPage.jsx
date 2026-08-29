import React from 'react';
import { Receipt } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const OrdersPage = () => {
  const features = [
    { title: 'Live Order Feed', desc: 'Real-time WebSocket feed of incoming tabletop and waiter orders' },
    { title: 'Order Status Lifecycle', desc: 'Pending -> Confirmed -> Cooking -> Ready -> Served -> Paid' },
    { title: 'Split & Merge Bills', desc: 'Flexible bill partitioning across multiple guests' },
  ];

  return (
    <PlaceholderPage
      title="Live Orders & Ticket Management"
      subtitle="Centralized order dispatch system for dine-in, takeaway, and digital menu customer orders."
      category="Sales & Orders"
      icon={Receipt}
      phase="Phase 4"
      features={features}
    />
  );
};

export default OrdersPage;
