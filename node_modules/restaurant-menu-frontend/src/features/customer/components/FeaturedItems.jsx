import React from 'react';
import { Flame, Sparkles } from 'lucide-react';
import FoodCard from './FoodCard';

const FeaturedItems = ({ items, onOpenDetails, currency = 'ETB' }) => {
  if (!items || items.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D]">
            <Flame className="w-4 h-4 text-[#B08D57]" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-[#0B3B24]">
              Popular Today
            </h2>
            <span className="text-[11px] text-[#5F6B63] block -mt-0.5">Most-loved dishes by our dining guests</span>
          </div>
        </div>

        <span className="px-2.5 py-1 bg-[#FAFAF7] border border-slate-200 text-[#14532D] text-xs font-bold rounded-lg hidden sm:inline-block">
          {items.length} House Favorites
        </span>
      </div>

      {/* Grid: 2 columns on mobile/tablet, 3-4 on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        {items.map((dish) => (
          <FoodCard
            key={`featured-${dish.id}`}
            item={dish}
            onOpenDetails={onOpenDetails}
            currency={currency}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedItems;
