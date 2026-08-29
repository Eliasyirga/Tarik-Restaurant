import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Smartphone, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const QRSection = () => {
  return (
    <section className="py-20 bg-white text-[#17201A] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#FAFAF7] rounded-3xl border border-slate-200 p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Text & Explanation (7 Columns) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
                <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
                <span>Tabletop Convenience</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0B3B24] tracking-tight">
                Your Menu, <br />
                <span className="text-[#14532D]">Always Within Reach</span>
              </h2>

              <p className="text-sm sm:text-base text-[#5F6B63] leading-relaxed">
                Scan our QR code directly at your table to explore our complete menu, view rich food details, and place orders directly from your phone without waiting for paper menus.
              </p>

              {/* 3 Step Flow */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B08D57]">Step 1</span>
                  <p className="text-xs font-bold text-[#17201A]">Scan QR Code</p>
                  <p className="text-[11px] text-[#5F6B63]">Use your phone camera at your dining table</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B08D57]">Step 2</span>
                  <p className="text-xs font-bold text-[#17201A]">Digital Menu</p>
                  <p className="text-[11px] text-[#5F6B63]">Browse photos, descriptions, and dietary info</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B08D57]">Step 3</span>
                  <p className="text-xs font-bold text-[#17201A]">Order & Enjoy</p>
                  <p className="text-[11px] text-[#5F6B63]">Send directly to the kitchen with table sync</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={ROUTES.CUSTOMER.MENU}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-sm transition duration-150"
                >
                  <span>Preview Digital Menu</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right: Clean QR Visual Card (5 Columns) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-md text-center max-w-xs w-full space-y-5">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#B08D57]">Tarik Shiro</span>
                  <h4 className="text-sm font-serif font-bold text-[#0B3B24]">Tabletop Digital QR</h4>
                </div>

                {/* QR Visual Box */}
                <div className="w-44 h-44 mx-auto bg-[#FAFAF7] border-2 border-dashed border-[#14532D]/40 rounded-2xl flex flex-col items-center justify-center p-4">
                  <QrCode className="w-28 h-28 text-[#14532D]" />
                  <span className="text-[10px] font-mono text-[#5F6B63] mt-1">Scan to Browse</span>
                </div>

                <div className="pt-1 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-[#5F6B63]">
                  <Smartphone className="w-3.5 h-3.5 text-[#14532D]" />
                  <span>Works on iOS & Android</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default QRSection;
