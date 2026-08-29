import React from 'react';
import {
  LayoutDashboard, Smartphone, Flame, ArrowDown,
  ArrowRight, UtensilsCrossed, Receipt, LayoutGrid, CheckCircle2
} from 'lucide-react';

const ConnectedEcosystemSection = () => {
  return (
    <section className="py-20 bg-[#FAFAF7] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Seamless Bi-Directional Flow
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
            One Connected Restaurant Ecosystem
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            See how customer orders, dining table statuses, and kitchen preparation workflows stay in continuous sync.
          </p>
        </div>

        {/* Visual Workflow Map */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm space-y-8">
          
          {/* Level 1: Restaurant ERP Hub */}
          <div className="p-6 rounded-2xl bg-[#14532D] text-white border border-[#166534] text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-[#DCFCE7]" />
              <h3 className="text-lg font-bold font-serif">Restaurant ERP Management Core</h3>
            </div>
            <p className="text-xs text-[#DCFCE7]">
              Menu Catalog • Table Floor Layouts • Live Order Queue • Inventory & Stock Balances
            </p>
          </div>

          <div className="flex justify-center text-[#14532D]">
            <ArrowDown className="w-6 h-6 animate-bounce" />
          </div>

          {/* Level 2: Customer Ordering App */}
          <div className="p-6 rounded-2xl bg-[#FAFAF7] border-2 border-[#14532D]/30 text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Smartphone className="w-5 h-5 text-[#14532D]" />
              <h3 className="text-base font-bold text-[#14532D] font-serif">Customer Mobile Ordering Platform</h3>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs max-w-lg mx-auto">
              <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold text-[#17201A]">
                1. Browse Menu
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold text-[#17201A]">
                2. Add to Cart
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold text-[#17201A]">
                3. Guest Order
              </div>
            </div>
          </div>

          <div className="flex justify-center text-[#14532D]">
            <ArrowDown className="w-6 h-6 animate-bounce" />
          </div>

          {/* Level 3: Kitchen Display KDS & Service */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#FAFAF7] border border-slate-200 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center flex-shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#14532D] uppercase">Kitchen Display System (KDS)</h4>
                <p className="text-[11px] text-[#5F6B63]">Instant preparation ticket dispatch & cook timers</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAFAF7] border border-slate-200 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#14532D] uppercase">Table Service & Delivery</h4>
                <p className="text-[11px] text-[#5F6B63]">Orders served promptly to table with live tracking</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ConnectedEcosystemSection;
