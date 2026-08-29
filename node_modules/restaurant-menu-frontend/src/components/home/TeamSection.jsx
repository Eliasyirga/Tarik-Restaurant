import React from 'react';
import { ShieldCheck, UserCheck, CreditCard, User, Flame, Boxes } from 'lucide-react';

const TeamSection = () => {
  const roles = [
    {
      role: 'Restaurant Owner',
      icon: ShieldCheck,
      desc: 'Full administrative access to revenue analytics, multi-branch settings, and tax configurations.',
      badge: 'Admin Access',
    },
    {
      role: 'Floor Manager',
      icon: UserCheck,
      desc: 'Oversees dining floor tables, live order workflows, staff shift schedules, and customer reservations.',
      badge: 'Floor Lead',
    },
    {
      role: 'Cashier',
      icon: CreditCard,
      desc: 'Point of Sale (POS) counter operations, split payments settlement, and fiscal receipt printing.',
      badge: 'Billing',
    },
    {
      role: 'Waitstaff',
      icon: User,
      desc: 'Takes customer table orders, manages table statuses, and receives instant kitchen dish-ready alerts.',
      badge: 'Service',
    },
    {
      role: 'Kitchen Cook / Chef',
      icon: Flame,
      desc: 'Dedicated Kitchen Display System (KDS) for cooking queues, prep timers, and one-tap bump bars.',
      badge: 'Back of House',
    },
    {
      role: 'Inventory Specialist',
      icon: Boxes,
      desc: 'Tracks raw ingredient stock balances, logs inward supplier shipments, and manages purchase orders.',
      badge: 'Supply Chain',
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Role-Based Access Control
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
            Built for Your Entire Restaurant Team
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Give each team member the dedicated tools and permissions they need to perform their daily duties with total clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((r, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-[#FAFAF7] border border-slate-200 hover:border-[#14532D] transition duration-200 group"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white flex items-center justify-center transition shadow-sm">
                  <r.icon className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 bg-white text-[#14532D] border border-slate-200 text-[10px] font-bold rounded-lg uppercase tracking-wider">
                  {r.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition">
                {r.role}
              </h3>
              <p className="text-xs text-[#5F6B63] mt-2 leading-relaxed">
                {r.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TeamSection;
