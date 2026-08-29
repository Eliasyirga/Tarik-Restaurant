import React from 'react';
import { Flame } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const KitchenPage = () => {
  const features = [
    { title: 'Kitchen Stations', desc: 'Route Shiro dishes, Grill/Tibs items, and Drinks to separate screens' },
    { title: 'Order Timing Alerts', desc: 'Visual countdown timers to ensure timely dish preparation' },
    { title: 'One-Tap Bump Bar', desc: 'Mark dishes as cooking or ready with instant waiter notification' },
  ];

  return (
    <PlaceholderPage
      title="Kitchen Display System (KDS)"
      subtitle="Real-time order tickets for kitchen stations, prep-time tracking, and cook dispatching."
      category="Kitchen Operations"
      icon={Flame}
      phase="Phase 4"
      features={features}
    />
  );
};

export default KitchenPage;
