import React from 'react';
import { Sparkles } from 'lucide-react';

const MenuHero = () => {
  return (
    <div className="bg-[#14532D] text-white px-4 sm:px-6 py-3 border-b border-[#166534]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#B08D57] flex-shrink-0" />
          <p className="text-xs sm:text-sm font-serif font-bold text-white">
            Discover Traditional Flavors & Earthen Stews
          </p>
        </div>

        <span className="text-[11px] text-[#DCFCE7]/90 font-medium hidden sm:inline">
          Order directly as guest • Fast kitchen preparation
        </span>

      </div>
    </div>
  );
};

export default MenuHero;
