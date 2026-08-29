import React from 'react';
import { Link } from 'react-router-dom';
import {
  Utensils,
  ShoppingBag,
  PackageCheck,
  Bike,
  PartyPopper,
  CookingPot,
  CalendarCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const SERVICES = [
  {
    icon: Utensils,
    title: 'Dine In',
    description:
      'Immerse yourself in traditional mesob dining with full table service, warm clay pots, and customary hand-washing rituals.',
  },
  {
    icon: ShoppingBag,
    title: 'Take Away & Pickup',
    description:
      'Order ahead online for lightning-fast, neatly packed takeout retaining steaming freshness and authentic flavors.',
  },
  {
    icon: Bike,
    title: 'Home & Office Delivery',
    description:
      'Hot Ethiopian stews, freshly baked teff injera, and accompaniments delivered promptly to your doorstep.',
  },
  {
    icon: CookingPot,
    title: 'Event Catering',
    description:
      'Bespoke traditional catering spreads for weddings, holidays, corporate banquets, and family gatherings.',
  },
  {
    icon: PartyPopper,
    title: 'Private Dining & Events',
    description:
      'Exclusive hall reservations and tailored menus for special milestones, celebrations, and group banquets.',
  },
  {
    icon: CalendarCheck,
    title: 'Table Reservations',
    description:
      'Effortlessly reserve your preferred table ahead of time to enjoy a seamless, unhurried dining experience.',
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 bg-white text-[#17201A] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Hospitality Offerings</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3B24] tracking-tight">
            Our Restaurant <br />
            <span className="text-[#14532D]">Services</span>
          </h2>

          <p className="text-sm sm:text-base text-[#5F6B63] leading-relaxed">
            From intimate table dinners to grand celebrations and home delivery, we are devoted to serving you with excellence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="bg-[#FAFAF7] rounded-2xl border border-slate-200 p-7 hover:border-[#14532D] hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white transition-colors duration-200 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#0B3B24] group-hover:text-[#14532D] transition">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5F6B63] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80">
                  <Link
                    to={ROUTES.SERVICES}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14532D] hover:text-[#0B3B24] transition group/btn"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#DCFCE7] border border-[#166534]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-sm font-serif font-bold text-[#0B3B24]">Planning a gathering or need custom catering?</p>
            <p className="text-xs text-[#5F6B63]">Speak directly with our events team for custom banquet menus.</p>
          </div>
          <Link
            to={ROUTES.CONTACT}
            className="px-6 py-3 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-sm transition duration-150 flex-shrink-0"
          >
            Contact Events Team
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
