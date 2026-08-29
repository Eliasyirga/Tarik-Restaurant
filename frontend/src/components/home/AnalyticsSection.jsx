import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Receipt, PieChart, ArrowUpRight } from 'lucide-react';

const AnalyticsSection = () => {
  return (
    <section id="analytics" className="py-20 bg-[#FAFAF7] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Data-Driven Growth
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
            Understand Your Restaurant&apos;s Performance
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Make informed culinary and business decisions backed by real-time sales reports and profit margins.
          </p>
        </div>

        {/* Analytics Grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Revenue Trends */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-[#5F6B63] uppercase">Weekly Revenue Trend</span>
                <p className="text-2xl font-extrabold text-[#14532D] mt-1">324,500 ETB</p>
              </div>
              <span className="px-3 py-1 bg-[#DCFCE7] text-[#14532D] text-xs font-bold rounded-lg flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +16.8%
              </span>
            </div>

            {/* Solid Bar Visual Placeholder */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-semibold text-[#5F6B63]">Daily Sales Volume (Monday – Sunday)</span>
              <div className="grid grid-cols-7 gap-2 items-end h-40 pt-6">
                {[
                  { day: 'Mon', height: '40%', val: '32k' },
                  { day: 'Tue', height: '55%', val: '44k' },
                  { day: 'Wed', height: '50%', val: '40k' },
                  { day: 'Thu', height: '65%', val: '52k' },
                  { day: 'Fri', height: '90%', val: '72k' },
                  { day: 'Sat', height: '100%', val: '80k' },
                  { day: 'Sun', height: '80%', val: '64k' },
                ].map((bar, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <div
                      className="w-full bg-[#14532D] hover:bg-[#0B3B24] rounded-t-lg transition"
                      style={{ height: bar.height }}
                      title={`${bar.day}: ${bar.val} ETB`}
                    ></div>
                    <span className="text-[10px] font-bold text-[#5F6B63]">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Metric Tiles */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-[#5F6B63] uppercase">Average Order Value (AOV)</span>
              <p className="text-2xl font-extrabold text-[#14532D]">385 ETB</p>
              <p className="text-xs text-[#5F6B63]">Dine-in guests spend +24% more when using tabletop digital QR menus.</p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-[#5F6B63] uppercase">Peak Dining Hours</span>
              <p className="text-2xl font-extrabold text-[#14532D]">12:30 PM & 07:30 PM</p>
              <p className="text-xs text-[#5F6B63]">Lunch and dinner rush account for 68% of daily revenue volume.</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#14532D] text-white border border-[#166534] shadow-sm space-y-2">
              <span className="text-[10px] font-bold text-[#DCFCE7] uppercase tracking-wider">Accounting Ready</span>
              <p className="text-lg font-bold font-serif">Export Audit & Tax Files</p>
              <p className="text-xs text-[#DCFCE7]">One-click export of monthly VAT reports, expenses, and gross income statements in PDF and CSV.</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AnalyticsSection;
