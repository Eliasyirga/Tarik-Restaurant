import React from 'react';
import { Search, X, Salad } from 'lucide-react';

const MenuSearch = ({
  searchQuery,
  setSearchQuery,
  fastingOnly,
  setFastingOnly,
}) => {
  return (
    <div className="p-4 bg-white border-b border-slate-200 space-y-3 sticky top-[57px] z-20 shadow-xs">
      <div className="max-w-xl mx-auto space-y-2.5">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6B63]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dishes, drinks and more..."
            className="w-full pl-10 pr-9 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs sm:text-sm text-[#17201A] placeholder-[#5F6B63] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D] transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dietary Filter Pill Toggle */}
        <div className="flex items-center justify-between pt-0.5">
          <span className="text-[11px] text-[#5F6B63]">Dietary filter:</span>
          <button
            onClick={() => setFastingOnly(!fastingOnly)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition flex items-center gap-1.5 ${
              fastingOnly
                ? 'bg-[#14532D] text-white border-[#14532D]'
                : 'bg-[#FAFAF7] text-[#5F6B63] border-slate-200 hover:border-[#14532D]'
            }`}
          >
            <Salad className="w-3.5 h-3.5" />
            <span>Fasting / 100% Vegan</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default MenuSearch;
