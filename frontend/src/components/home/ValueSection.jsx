import React from 'react';
import { LayoutDashboard, Zap, BarChart3, Smartphone } from 'lucide-react';

const ValueSection = () => {
  const values = [
    {
      icon: LayoutDashboard,
      title: 'Centralized Management',
      description: 'Manage your menu, staff, dining floor, stock inventory, and daily sales from one unified dashboard.',
    },
    {
      icon: Zap,
      title: 'Real-Time Operations',
      description: 'Synchronize tabletop orders, kitchen preparation tickets, and cashier POS payments with zero latency.',
    },
    {
      icon: BarChart3,
      title: 'Better Business Decisions',
      description: 'Analyze daily sales trends, peak dining hours, food cost margins, and top-selling dishes with clarity.',
    },
    {
      icon: Smartphone,
      title: 'Simple Customer Experience',
      description: 'Offer guests instant tabletop QR menu browsing with zero application download required.',
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Connected Restaurant Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
            Everything Your Restaurant Needs in One Platform
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Eliminate fragmented tools. Tarik Shiro ERP connects your front of house, kitchen, inventory, and management into one seamless system.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="p-7 rounded-2xl bg-[#FAFAF7] border border-slate-200 hover:border-[#14532D] transition duration-200 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white flex items-center justify-center mb-5 transition duration-200 shadow-sm">
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition">
                {v.title}
              </h3>
              <p className="text-xs text-[#5F6B63] mt-2 leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ValueSection;
