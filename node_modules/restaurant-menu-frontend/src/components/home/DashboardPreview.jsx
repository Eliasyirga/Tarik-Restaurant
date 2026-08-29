import React from 'react';
import {
  DollarSign, TrendingUp, Receipt, LayoutGrid, Boxes,
  Flame, CheckCircle2, Clock, ArrowUpRight
} from 'lucide-react';

const DashboardPreview = () => {
  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Centralized Command Center
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
            See Your Restaurant at a Glance
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Get a clear overview of your restaurant&apos;s financial health, active orders, dining table occupancy, and kitchen tickets in real time.
          </p>
        </div>

        {/* Dashboard Shell Frame */}
        <div className="bg-[#FAFAF7] rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          
          {/* Top KPI Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase text-[#5F6B63]">Gross Sales Today</span>
              <p className="text-2xl font-extrabold text-[#14532D] mt-1">54,800 ETB</p>
              <span className="text-[10px] text-[#14532D] font-bold mt-1.5 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +18% vs last Friday
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase text-[#5F6B63]">Completed Orders</span>
              <p className="text-2xl font-extrabold text-[#14532D] mt-1">142 Orders</p>
              <span className="text-[10px] text-[#5F6B63] font-medium mt-1.5 block">Avg. Ticket: 385 ETB</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase text-[#5F6B63]">Floor Occupancy</span>
              <p className="text-2xl font-extrabold text-[#14532D] mt-1">20 / 24 Tables</p>
              <span className="text-[10px] text-[#B08D57] font-bold mt-1.5 block">83% Capacity Busy</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase text-[#5F6B63]">Avg. Kitchen Time</span>
              <p className="text-2xl font-extrabold text-[#14532D] mt-1">11.4 Mins</p>
              <span className="text-[10px] text-[#14532D] font-bold mt-1.5 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Target met (&lt; 15 min)
              </span>
            </div>
          </div>

          {/* Middle Operational Grids */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Live Orders Queue */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-[#14532D]" />
                  <h3 className="text-sm font-bold text-[#14532D] uppercase tracking-wider">Live Order Stream</h3>
                </div>
                <span className="text-xs text-[#5F6B63] font-mono">14 Live Tickets</span>
              </div>

              <div className="space-y-2.5">
                {[
                  { table: 'Table 3 (Terrace)', items: '2x Tegabino Shiro, 1x Tibs', total: '680 ETB', status: 'Cooking', time: '4 min ago', color: 'bg-[#DCFCE7] text-[#14532D]' },
                  { table: 'Table 8 (Main Hall)', items: '1x Bozena Shiro, 2x Tej', total: '490 ETB', status: 'Ready to Serve', time: '1 min ago', color: 'bg-amber-100 text-[#B08D57]' },
                  { table: 'Table 12 (VIP Room)', items: '4x Special Beyaynetu Platters', total: '840 ETB', status: 'In Kitchen', time: '7 min ago', color: 'bg-[#DCFCE7] text-[#14532D]' },
                ].map((ord, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-[#FAFAF7] border border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-[#17201A]">{ord.table}</p>
                      <p className="text-[#5F6B63] text-[11px] mt-0.5">{ord.items}</p>
                    </div>
                    <div className="text-right flex flex-col items-end gap-1">
                      <span className="font-extrabold text-[#14532D]">{ord.total}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${ord.color}`}>{ord.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Table Floor & Inventory Status */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Floor Occupancy Mini Map */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <LayoutGrid className="w-4 h-4 text-[#14532D]" />
                    <h3 className="text-sm font-bold text-[#14532D] uppercase tracking-wider">Floor Status</h3>
                  </div>
                  <span className="text-[10px] text-[#5F6B63]">Main Hall</span>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  {['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'].map((t, idx) => {
                    const isOccupied = [0, 1, 2, 4, 6, 7].includes(idx);
                    return (
                      <div
                        key={t}
                        className={`p-2.5 rounded-xl border font-bold text-[11px] ${
                          isOccupied
                            ? 'bg-[#14532D] text-white border-[#14532D]'
                            : 'bg-[#DCFCE7] text-[#14532D] border-[#166534]/20'
                        }`}
                      >
                        {t}
                        <span className="block text-[8px] font-normal opacity-90">{isOccupied ? 'Busy' : 'Open'}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Low Stock Warning Alert */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#14532D] uppercase tracking-wider flex items-center gap-1.5">
                    <Boxes className="w-4 h-4 text-[#B08D57]" /> Low Stock Alerts
                  </span>
                  <span className="text-[10px] text-[#B08D57] font-bold">2 Reorders Needed</span>
                </div>
                <div className="space-y-1.5 text-xs text-[#5F6B63]">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span>Cooking Oil (Sunflower)</span>
                    <span className="font-bold text-[#B08D57]">4 Liters remaining</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Berbere Ground Spice</span>
                    <span className="font-bold text-[#B08D57]">1.5 kg remaining</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default DashboardPreview;
