import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, CalendarDays, Sparkles } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import heroImg from '../../assets/images/hero_restaurant.jpg';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
      aria-label="Restaurant hero"
    >
      {/* Full-bleed Background Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Tarik Shiro restaurant — authentic Ethiopian dining experience"
          className="w-full h-full object-cover object-center scale-105 transform motion-safe:animate-subtle-zoom"
          loading="eager"
          fetchpriority="high"
        />
        {/* Solid Deep Green Overlay for Text Contrast & Rich Brand Aesthetic */}
        <div className="absolute inset-0 bg-[#0B3B24]/75" />
      </div>

      {/* Hero Content Container aligned with site grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center text-white">
        
        <div className="max-w-4xl mx-auto space-y-6">

          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#B08D57]/70 rounded-full bg-[#0B3B24]/60 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#DCFCE7]">
              Authentic Ethiopian Kitchen
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif font-bold leading-[1.08] tracking-tight">
            <span className="block text-4xl sm:text-6xl lg:text-7xl text-white">
              Authentic Flavors.
            </span>
            <span className="block text-4xl sm:text-6xl lg:text-7xl text-[#DCFCE7] mt-1.5">
              Unforgettable Moments.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#DCFCE7]/90 max-w-2xl mx-auto leading-relaxed font-light">
            Experience exceptional food, warm hospitality, and flavors crafted with passion —
            rooted in centuries of Ethiopian culinary heritage.
          </p>

          {/* Traditional Gold Divider */}
          <div className="pt-2 flex items-center justify-center gap-4">
            <div className="w-16 h-px bg-[#B08D57]/60" />
            <div className="w-2 h-2 rounded-full border border-[#B08D57] bg-[#B08D57]/40" />
            <div className="w-16 h-px bg-[#B08D57]/60" />
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={ROUTES.CUSTOMER.MENU}
              id="hero-order-online-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#0A2E1C] text-white text-[14px] font-bold rounded-xl shadow-xl border border-[#DCFCE7]/30 transition-all duration-150"
            >
              <ShoppingBag className="w-4 h-4 text-[#DCFCE7]" />
              <span>Order Online</span>
            </Link>

            <Link
              to={ROUTES.CUSTOMER.MENU}
              id="hero-explore-menu-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/40 text-white text-[14px] font-semibold rounded-xl backdrop-blur-sm transition-all duration-150"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to={ROUTES.RESERVATIONS}
              id="hero-reserve-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-transparent hover:bg-white/10 border border-[#B08D57] text-[#B08D57] hover:text-[#DCFCE7] text-[14px] font-semibold rounded-xl transition-all duration-150"
            >
              <CalendarDays className="w-4 h-4" />
              <span>Reserve a Table</span>
            </Link>
          </div>

          {/* Scroll Cue */}
          <div className="pt-10 flex flex-col items-center gap-2 text-white/50">
            <span className="text-[10px] uppercase tracking-widest font-semibold">Scroll to explore</span>
            <div className="w-px h-6 bg-white/40 animate-pulse" />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
