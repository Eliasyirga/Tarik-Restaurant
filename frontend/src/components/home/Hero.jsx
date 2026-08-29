import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ShieldCheck, CheckCircle2, TrendingUp,
  Receipt, LayoutGrid, Boxes, Flame, DollarSign, Sparkles,
  Smartphone, ShoppingBag, ArrowLeftRight
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 bg-[#FAFAF7] text-[#17201A] overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Top Centered Pitch Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DCFCE7] border border-[#166534]/20 text-[#14532D] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Connected Restaurant ERP & Guest Ordering Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#14532D] font-serif leading-[1.12]">
            Run Your Restaurant.{' '}
            <span className="text-[#0B3B24] block sm:inline">
              Serve Your Customers.
            </span>{' '}
            <span className="text-[#B08D57] block font-sans text-3xl sm:text-4xl font-extrabold mt-1">
              All in One Platform.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#5F6B63] max-w-2xl mx-auto leading-relaxed">
            A complete restaurant enterprise management and customer ordering platform designed to connect your dining floor, kitchen, and inventory directly with your customers.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to={ROUTES.REGISTER}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#0B3B24] text-white font-bold rounded-xl shadow-sm transition duration-150 flex items-center justify-center gap-2.5 text-sm"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-7 py-3.5 bg-white border border-slate-300 hover:border-[#14532D] text-[#14532D] hover:bg-[#DCFCE7] font-bold rounded-xl transition duration-150 flex items-center justify-center gap-2 text-sm shadow-sm"
            >
              <span>See How It Works</span>
            </a>
          </div>

          {/* Value Highlights */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-[#5F6B63]">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#14532D]" />
              <span>Full Restaurant ERP Hub</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#14532D]" />
              <span>Zero-Install Guest Ordering</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#14532D]" />
              <span>Live Kitchen KDS Sync</span>
            </div>
          </div>

        </div>

        {/* Hero Visual: ERP Dashboard ↔ Customer Mobile Ordering Dual Mockup */}
        <div className="mt-14 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left: Restaurant ERP Management Hub (8 Columns) */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#14532D]"></span>
                  <span className="text-xs font-bold text-[#14532D] font-serif uppercase tracking-wider">Restaurant ERP Operations</span>
                </div>
                <span className="px-2.5 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold rounded-md">
                  Live Dispatch Active
                </span>
              </div>

              {/* 3 Metric Tiles */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-[#FAFAF7] border border-slate-200">
                  <span className="text-[10px] font-bold uppercase text-[#5F6B63]">Today's Sales</span>
                  <p className="text-lg font-extrabold text-[#14532D] mt-0.5">48,250 ETB</p>
                  <span className="text-[9px] text-[#14532D] font-bold">+14.2% today</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFAF7] border border-slate-200">
                  <span className="text-[10px] font-bold uppercase text-[#5F6B63]">Active Orders</span>
                  <p className="text-lg font-extrabold text-[#14532D] mt-0.5">34 Tickets</p>
                  <span className="text-[9px] text-[#5F6B63]">12 in Kitchen</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFAF7] border border-slate-200">
                  <span className="text-[10px] font-bold uppercase text-[#5F6B63]">Occupied Tables</span>
                  <p className="text-lg font-extrabold text-[#14532D] mt-0.5">18 / 24</p>
                  <span className="text-[9px] text-[#B08D57] font-bold">75% Capacity</span>
                </div>
              </div>

              {/* Live Kitchen Feed Strip */}
              <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#14532D] flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" /> Kitchen Display (KDS) Live Queue
                  </span>
                  <span className="text-[10px] text-[#5F6B63]">2 tickets cooking</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#17201A]">Table #12 • Guest Order #1048</span>
                    <p className="text-[11px] text-[#5F6B63]">2x Tegabino Shiro, 1x Beef Tibs</p>
                  </div>
                  <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold rounded">
                    Cooking (3m)
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Customer Mobile Ordering View (4 Columns) */}
            <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 shadow-md p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#14532D]" />
                  <span className="text-xs font-bold text-[#14532D] font-serif">Customer Mobile Experience</span>
                </div>
                <span className="text-[10px] text-[#B08D57] font-bold">Table #12</span>
              </div>

              {/* Mini Dish Card Preview */}
              <div className="p-3 bg-[#FAFAF7] rounded-2xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#17201A]">Special Tegabino Shiro</span>
                  <span className="font-extrabold text-[#14532D]">180 ETB</span>
                </div>
                <p className="text-[10px] text-[#5F6B63]">Simmered in earthen pot with Teff Injera</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[9px] font-bold rounded">
                    In Cart (2x)
                  </span>
                  <span className="text-[10px] font-bold text-[#14532D]">360 ETB</span>
                </div>
              </div>

              {/* Guest Checkout Button */}
              <div className="p-3 bg-[#14532D] text-white rounded-2xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-[#DCFCE7]" />
                  <div>
                    <p className="font-bold text-white text-[11px]">Guest Order Ready</p>
                    <p className="text-[9px] text-[#DCFCE7]">No registration required</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-white text-[#14532D] text-[10px] font-bold rounded-lg">
                  Place Order
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
