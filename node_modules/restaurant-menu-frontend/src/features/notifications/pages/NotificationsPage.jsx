import React from 'react';
import { Bell } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const NotificationsPage = () => {
  const features = [
    { title: 'Order Push Notifications', desc: 'Instant alerts for incoming tabletop QR orders' },
    { title: 'Stock Warnings', desc: 'Critical threshold notifications for low ingredients' },
    { title: 'Role-Targeted Alerts', desc: 'Route notifications to relevant staff members only' },
  ];

  return (
    <PlaceholderPage
      title="System Notifications & Alerts"
      subtitle="Real-time notifications for kitchen orders, low stock warnings, reservation requests, and staff alerts."
      category="System Alerts"
      icon={Bell}
      phase="Phase 7"
      features={features}
    />
  );
};

export default NotificationsPage;
