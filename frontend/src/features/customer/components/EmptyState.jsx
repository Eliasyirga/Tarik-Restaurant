import React from 'react';
import { Search, UtensilsCrossed, RefreshCcw } from 'lucide-react';

const EmptyState = ({ type = 'search', onReset }) => {
  if (type === 'category') {
    return (
      <div className="py-20 bg-white rounded-3xl border border-slate-200 flex flex-col items-center gap-3.5 text-center px-6 shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center">
          <UtensilsCrossed className="w-7 h-7" />
        </div>
        <h3 className="text-base font-serif font-bold text-[#0B3B24]">No items available in this category</h3>
        <p className="text-xs text-[#5F6B63] max-w-sm">
          Check back soon for freshly added seasonal specials and dishes.
        </p>
        {onReset && (
          <button
            onClick={onReset}
            className="mt-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            <span>Show All Dishes</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="py-20 bg-white rounded-3xl border border-slate-200 flex flex-col items-center gap-3.5 text-center px-6 shadow-sm">
      <div className="w-14 h-14 rounded-2xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center">
        <Search className="w-7 h-7" />
      </div>
      <h3 className="text-base font-serif font-bold text-[#0B3B24]">No dishes found matching your search</h3>
      <p className="text-xs text-[#5F6B63] max-w-sm">
        Try searching for something else or reset your dietary filters to explore our full menu.
      </p>
      {onReset && (
        <button
          onClick={onReset}
          className="mt-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2"
        >
          <RefreshCcw className="w-3.5 h-3.5" />
          <span>Reset Search & Filters</span>
        </button>
      )}
    </div>
  );
};

export default EmptyState;
