import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Utensils, QrCode } from 'lucide-react';

/**
 * PublicMenuLayout – Mobile-first customer-facing digital menu shell.
 * Warm white background, centers a max-w-md phone-width card on desktop.
 */
const PublicMenuLayout = () => {
  return (
    <div className="min-h-screen bg-[#FAFAF7] flex justify-center">
      {/* Phone-width container – full width on mobile, centered card on desktop */}
      <div className="w-full max-w-md min-h-screen bg-white border-x border-slate-200 shadow-sm flex flex-col relative pb-16">

        {/* Minimal sticky top bar */}
        <div className="sticky top-0 z-20 bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#14532D] flex items-center justify-center">
              <Utensils className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-[#14532D] font-serif">Tarik Shiro</span>
          </Link>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold border border-[#166534]/20">
            <QrCode className="w-3 h-3" />
            <span>Digital Menu</span>
          </div>
        </div>

        {/* Page outlet */}
        <div className="flex-1">
          <Outlet />
        </div>

        {/* Bottom powered-by bar */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-100 px-4 py-2.5 flex items-center justify-center gap-1.5 text-[10px] text-[#5F6B63]">
          <Utensils className="w-3 h-3 text-[#14532D]" />
          <span>Tarik Shiro Digital Menu</span>
          <span className="text-slate-300 mx-1">•</span>
          <Link to="/" className="text-[#14532D] font-semibold hover:underline">Visit Restaurant</Link>
        </div>
      </div>
    </div>
  );
};

export default PublicMenuLayout;
