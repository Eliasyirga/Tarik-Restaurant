import React from 'react';
import { UtensilsCrossed, MapPin, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const CustomerHero = ({ restaurant }) => {
  const { tableNumber } = useCustomerCart();

  return (
    <div className="bg-[#14532D] text-white p-6 sm:p-8 border-b border-[#166534] relative overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 bg-[#0B3B24] border border-[#166534] text-[#B08D57] text-[10px] font-bold uppercase tracking-wider rounded-md">
                Official Digital Menu
              </span>
              {tableNumber ? (
                <span className="px-2.5 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold uppercase tracking-wider rounded-md">
                  Table #{tableNumber} Identified
                </span>
              ) : (
                <span className="px-2.5 py-0.5 bg-[#0B3B24] text-[#DCFCE7] text-[10px] font-bold rounded-md flex items-center gap-1.5 border border-[#166534]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Kitchen Open • Live Dispatch Active
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              {restaurant.name} Menu
            </h1>
            <p className="text-xs sm:text-sm text-[#DCFCE7]/90 leading-relaxed max-w-xl">
              {restaurant.description || 'Authentic Ethiopian culinary recipes simmered in traditional clay pots with fresh 100% Teff Injera.'}
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-3 p-3.5 rounded-2xl bg-[#0B3B24]/90 border border-[#166534] text-left">
            <div className="w-10 h-10 rounded-xl bg-[#14532D] flex items-center justify-center text-[#B08D57] flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-serif font-bold text-white">Zero App Required</p>
              <p className="text-[10px] text-[#DCFCE7]/80">Add to cart & place order in 60s</p>
            </div>
          </div>
        </div>

        {/* Storefront Info Badges */}
        <div className="pt-3 border-t border-[#166534]/70 flex flex-wrap items-center gap-5 text-xs text-[#DCFCE7]/90">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Bole Road, Next to Edna Mall, Addis Ababa</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Open Daily: 8:00 AM – 10:30 PM</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CustomerHero;
