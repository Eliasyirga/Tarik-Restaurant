import React from 'react';
import {
  CheckCircle2, Clock, ShieldCheck, TrendingUp,
  LayoutGrid, DollarSign, Smartphone, Zap
} from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    { title: 'One Centralized Platform', desc: 'No more switching between separate POS, spreadsheets, and paper menus.', icon: CheckCircle2 },
    { title: 'Less Manual Work', desc: 'Automate dish stock deduction, table billing, and kitchen ticket dispatching.', icon: Zap },
    { title: 'Faster Table Turnaround', desc: 'Accelerate order intake and kitchen prep times during peak rush hours.', icon: Clock },
    { title: 'Better Inventory Control', desc: 'Eliminate ingredient wastage, theft, and unexpected stock outages.', icon: LayoutGrid },
    { title: 'Clear Financial Visibility', desc: 'Know your exact gross revenue, VAT liabilities, and daily net profit.', icon: DollarSign },
    { title: 'Modern Customer Dining', desc: 'Delight diners with high-resolution digital menus right on their phones.', icon: Smartphone },
    { title: 'Role-Based Staff Security', desc: 'Protect sensitive sales data with granular role-based permissions.', icon: ShieldCheck },
    { title: 'Built to Scale With You', desc: 'Seamlessly add more dining tables, staff accounts, and new branches.', icon: TrendingUp },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Why Restaurants Choose Tarik Shiro
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
            Built to Make Restaurant Management Easier
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Designed specifically for modern restaurants that value efficiency, precision, and hospitality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#FAFAF7] border border-slate-200 hover:border-[#14532D] transition group">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white flex items-center justify-center mb-4 transition shadow-sm">
                <b.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition">
                {b.title}
              </h3>
              <p className="text-xs text-[#5F6B63] mt-1.5 leading-relaxed">
                {b.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BenefitsSection;
