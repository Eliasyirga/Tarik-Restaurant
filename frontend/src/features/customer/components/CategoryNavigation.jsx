import React from 'react';

const CategoryNavigation = ({
  categories,
  selectedCategory,
  onSelectCategory,
  totalItemsCount,
}) => {
  return (
    <div className="bg-white border-b border-slate-200 px-4 py-2.5 sticky top-[134px] z-20 shadow-xs overflow-x-auto custom-scrollbar">
      <div className="max-w-xl mx-auto flex gap-2">
        
        {/* All Items Pill */}
        <button
          onClick={() => onSelectCategory('ALL')}
          className={`px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition duration-150 ${
            selectedCategory === 'ALL'
              ? 'bg-[#14532D] text-white shadow-xs'
              : 'bg-[#FAFAF7] text-[#5F6B63] border border-slate-200 hover:bg-[#DCFCE7] hover:text-[#14532D]'
          }`}
        >
          All Items ({totalItemsCount})
        </button>

        {/* Dynamic Category Pills */}
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.name)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition duration-150 ${
              selectedCategory === cat.name
                ? 'bg-[#14532D] text-white shadow-xs'
                : 'bg-[#FAFAF7] text-[#5F6B63] border border-slate-200 hover:bg-[#DCFCE7] hover:text-[#14532D]'
            }`}
          >
            {cat.name}
          </button>
        ))}

      </div>
    </div>
  );
};

export default CategoryNavigation;
