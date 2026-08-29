import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, ArrowRight, QrCode } from 'lucide-react';
import MenuCard from './MenuCard';

const FeaturedMenu = ({ items, currency, restaurantSlug }) => {
  const menuUrl = `/menu/${restaurantSlug || 'tarik-shiro'}`;

  return (
    <section id="featured" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-semibold mb-3 border border-[#166534]/20">
            <Utensils className="w-3.5 h-3.5 text-[#14532D]" />
            <span>Featured Selection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#14532D] font-serif tracking-tight">
            Popular Dishes
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Handcrafted with authentic Ethiopian spices and slow-cooked in traditional clay pots.
          </p>
        </div>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              currency={currency}
              restaurantSlug={restaurantSlug}
            />
          ))}
        </div>

        {/* Bottom Solid Dark Green Action Banner */}
        <div className="mt-14 p-8 rounded-2xl bg-[#14532D] text-white flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#166534] shadow-sm">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold font-serif">Explore all 30+ dishes and drinks</h3>
            <p className="text-[#DCFCE7] text-sm mt-1">
              Check live daily fasting specials, ingredients, and prices on our digital menu.
            </p>
          </div>

          <Link
            to={menuUrl}
            className="whitespace-nowrap px-6 py-3 bg-white text-[#14532D] hover:bg-[#FAFAF7] font-bold text-sm rounded-xl shadow-sm transition duration-150 flex items-center gap-2"
          >
            <QrCode className="w-4 h-4 text-[#14532D]" />
            <span>Open Digital Menu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedMenu;
