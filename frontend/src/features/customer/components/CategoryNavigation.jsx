import React from 'react';
import { UtensilsCrossed, Flame, Beef, Salad, Soup, Coffee, Sparkles } from 'lucide-react';

const iconMap = {
  UtensilsCrossed,
  Flame,
  Beef,
  Salad,
  Soup,
  Coffee,
};

const CategoryNavigation = ({
  categories,
  selectedCategory,
  onSelectCategory,
  totalItemsCount,
}) => {
  return (
    <div className="bg-white border-b border-slate-200 px-4 py-3 sticky top-[138px] z-20 shadow-xs overflow-x-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto flex items-center gap-2.5">
        
        {/* Dynamic Category Tabs */}
        {categories.map((cat) => {
          const Icon = iconMap[cat.iconName] || UtensilsCrossed;
          const isSelected =
            selectedCategory === cat.name ||
            (cat.slug === 'all' && selectedCategory === 'ALL');

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.slug === 'all' ? 'ALL' : cat.name)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-150 flex items-center gap-2 border ${
                isSelected
                  ? 'bg-[#14532D] text-white border-[#14532D] shadow-xs'
                  : 'bg-[#FAFAF7] text-[#5F6B63] border-slate-200 hover:bg-[#DCFCE7] hover:text-[#14532D] hover:border-[#14532D]/30'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#B08D57]' : 'text-[#5F6B63]'}`} />
              <span>{cat.name}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isSelected ? 'bg-[#0B3B24] text-[#DCFCE7]' : 'bg-slate-200/60 text-[#5F6B63]'
                }`}
              >
                {cat.count || (cat.slug === 'all' ? totalItemsCount : '')}
              </span>
            </button>
          );
        })}

      </div>
    </div>
  );
};

export default CategoryNavigation;
