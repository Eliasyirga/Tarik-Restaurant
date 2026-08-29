import React from 'react';
import { LayoutGrid, Flame, BarChart3, ArrowRight, Check } from 'lucide-react';

const OperationsSection = () => {
  const departments = [
    {
      title: 'Front of House',
      badge: 'Floor & Service',
      icon: LayoutGrid,
      items: [
        'Dining Tables & Floor Zones',
        'Live Customer Table Orders',
        'Customer Preferences & CRM',
        'POS Counter Checkout & Bills',
      ],
    },
    {
      title: 'Kitchen & Back of House',
      badge: 'Preparation & Cooking',
      icon: Flame,
      items: [
        'Live Kitchen Display (KDS)',
        'Station Routing (Shiro, Grill, Drinks)',
        'Cooking Countdown Timers',
        'One-Tap Waiter Bump Alerts',
      ],
    },
    {
      title: 'Management & Finance',
      badge: 'Oversight & Growth',
      icon: BarChart3,
      items: [
        'Live Revenue & Sales Reports',
        'Ingredient Inventory Ledger',
        'Operating Expense Logging',
        'Staff Roles & Permissions',
      ],
    },
  ];

  return (
    <section id="operations" className="py-20 bg-[#FAFAF7] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Interconnected Operations
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
            Connect Your Entire Restaurant
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Eliminate communication breakdowns between waitstaff, chefs, and restaurant managers.
          </p>
        </div>

        {/* 3 Columns Department Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {departments.map((dept, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-[#14532D] transition group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white flex items-center justify-center transition shadow-sm">
                    <dept.icon className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 bg-[#FAFAF7] text-[#14532D] border border-slate-200 text-[10px] font-bold rounded-lg uppercase tracking-wider">
                    {dept.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#14532D] font-serif mb-4">
                  {dept.title}
                </h3>

                <ul className="space-y-2.5 text-xs text-[#17201A]">
                  {dept.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#DCFCE7] text-[#14532D] flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OperationsSection;
