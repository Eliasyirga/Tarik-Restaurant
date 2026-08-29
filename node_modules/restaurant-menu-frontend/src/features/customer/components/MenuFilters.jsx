import React from 'react';
import {
  UtensilsCrossed, Flame, Salad, Beef, Soup, Coffee,
  SlidersHorizontal, RotateCcw, Check, X
} from 'lucide-react';

const iconMap = {
  UtensilsCrossed,
  Flame,
  Beef,
  Salad,
  Soup,
  Coffee,
};

const MenuFilters = ({
  categories = [],
  selectedCategory,
  onSelectCategory,
  fastingOnly,
  setFastingOnly,
  popularOnly,
  setPopularOnly,
  selectedSpice,
  setSelectedSpice,
  sortBy,
  setSortBy,
  onResetFilters,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const filterContent = (
    <div className="space-y-5">
      
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#14532D]" />
          <h3 className="text-sm font-serif font-bold text-[#0B3B24]">Filters & Categories</h3>
        </div>
        <button
          type="button"
          onClick={onResetFilters}
          className="text-[11px] font-semibold text-[#B08D57] hover:text-[#0B3B24] flex items-center gap-1 transition"
          title="Reset all filters"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* 1. Category Selector */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-[#5F6B63] uppercase tracking-wider block">
          Menu Category
        </label>
        <div className="space-y-1">
          {categories.map((cat) => {
            const Icon = iconMap[cat.iconName] || UtensilsCrossed;
            const isSelected =
              selectedCategory === cat.name ||
              (cat.slug === 'all' && selectedCategory === 'ALL');

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSelectCategory(cat.slug === 'all' ? 'ALL' : cat.name);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-all duration-150 text-left ${
                  isSelected
                    ? 'bg-[#14532D] text-white shadow-xs'
                    : 'bg-[#FAFAF7] text-[#17201A] hover:bg-[#DCFCE7] hover:text-[#14532D]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${isSelected ? 'text-[#B08D57]' : 'text-[#5F6B63]'}`} />
                  <span className="truncate">{cat.name}</span>
                </div>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono font-bold flex-shrink-0 ${
                    isSelected ? 'bg-[#0B3B24] text-[#DCFCE7]' : 'bg-slate-200/70 text-[#5F6B63]'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Dietary Preferences */}
      <div className="space-y-2 pt-3.5 border-t border-slate-200/80">
        <label className="text-[10px] font-bold text-[#5F6B63] uppercase tracking-wider block">
          Dietary & Highlights
        </label>
        <div className="space-y-1.5">
          {/* Vegan / Fasting */}
          <button
            type="button"
            onClick={() => setFastingOnly(!fastingOnly)}
            className={`w-full p-2 rounded-xl border text-xs font-semibold flex items-center justify-between transition ${
              fastingOnly
                ? 'bg-[#DCFCE7] border-[#14532D] text-[#14532D] shadow-xs'
                : 'bg-[#FAFAF7] border-slate-200 text-[#17201A] hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-md flex items-center justify-center border ${fastingOnly ? 'bg-[#14532D] border-[#14532D] text-white' : 'border-slate-300 bg-white'}`}>
                {fastingOnly && <Check className="w-3 h-3" />}
              </div>
              <span className="flex items-center gap-1.5">
                <Salad className="w-3.5 h-3.5 text-[#14532D]" />
                <span>100% Vegan / Fasting</span>
              </span>
            </div>
            <span className="text-[10px] text-[#5F6B63]">Ye-Tsom</span>
          </button>

          {/* Popular Dishes */}
          <button
            type="button"
            onClick={() => setPopularOnly(!popularOnly)}
            className={`w-full p-2 rounded-xl border text-xs font-semibold flex items-center justify-between transition ${
              popularOnly
                ? 'bg-[#DCFCE7] border-[#14532D] text-[#14532D] shadow-xs'
                : 'bg-[#FAFAF7] border-slate-200 text-[#17201A] hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-md flex items-center justify-center border ${popularOnly ? 'bg-[#14532D] border-[#14532D] text-white' : 'border-slate-300 bg-white'}`}>
                {popularOnly && <Check className="w-3 h-3" />}
              </div>
              <span className="flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#B08D57]" />
                <span>Popular Favorites</span>
              </span>
            </div>
            <span className="text-[10px] text-[#5F6B63]">Top Picks</span>
          </button>
        </div>
      </div>

      {/* 3. Spice Level Filter */}
      <div className="space-y-2 pt-3.5 border-t border-slate-200/80">
        <label className="text-[10px] font-bold text-[#5F6B63] uppercase tracking-wider block">
          Spice Intensity
        </label>
        <div className="grid grid-cols-4 gap-1">
          {['ALL', 'Mild', 'Medium', 'Spicy'].map((spice) => {
            const isSelected = selectedSpice === spice;
            return (
              <button
                key={spice}
                type="button"
                onClick={() => setSelectedSpice(spice)}
                className={`py-1.5 px-1 rounded-xl text-[11px] font-bold text-center border transition ${
                  isSelected
                    ? 'bg-[#14532D] text-white border-[#14532D] shadow-xs'
                    : 'bg-[#FAFAF7] border-slate-200 text-[#5F6B63] hover:border-[#14532D]/40'
                }`}
              >
                {spice === 'ALL' ? 'Any' : spice}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Sort Options */}
      <div className="space-y-2 pt-3.5 border-t border-slate-200/80">
        <label className="text-[10px] font-bold text-[#5F6B63] uppercase tracking-wider block">
          Sort Order
        </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full px-3 py-2 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs font-semibold text-[#17201A] focus:outline-none focus:border-[#14532D]"
        >
          <option value="default">Featured / Recommended</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="prep-time">Fastest Preparation</option>
        </select>
      </div>

    </div>
  );

  return (
    <>
      {/* Fixed / Sticky Desktop Sidebar */}
      <aside className="hidden lg:block w-64 xl:w-72 flex-shrink-0">
        <div className="sticky top-[76px] max-h-[calc(100vh-92px)] overflow-y-auto bg-white rounded-3xl border border-slate-200/90 p-5 shadow-sm space-y-4">
          {filterContent}
        </div>
      </aside>

      {/* Mobile Drawer / Bottom Sheet */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end lg:hidden animate-fadeIn"
          onClick={onCloseMobile}
        >
          <div
            className="w-full max-w-xs bg-white h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between animate-slideLeft"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
                <span className="font-serif font-bold text-base text-[#0B3B24]">Filters</span>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {filterContent}
            </div>

            <div className="pt-6 border-t border-slate-100">
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-full py-3 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-md transition"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MenuFilters;
