import React from 'react';
import { Boxes } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const InventoryPage = () => {
  const features = [
    { title: 'Ingredient Stock Levels', desc: 'Track Teff flour, Shiro powder, spices, meats, and cooking oils' },
    { title: 'Recipe Dish Costing', desc: 'Automatic inventory deduction upon order completion' },
    { title: 'Low Stock Alerts', desc: 'Configurable threshold warnings to prevent kitchen shortages' },
  ];

  return (
    <PlaceholderPage
      title="Inventory & Stock Management"
      subtitle="Track raw food ingredients, dry goods, beverages, stock movements, and automatic low-stock alerts."
      category="Supply Chain"
      icon={Boxes}
      phase="Phase 5"
      features={features}
    />
  );
};

export default InventoryPage;
