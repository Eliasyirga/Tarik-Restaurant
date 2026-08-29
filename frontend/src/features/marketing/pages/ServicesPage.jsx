import React from 'react';
import { Link } from 'react-router-dom';
import {
  Utensils,
  ShoppingBag,
  Bike,
  CookingPot,
  PartyPopper,
  CalendarCheck,
  CheckCircle2,
  Sparkles,
  Phone,
} from 'lucide-react';
import { ROUTES } from '../../../constants/routes';

const SERVICES_DETAILED = [
  {
    icon: Utensils,
    title: 'Dine-In Table Service',
    description: 'Experience genuine Ethiopian hospitality with full table service, warm hand-washing rituals, and sizzling earthenware stew pots brought straight to your mesob table.',
    features: ['Traditional mesob and modern dining areas', 'Full table service by attentive staff', 'Customizable spice and butter levels', 'Freshly baked 100% teff injera refills'],
  },
  {
    icon: ShoppingBag,
    title: 'Takeaway & Pickup',
    description: 'Enjoy delicious restaurant-grade meals in the comfort of your home or office. Order online in seconds and pick up piping hot packages right on schedule.',
    features: ['Zero registration guest checkout', 'Packaging that preserves temperature and aroma', 'Designated fast pickup counter', 'Real-time order progress tracking'],
  },
  {
    icon: Bike,
    title: 'Citywide Delivery',
    description: 'Fresh Ethiopian culinary feasts delivered directly to your doorstep across Addis Ababa with sealed packaging and careful handling.',
    features: ['Prompt dispatch right after cooking', 'Sealed spill-proof clay-style containers', 'Live status updates to your mobile device', 'Special packaging for teff injera freshness'],
  },
  {
    icon: CookingPot,
    title: 'Bespoke Catering & Feasts',
    description: 'We cater weddings, corporate conferences, holiday banquets, and family gatherings with authentic communal platters and professional service staff.',
    features: ['Full traditional buffet setups with mesob decor', 'Live coffee ceremony stations available on-site', 'Vegan/fasting and meat specialty combinations', 'Customized menus tailored to guest count'],
  },
  {
    icon: PartyPopper,
    title: 'Private Event Hall Bookings',
    description: 'Host your special milestones in our dedicated private dining spaces. Enjoy personalized service, custom banquets, and authentic cultural ambiance.',
    features: ['Private hall seating up to 60 guests', 'Dedicated service staff and customized audio setup', 'Curated multi-course tasting menus', 'Special decor and floral arrangements on request'],
  },
  {
    icon: CalendarCheck,
    title: 'Advance Table Reservations',
    description: 'Reserve your dining table ahead of time to guarantee seamless seating without wait times during busy lunch or dinner hours.',
    features: ['Instant confirmation via text/email', 'Tables suited for couples, families, or large parties', 'Special seating requests accommodated', 'No upfront deposit required for standard tables'],
  },
];

const ServicesPage = () => {
  return (
    <div className="pt-28 pb-20 bg-[#FAFAF7]">
      
      {/* Header */}
      <div className="bg-[#0B3B24] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#166534]">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14532D] text-[#DCFCE7] text-xs font-bold border border-[#166534]">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Hospitality & Events</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            Our Complete Restaurant Services
          </h1>
          <p className="text-sm sm:text-base text-[#DCFCE7]/80 max-w-xl mx-auto">
            From daily dining and swift takeout to grand wedding caterings and corporate luncheons.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-12">
        
        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DETAILED.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-[#14532D] hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#0B3B24]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#5F6B63] leading-relaxed">{item.description}</p>

                  {/* Feature Checklist */}
                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {item.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#17201A]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#14532D] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <Link
                    to={ROUTES.CONTACT}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14532D] hover:text-[#0B3B24] transition"
                  >
                    <span>Inquire About This Service &rarr;</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Catering Banner */}
        <div className="bg-[#14532D] rounded-3xl border border-[#166534] p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B08D57]">Custom Banquet Planning</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">Need Catering for Over 50 Guests?</h3>
            <p className="text-xs sm:text-sm text-[#DCFCE7]/85 max-w-lg">
              Our catering director will design a customized multi-course tasting menu, arrange traditional mesob seating, and coordinate on-site staff.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="tel:+251911000000"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#B08D57] hover:bg-[#967442] text-white text-xs font-bold rounded-xl shadow-md transition"
            >
              <Phone className="w-4 h-4" />
              <span>Call Catering Director</span>
            </a>
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center justify-center px-6 py-3.5 bg-[#0B3B24] border border-[#166534] text-white text-xs font-bold rounded-xl transition"
            >
              Send Request Online
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};

export default ServicesPage;
