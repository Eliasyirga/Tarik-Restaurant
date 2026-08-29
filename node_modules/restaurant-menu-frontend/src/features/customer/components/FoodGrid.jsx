import React from 'react';
import { UtensilsCrossed } from 'lucide-react';
import FoodCard from './FoodCard';

const FoodGrid = ({
  items,
  selectedCategory,
  onOpenDetails,
  currency = 'ETB',
}) => {
  return (
    <section className="space-y-4">
      {/* Category Header */}
      <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-200/80">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D]">
            <UtensilsCrossed className="w-4 h-4 text-[#14532D]" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-[#0B3B24]">
              {selectedCategory === 'ALL' ? 'Explore Full Menu' : selectedCategory}
            </h2>
            <span className="text-[11px] text-[#5F6B63] block -mt-0.5">Authentic dishes prepared to order</span>
          </div>
        </div>

        <span className="px-2.5 py-1 bg-[#DCFCE7] text-[#14532D] text-xs font-bold rounded-lg border border-[#166534]/15">
          {items.length} {items.length === 1 ? 'Dish' : 'Dishes'}
        </span>
      </div>

      {/* Grid: 2 per row on mobile (when readable), 3-4 on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        {items.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            onOpenDetails={onOpenDetails}
            currency={currency}
          />
        ))}
      </div>
    </section>
  );
};

export default FoodGrid;
