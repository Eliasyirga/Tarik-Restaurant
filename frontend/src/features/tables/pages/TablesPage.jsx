import React from 'react';
import { LayoutGrid } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const TablesPage = () => {
  const features = [
    { title: 'Dining Room Layouts', desc: 'Group tables by Main Hall, Terrace, VIP Rooms, and Bar' },
    { title: 'Table-Specific QR Codes', desc: 'Direct guests to table-linked digital menus' },
    { title: 'Live Occupancy Status', desc: 'Real-time Available, Occupied, Reserved, and Cleaning indicators' },
  ];

  return (
    <PlaceholderPage
      title="Table & Dining Area Management"
      subtitle="Configure dining rooms, outdoor patios, table numbers, guest capacities, and table-specific QR assignments."
      category="Restaurant Operations"
      icon={LayoutGrid}
      phase="Phase 4"
      features={features}
    />
  );
};

export default TablesPage;
