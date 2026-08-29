import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Smartphone, ArrowRight, ExternalLink, Check } from 'lucide-react';

const QRCallToAction = ({ restaurant }) => {
  const menuUrl = `/menu/${restaurant.slug || 'tarik-shiro'}`;

  return (
    <section id="qr-cta" className="py-20 bg-[#14532D] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#0B3B24] rounded-3xl border border-[#166534] p-8 sm:p-12 lg:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Info Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14532D] border border-[#166534] text-[#DCFCE7] text-xs font-semibold">
                <Smartphone className="w-3.5 h-3.5 text-[#DCFCE7]" />
                <span>{restaurant.qrSection.badge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white tracking-tight">
                {restaurant.qrSection.title}
              </h2>

              <p className="text-[#DCFCE7] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
                {restaurant.qrSection.description}
              </p>

              {/* 3 Step Flow */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {restaurant.qrSection.steps.map((s) => (
                  <div key={s.step} className="bg-[#14532D] p-4 rounded-2xl border border-[#166534] text-left">
                    <div className="w-7 h-7 rounded-lg bg-[#0B3B24] border border-[#166534] text-[#DCFCE7] font-bold text-xs flex items-center justify-center mb-2">
                      {s.step}
                    </div>
                    <h4 className="text-sm font-bold text-white">{s.title}</h4>
                    <p className="text-xs text-[#DCFCE7]/80 mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link
                  to={menuUrl}
                  className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#FAFAF7] text-[#14532D] font-bold rounded-xl shadow-sm transition duration-150 flex items-center justify-center gap-2.5 text-sm"
                >
                  <QrCode className="w-4 h-4 text-[#14532D]" />
                  <span>View Digital Menu Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <span className="text-xs text-[#DCFCE7]">
                  Direct URL: <span className="font-mono text-white">/menu/{restaurant.slug}</span>
                </span>
              </div>
            </div>

            {/* Right Clean QR Code Card Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-xs bg-white text-[#17201A] rounded-2xl p-6 shadow-sm border border-slate-200 text-center">
                
                {/* Table Tent Tag */}
                <div className="inline-block px-3 py-1 bg-[#14532D] text-white text-[11px] font-bold rounded-md uppercase tracking-wider mb-4">
                  Table QR Menu
                </div>

                {/* QR Code Container */}
                <div className="w-44 h-44 mx-auto bg-[#FAFAF7] border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center shadow-inner">
                  <QrCode className="w-28 h-28 text-[#14532D]" />
                  <span className="text-[10px] font-mono text-[#5F6B63] mt-1.5">Scan with Camera</span>
                </div>

                {/* Card Meta */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <h4 className="font-bold text-[#14532D] text-sm font-serif">{restaurant.name}</h4>
                  <p className="text-[11px] text-[#5F6B63] mt-0.5">Instant Contactless Menu</p>
                </div>

                <Link
                  to={menuUrl}
                  className="mt-3 w-full py-2 bg-[#DCFCE7] hover:bg-[#14532D] hover:text-white text-[#14532D] font-semibold text-xs rounded-lg transition flex items-center justify-center gap-1.5"
                >
                  <span>Simulate Tabletop Scan</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default QRCallToAction;
