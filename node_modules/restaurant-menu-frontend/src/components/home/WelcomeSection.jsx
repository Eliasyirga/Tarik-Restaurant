import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import welcomeImg from '../../assets/images/welcome_food.jpg';

const WelcomeSection = () => {
  return (
    <section className="py-24 bg-[#FAFAF7] text-[#17201A] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Accent Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white">
              <img
                src={welcomeImg}
                alt="Traditional Ethiopian Shiro cooked in a clay pot"
                className="w-full h-[440px] object-cover object-center transform hover:scale-105 transition duration-500 ease-out"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#0B3B24]/90 backdrop-blur-sm p-4 rounded-2xl border border-[#166534] text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-serif font-bold text-[#DCFCE7]">Tegabino Shiro</p>
                    <p className="text-[11px] text-[#DCFCE7]/80">Simmered slowly in hand-crafted earthen cookware</p>
                  </div>
                  <span className="px-3 py-1 bg-[#14532D] text-[#B08D57] text-xs font-bold rounded-lg border border-[#B08D57]/40">
                    Signature Dish
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative Heritage Badge */}
            <div className="hidden sm:flex absolute -top-5 -left-5 bg-[#14532D] text-white p-4 rounded-2xl shadow-lg border border-[#166534] flex-col items-center justify-center w-28 h-28 text-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#B08D57]">Heritage</span>
              <span className="text-2xl font-serif font-extrabold text-white my-0.5">100%</span>
              <span className="text-[9px] text-[#DCFCE7] uppercase tracking-wider font-semibold">Authentic</span>
            </div>
          </div>

          {/* Right Column: Editorial Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
              <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Welcome to Tarik Shiro</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3B24] tracking-tight leading-tight">
              A Taste Worth <br className="hidden sm:inline" />
              <span className="text-[#14532D]">Remembering</span>
            </h2>

            <p className="text-base text-[#5F6B63] leading-relaxed">
              At Tarik Shiro, we preserve the timeless culinary artistry of Ethiopia. Every dish begins with stone-ground legumes, organic sun-dried berbere, and fragrant clarified butter cooked to perfection in traditional clay cookware.
            </p>

            <p className="text-sm text-[#5F6B63] leading-relaxed">
              Whether you are sharing a communal feast with loved ones or savoring a steaming pot of Tegabino Shiro with fresh 100% Teff Injera, we invite you to experience the warmth, generosity, and spirit of Ethiopian hospitality.
            </p>

            {/* Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200">
                <div className="w-6 h-6 rounded-full bg-[#DCFCE7] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#14532D]" />
                </div>
                <span className="text-xs font-bold text-[#17201A]">Stone-Ground Shiro Powder</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200">
                <div className="w-6 h-6 rounded-full bg-[#DCFCE7] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#14532D]" />
                </div>
                <span className="text-xs font-bold text-[#17201A]">Pure Teff Injera Daily</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200">
                <div className="w-6 h-6 rounded-full bg-[#DCFCE7] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#14532D]" />
                </div>
                <span className="text-xs font-bold text-[#17201A]">Clay Pot Traditional Cooking</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200">
                <div className="w-6 h-6 rounded-full bg-[#DCFCE7] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#14532D]" />
                </div>
                <span className="text-xs font-bold text-[#17201A]">Authentic Spices & Berbere</span>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link
                to={ROUTES.ABOUT}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-sm transition duration-150"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to={ROUTES.CUSTOMER.MENU}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-300 hover:border-[#14532D] text-[#14532D] text-xs font-bold rounded-xl transition duration-150"
              >
                <span>View Menu</span>
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
