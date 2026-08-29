import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Flame, Beef, Salad, Coffee, Utensils, Soup } from 'lucide-react';

const iconMap = {
  Flame: Flame,
  Beef: Beef,
  Salad: Salad,
  Coffee: Coffee,
  Soup: Soup,
  Utensils: Utensils,
};

const CategoryCard = ({ category, restaurantSlug }) => {
  const menuUrl = `/menu/${restaurantSlug || 'tarik-shiro'}`;
  const IconComponent = iconMap[category.iconName] || Utensils;

  return (
    <Link
      to={menuUrl}
      className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#14532D] shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white flex items-center justify-center transition duration-200 shadow-sm">
            <IconComponent className="w-6 h-6" />
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#FAFAF7] text-[#5F6B63] border border-slate-200 group-hover:border-[#14532D]/30 group-hover:text-[#14532D] transition">
            {category.itemCount} Dishes
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition">
          {category.name}
        </h3>
        <p className="text-xs text-[#5F6B63] mt-2 leading-relaxed line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#14532D]">
        <span>Explore Category</span>
        <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition duration-150" />
      </div>
    </Link>
  );
};

export default CategoryCard;
