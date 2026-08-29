import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';
import { ROUTES } from '../constants/routes';

/**
 * AuthLayout – Warm split-screen layout for Staff Login / Registration.
 * Left panel: restaurant branding panel (dark green). Right panel: form card (white).
 */
const AuthLayout = () => {
  return (
    <div className="min-h-screen flex bg-[#FAFAF7]">

      {/* Left Branding Panel – hidden on mobile */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 bg-[#14532D] flex-col justify-between p-12 border-r border-[#166534]">
        {/* Logo */}
        <Link to={ROUTES.HOME} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-white font-serif block">Tarik Shiro</span>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-[#B08D57] block -mt-0.5">
              Authentic Ethiopian Kitchen
            </span>
          </div>
        </Link>

        {/* Center Quote */}
        <div className="space-y-5">
          <div className="w-10 h-0.5 bg-[#B08D57]"></div>
          <h2 className="text-3xl xl:text-4xl font-bold font-serif text-white leading-snug">
            Staff & Operations Portal
          </h2>
          <p className="text-[#DCFCE7] text-sm leading-relaxed max-w-sm">
            Access restaurant POS, live kitchen displays, table management, and inventory controls.
          </p>
        </div>

        {/* Bottom Tagline */}
        <div className="text-[#DCFCE7]/60 text-xs">
          &copy; {new Date().getFullYear()} Tarik Shiro. Authorized Staff Only.
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10">
        {/* Mobile Logo */}
        <Link to={ROUTES.HOME} className="flex items-center gap-2.5 mb-8 lg:hidden">
          <div className="w-9 h-9 rounded-xl bg-[#14532D] flex items-center justify-center">
            <UtensilsCrossed className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-lg font-bold text-[#14532D] font-serif">Tarik Shiro</span>
        </Link>

        {/* Form Card */}
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-10">
          <Outlet />
        </div>

        {/* Back to Home */}
        <Link
          to={ROUTES.HOME}
          className="mt-6 text-xs text-[#5F6B63] hover:text-[#14532D] transition flex items-center gap-1.5"
        >
          &larr; Back to Official Restaurant Website
        </Link>
      </div>
    </div>
  );
};

export default AuthLayout;
