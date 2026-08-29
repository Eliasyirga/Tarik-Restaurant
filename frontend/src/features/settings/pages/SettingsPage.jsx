import React from 'react';
import { Sliders } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const SettingsPage = () => {
  const features = [
    { title: 'Store Profile & Currency', desc: 'Restaurant details, operating hours, and ETB defaults' },
    { title: 'Tax & Service Charges', desc: 'Configure VAT, TOT, and optional service charge percentages' },
    { title: 'Multi-Branch Management', desc: 'Manage multiple restaurant branches under a single master account' },
  ];

  return (
    <PlaceholderPage
      title="Restaurant ERP & System Settings"
      subtitle="Configure restaurant profile, currency (ETB), tax rates (VAT/TOT), receipt templates, and branches."
      category="Configuration"
      icon={Sliders}
      phase="Phase 1"
      features={features}
    />
  );
};

export default SettingsPage;
