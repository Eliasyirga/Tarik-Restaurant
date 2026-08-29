import React from 'react';
import { MapPin, Clock, Sparkles } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const RestaurantInfo = ({ restaurant }) => {
  const { tableNumber } = useCustomerCart();

  return (
    <div className="bg-white border-b border-slate-200/80 px-4 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        
        {/* Left: Quick Brand Status & Table */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold border border-[#166534]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#14532D] animate-pulse"></span>
            <span>Open Now</span>
          </span>

          <span className="font-serif font-bold text-[#0B3B24]">
            {restaurant.name} Menu
          </span>

          {tableNumber ? (
            <span className="px-2 py-0.5 rounded-md bg-[#FAFAF7] text-[#B08D57] text-[10px] font-bold border border-[#B08D57]/40">
              Table #{tableNumber}
            </span>
          ) : (
            <span className="text-[#5F6B63] text-[11px] hidden md:inline">
              • Authentic Clay Pot Stews & Teff Injera
            </span>
          )}
        </div>

        {/* Right: Location & Hours */}
        <div className="flex items-center gap-3.5 text-[11px] text-[#5F6B63]">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#B08D57] flex-shrink-0" />
            <span className="truncate">Bole, Addis Ababa</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#B08D57] flex-shrink-0" />
            <span>8:00 AM – 10:30 PM</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RestaurantInfo;
