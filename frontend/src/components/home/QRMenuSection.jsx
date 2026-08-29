import React from 'react';
import { QrCode, Smartphone, Printer, ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const QRMenuSection = () => {
  const steps = [
    { num: '01', title: 'Create Menu in ERP', desc: 'Add categories, dishes, prices, and high-res photos.' },
    { num: '02', title: 'Generate QR Codes', desc: 'Generate master restaurant or table-specific QR codes.' },
    { num: '03', title: 'Print Table Tents', desc: 'Download high-res PDF table tents and counter flyers.' },
    { num: '04', title: 'Guest Scans Code', desc: 'Customers scan with any smartphone camera with zero app download.' },
    { num: '05', title: 'Instant Digital Menu', desc: 'Diners explore live dishes, fasting filters, and ingredient details.' },
  ];

  return (
    <section id="qr-menu" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Integrated Customer Touchpoint
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#14532D] tracking-tight">
            Turn Your Menu Into a Digital Experience
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Create a digital menu directly from your ERP database and let guests access it instantly from their phones.
          </p>
        </div>

        {/* 5-Step Flow Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {steps.map((s, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#FAFAF7] border border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-xl font-extrabold text-[#B08D57] font-serif block mb-2">{s.num}</span>
                <h3 className="text-sm font-bold text-[#14532D]">{s.title}</h3>
                <p className="text-xs text-[#5F6B63] mt-1.5 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabletop QR Card Showcase */}
        <div className="p-8 rounded-3xl bg-[#14532D] text-white flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#166534] shadow-sm">
          <div className="space-y-3 text-center lg:text-left max-w-xl">
            <span className="px-3 py-1 bg-[#0B3B24] border border-[#166534] text-[#DCFCE7] text-[10px] font-bold uppercase rounded-md">
              Zero App Installation Required
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif">Seamless Mobile Customer Dining</h3>
            <p className="text-xs sm:text-sm text-[#DCFCE7] leading-relaxed">
              Every table gets an individual QR code that links directly to your digital menu with table context attached. Fast, modern, and hygienic.
            </p>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <Link
              to="/menu/tarik-shiro"
              className="px-6 py-3 bg-white text-[#14532D] hover:bg-[#FAFAF7] text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-2"
            >
              <QrCode className="w-4 h-4 text-[#14532D]" />
              <span>Preview Live Digital Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default QRMenuSection;
