import React from 'react';
import { Boxes, AlertTriangle, Truck, CheckCircle2, ArrowRight } from 'lucide-react';

const InventorySection = () => {
  const stockItems = [
    { name: 'Prime Beef (Tibs)', stock: '32 kg', status: 'In Stock', badge: 'bg-[#DCFCE7] text-[#14532D]' },
    { name: 'Teff Flour (Injera)', stock: '85 kg', status: 'In Stock', badge: 'bg-[#DCFCE7] text-[#14532D]' },
    { name: 'Shiro Legume Powder', stock: '24 kg', status: 'In Stock', badge: 'bg-[#DCFCE7] text-[#14532D]' },
    { name: 'Cooking Oil (Sunflower)', stock: '4 Liters', status: 'Low Stock', badge: 'bg-amber-100 text-[#B08D57]' },
    { name: 'Berbere Ground Spice', stock: '1.5 kg', status: 'Low Stock', badge: 'bg-amber-100 text-[#B08D57]' },
  ];

  return (
    <section id="inventory" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
              <Boxes className="w-3.5 h-3.5 text-[#14532D]" />
              <span>Smart Stock Control</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
              Know What You Have.<br />Know What You Need.
            </h2>

            <p className="text-[#5F6B63] text-base leading-relaxed">
              Track raw ingredients, dry goods, supplier purchase orders, and low-stock alerts from one centralized inventory ledger.
            </p>

            <div className="space-y-3.5 text-xs text-[#17201A]">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#14532D] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Automated Dish Recipe Deduction:</span>
                  <span className="text-[#5F6B63] block">Every completed customer order automatically deducts the exact recipe ingredients from your live stock balance.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#14532D] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Automated Low-Stock Thresholds:</span>
                  <span className="text-[#5F6B63] block">Receive early warnings before key ingredients run out during peak dining hours.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#14532D] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Vendor Directory & Purchase Orders:</span>
                  <span className="text-[#5F6B63] block">Create and track Purchase Orders (PO) to butchers, spice suppliers, and beverage distributors.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inventory Ledger UI */}
          <div className="lg:col-span-6">
            <div className="bg-[#FAFAF7] rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Boxes className="w-4 h-4 text-[#14532D]" />
                  <span className="text-xs font-bold text-[#14532D] uppercase tracking-wider">Live Inventory Ledger</span>
                </div>
                <span className="text-[10px] text-[#B08D57] font-bold">2 Alerts Active</span>
              </div>

              {/* Stock Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="divide-y divide-slate-100 text-xs">
                  {stockItems.map((stk, i) => (
                    <div key={i} className="p-3.5 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-[#17201A]">{stk.name}</p>
                        <span className="text-[11px] text-[#5F6B63]">Current Balance: {stk.stock}</span>
                      </div>
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${stk.badge}`}>
                        {stk.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 bg-white rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#14532D]" />
                  <span className="font-bold text-[#17201A]">Open Supplier POs:</span>
                  <span className="text-[#5F6B63]">2 in transit</span>
                </div>
                <span className="text-[#14532D] font-bold">Track Inward &rarr;</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default InventorySection;
