import React from 'react';
import { UtensilsCrossed, Plus, Eye, CheckCircle2, Sliders, Image, Sparkles } from 'lucide-react';

const MenuManagementSection = () => {
  return (
    <section className="py-20 bg-[#FAFAF7] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
              <UtensilsCrossed className="w-3.5 h-3.5 text-[#14532D]" />
              <span>Smart Menu Architecture</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
              Manage Your Menu With Total Ease
            </h2>

            <p className="text-[#5F6B63] text-base leading-relaxed">
              Create and reorganize categories, update dish prices in ETB, toggle out-of-stock items in seconds, and showcase high-resolution photos with dietary badges.
            </p>

            <div className="space-y-3.5 text-xs text-[#17201A]">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#14532D] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Instant Real-Time Availability Sync:</span>
                  <span className="text-[#5F6B63] block">Toggling an item out of stock in the ERP immediately hides or marks it unavailable on customer digital QR menus.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#14532D] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Rich Dietary & Allergy Flags:</span>
                  <span className="text-[#5F6B63] block">Tag items with Ethiopian culinary badges: Fasting, 100% Vegan, Spicy, Gluten-Free, and Chef Choice.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#14532D] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Flexible Price & Portion Variants:</span>
                  <span className="text-[#5F6B63] block">Configure multiple sizes (Regular, Large Clay Pot) and optional beverage add-ons.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Menu UI Mockup */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-xs font-bold text-[#14532D] uppercase tracking-wider">Dish Catalog Manager</h3>
                <span className="px-3 py-1 bg-[#14532D] text-white text-[11px] font-bold rounded-lg flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Add Dish
                </span>
              </div>

              {/* Sample Dish Rows */}
              <div className="space-y-2.5">
                {[
                  { name: 'Special Tegabino Shiro', cat: 'Shiro Specialties', price: '180 ETB', inStock: true, tag: 'Chef Choice' },
                  { name: 'Prime Beef Tibs', cat: 'Meat Classics', price: '320 ETB', inStock: true, tag: 'House Special' },
                  { name: 'Bozena Shiro', cat: 'Shiro Specialties', price: '240 ETB', inStock: false, tag: 'Popular' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#FAFAF7] border border-slate-200 flex items-center justify-between text-xs">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#17201A]">{item.name}</span>
                        <span className="px-1.5 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[9px] font-bold rounded">{item.tag}</span>
                      </div>
                      <span className="text-[11px] text-[#5F6B63]">{item.cat}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-extrabold text-[#14532D]">{item.price}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${item.inStock ? 'bg-[#DCFCE7] text-[#14532D]' : 'bg-red-50 text-red-600'}`}>
                        {item.inStock ? 'Available' : 'Sold Out'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-[#DCFCE7] border border-[#166534]/20 text-xs text-[#14532D] font-semibold flex items-center justify-between">
                <span>Changes reflect live across digital menus instantly.</span>
                <Sparkles className="w-4 h-4 text-[#14532D]" />
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default MenuManagementSection;
