import React from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  Search,
  UtensilsCrossed,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Explore Menu',
    description: 'Browse our complete catalog of traditional stews, platters, and side dishes with transparent prices.',
  },
  {
    step: '02',
    icon: UtensilsCrossed,
    title: 'Choose Your Food',
    description: 'Select your preferred spice levels, portion sizes, and optional side accompaniments.',
  },
  {
    step: '03',
    icon: ShoppingBag,
    title: 'Add to Cart',
    description: 'Review your order in an instant digital cart with zero account creation required.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Place Your Order',
    description: 'Choose Dine-In Table, Takeaway, or Delivery with real-time live preparation tracking.',
  },
];

const OnlineOrderingSection = () => {
  return (
    <section className="py-24 bg-[#FAFAF7] text-[#17201A] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Effortless Guest Ordering</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3B24] tracking-tight">
            Your Favorite Food, <br />
            <span className="text-[#14532D]">Just a Few Taps Away</span>
          </h2>

          <p className="text-sm sm:text-base text-[#5F6B63] leading-relaxed">
            Browse our menu, choose your favorite dishes, and place your order quickly and easily directly from your mobile phone or browser.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between relative"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-serif font-bold text-[#B08D57] tracking-widest">
                    STEP {item.step}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-serif font-bold text-[#0B3B24]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5F6B63] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="w-6 h-0.5 bg-[#14532D]/30" />
              </div>
            );
          })}
        </div>

        {/* Feature Highlight Pill & Main CTA */}
        <div className="mt-14 max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-6 shadow-sm">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#14532D] bg-[#DCFCE7] px-3 py-1 rounded-full inline-block">
              Zero Registration Friction
            </span>
            <h3 className="text-xl font-serif font-bold text-[#0B3B24]">
              No app download or account creation needed
            </h3>
            <p className="text-xs text-[#5F6B63] max-w-md mx-auto">
              Place your order as a guest in under 60 seconds. Receive live updates as our chefs prepare your food.
            </p>
          </div>

          <div>
            <Link
              to={ROUTES.CUSTOMER.MENU}
              id="online-ordering-cta-btn"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#14532D] hover:bg-[#0B3B24] text-white text-sm font-bold rounded-xl shadow-md transition duration-150"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Start Your Order Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default OnlineOrderingSection;
