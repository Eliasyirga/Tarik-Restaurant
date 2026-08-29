import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Sparkles, Soup, Flame, Salad, Beef, Utensils } from 'lucide-react';

const iconMap = {
  Soup: Soup,
  Flame: Flame,
  Salad: Salad,
  Beef: Beef,
  Utensils: Utensils,
};

const MenuCard = ({ item, currency = 'ETB', restaurantSlug }) => {
  const menuUrl = `/menu/${restaurantSlug || 'tarik-shiro'}`;
  const IconComponent = iconMap[item.iconName] || Utensils;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between group">
      <div>
        {/* Visual Frame Container */}
        <div className="relative h-44 bg-[#FAFAF7] border-b border-slate-100 flex flex-col items-center justify-center p-4">
          
          {/* Tag Badge */}
          {item.tag && (
            <div className="absolute top-3 left-3 z-10 px-2.5 py-0.5 bg-[#14532D] text-white text-[11px] font-bold rounded-md shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#B08D57]" />
              <span>{item.tag}</span>
            </div>
          )}

          {/* Availability Status */}
          <div className="absolute top-3 right-3 z-10 px-2.5 py-0.5 bg-[#DCFCE7] text-[#14532D] border border-[#166534]/20 text-[10px] font-bold rounded-md flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#14532D]"></span>
            <span>Available</span>
          </div>

          {/* Food Icon Container */}
          <div className="w-16 h-16 rounded-2xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center shadow-sm group-hover:scale-105 transition duration-200">
            <IconComponent className="w-8 h-8 text-[#14532D]" />
          </div>

          {/* Category Tag Over Visual */}
          <div className="absolute bottom-2 left-3 bg-white border border-slate-200 px-2 py-0.5 rounded text-[10px] font-semibold text-[#5F6B63]">
            {item.category}
          </div>
        </div>

        {/* Content Details */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition">
            {item.name}
          </h3>

          <p className="text-xs text-[#5F6B63] mt-2 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>
      </div>

      {/* Pricing & CTA */}
      <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between mt-auto">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#5F6B63] block tracking-wider">Price</span>
          <span className="text-lg font-extrabold text-[#14532D]">
            {item.price} {currency}
          </span>
        </div>

        <Link
          to={menuUrl}
          className="px-3.5 py-2 bg-[#FAFAF7] hover:bg-[#14532D] text-[#14532D] hover:text-white border border-slate-200 hover:border-[#14532D] font-semibold text-xs rounded-xl transition duration-150 flex items-center gap-1.5"
        >
          <QrCode className="w-3.5 h-3.5" />
          <span>View Menu</span>
        </Link>
      </div>
    </div>
  );
};

export default MenuCard;
