import React from 'react';
import { Utensils, MapPin, Clock, CheckCircle2, Phone } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const CustomerHero = ({ restaurant }) => {
  const { tableNumber } = useCustomerCart();

  return (
    <div className="bg-[#14532D] text-white p-5 sm:p-6 border-b border-[#166534] relative">
      <div className="max-w-xl mx-auto space-y-3">
        
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-[#0B3B24] border border-[#166534] text-[#B08D57] text-[10px] font-bold uppercase tracking-wider rounded-md">
                Traditional Cuisine
              </span>
              {tableNumber ? (
                <span className="px-2.5 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold uppercase tracking-wider rounded-md">
                  Table #{tableNumber} Identified
                </span>
              ) : (
                <span className="px-2 py-0.5 bg-[#0B3B24] text-[#DCFCE7] text-[10px] font-bold rounded-md flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Open Now
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-white">
              {restaurant.name}
            </h1>
            <p className="text-xs text-[#DCFCE7] leading-relaxed max-w-sm">
              {restaurant.tagline || 'Traditional Ethiopian clay pot dishes prepared fresh for you.'}
            </p>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center flex-shrink-0 text-white shadow-xs">
            <Utensils className="w-6 h-6 text-[#DCFCE7]" />
          </div>
        </div>

        {/* Storefront Info Badges */}
        <div className="pt-3 border-t border-[#166534] flex flex-wrap items-center gap-4 text-[11px] text-[#DCFCE7]">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Bole, Addis Ababa</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>10:00 AM – 10:00 PM</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CustomerHero;
