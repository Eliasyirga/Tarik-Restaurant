import React from 'react';
import { Search, X, SlidersHorizontal, Salad, Flame } from 'lucide-react';

const MenuSearch = ({
  searchQuery,
  setSearchQuery,
  onOpenMobileFilters,
  activeFilterCount = 0,
}) => {
  return (
    <div className="p-4 sm:p-5 bg-white border-b border-slate-200/80 sticky top-[57px] z-20 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        
        {/* Search Input Box */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6B63]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search our traditional stews, tibs, platters, coffee..."
            className="w-full pl-10 pr-9 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-2xl text-xs sm:text-sm text-[#17201A] placeholder-[#5F6B63] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D] transition"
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

        {/* Mobile Filter Drawer Trigger Button */}
        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="lg:hidden px-3.5 py-2.5 bg-[#FAFAF7] hover:bg-[#DCFCE7] border border-slate-200 hover:border-[#14532D]/30 text-[#14532D] rounded-2xl text-xs font-bold flex items-center gap-2 transition flex-shrink-0 shadow-xs"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="w-5 h-5 bg-[#14532D] text-white text-[10px] font-extrabold rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>

      </div>
    </div>
  );
};

export default MenuSearch;
