import React from 'react';
import {
  Building2, UtensilsCrossed, LayoutGrid, Receipt, Flame, CreditCard,
  Boxes, Truck, Users, Heart, Calendar, BarChart3, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

const FeaturesSection = () => {
  const erpModules = [
    {
      icon: Building2,
      title: 'Restaurant Management',
      desc: 'Manage store profiles, multi-branch operations, currency defaults (ETB), VAT/TOT tax rates, and settings.',
    },
    {
      icon: UtensilsCrossed,
      title: 'Menu Management',
      desc: 'Organize category hierarchies, food items, prices, dietary tags (Fasting, Vegan, Spicy), and live stock availability.',
    },
    {
      icon: LayoutGrid,
      title: 'Table & Floor Management',
      desc: 'Configure dining zones (Main Hall, Terrace, VIP), table capacities, and live table occupancy statuses.',
    },
    {
      icon: Receipt,
      title: 'Order Dispatch & Tracking',
      desc: 'Track dine-in, takeaway, and digital customer orders through a real-time lifecycle state machine.',
    },
    {
      icon: Flame,
      title: 'Kitchen Display System (KDS)',
      desc: 'Real-time order tickets for kitchen cooks, station routing, countdown timers, and one-tap bump bars.',
    },
    {
      icon: CreditCard,
      title: 'Point of Sale (POS) Billing',
      desc: 'Touch-friendly cashier terminal for quick orders, split payments (Cash, Telebirr, CBE Birr, Card), and fiscal receipts.',
    },
    {
      icon: Boxes,
      title: 'Inventory & Stock Control',
      desc: 'Track raw ingredients (Teff, Shiro powder, meats, oils), recipe dish costing, and automatic low-stock threshold alerts.',
    },
    {
      icon: Truck,
      title: 'Purchasing & Vendors',
      desc: 'Manage supplier directories, create Purchase Orders (PO), verify received goods, and update live stock balances.',
    },
    {
      icon: Users,
      title: 'Employee Roles & RBAC',
      desc: 'Onboard staff and assign granular permissions for Managers, Waiters, Cashiers, and Kitchen Staff.',
    },
    {
      icon: Heart,
      title: 'Customer CRM & History',
      desc: 'Maintain customer profiles, dining visit history, dietary preferences, and automated loyalty reward points.',
    },
    {
      icon: Calendar,
      title: 'Table Reservations',
      desc: 'Manage table bookings, guest party sizes, arrival schedules, and automated SMS/Email confirmations.',
    },
    {
      icon: BarChart3,
      title: 'Reports & Revenue Analytics',
      desc: 'Track hourly sales volume, top-selling dishes, food cost margins, operating expenses, and export audit files.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-[#FAFAF7] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Comprehensive ERP Suite
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#14532D] tracking-tight">
            Everything You Need to Run Your Restaurant
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-3">
            Manage your restaurant&apos;s daily operations with powerful tools built into one unified SaaS platform.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {erpModules.map((module, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-white border border-slate-200 hover:border-[#14532D] shadow-sm hover:shadow-md transition duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white flex items-center justify-center mb-5 transition duration-200 shadow-sm">
                  <module.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition">
                  {module.title}
                </h3>
                <p className="text-xs text-[#5F6B63] mt-2.5 leading-relaxed">
                  {module.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1 text-xs font-bold text-[#14532D] opacity-0 group-hover:opacity-100 transition">
                <span>View module</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
