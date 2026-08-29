import React from 'react';
import { BarChart3 } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const ReportsPage = () => {
  const features = [
    { title: 'Sales & Revenue Analytics', desc: 'Hourly, daily, weekly, and monthly revenue performance' },
    { title: 'Dish Popularity Matrix', desc: 'Identify high-margin stars and low-demand menu items' },
    { title: 'Exportable Audit Reports', desc: 'Download PDF, Excel, and CSV accounting summaries' },
  ];

  return (
    <PlaceholderPage
      title="Analytics & Business Reports"
      subtitle="Detailed sales reports, top-selling dishes, peak dining hours, and profit margins."
      category="Intelligence"
      icon={BarChart3}
      phase="Phase 7"
      features={features}
    />
  );
};

export default ReportsPage;
