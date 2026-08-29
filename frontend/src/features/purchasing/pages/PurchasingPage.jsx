import React from 'react';
import { Truck } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const PurchasingPage = () => {
  const features = [
    { title: 'Supplier Directory', desc: 'Spice vendors, butcheries, grain millers, and beverage distributors' },
    { title: 'Purchase Orders (PO)', desc: 'Create, approve, and send purchase orders directly to suppliers' },
    { title: 'Stock Inward Verification', desc: 'Log received shipments and update live inventory counts' },
  ];

  return (
    <PlaceholderPage
      title="Suppliers & Purchasing Orders"
      subtitle="Manage vendor catalogs, purchase orders, goods receipt verification, and accounts payable."
      category="Purchasing"
      icon={Truck}
      phase="Phase 5"
      features={features}
    />
  );
};

export default PurchasingPage;
