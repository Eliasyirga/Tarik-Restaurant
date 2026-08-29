import React from 'react';
import {
  QrCode, Search, ShoppingBag, CheckCircle2,
  Smartphone, UserX, Clock, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerOrderingSection = () => {
  const steps = [
    {
      num: '01',
      title: 'Scan or Open Link',
      desc: 'Scan the tabletop QR code or open the restaurant direct link with zero app installation.',
      icon: QrCode,
    },
    {
      num: '02',
      title: 'Explore the Menu',
      desc: 'Browse food categories, filter by Fasting/Vegan, review ingredient details, and check prices in ETB.',
      icon: Search,
    },
    {
      num: '03',
      title: 'Order Without an Account',
      desc: 'Add dishes to cart, customize instructions, and place dine-in, takeaway, or pickup orders instantly.',
      icon: ShoppingBag,
    },
    {
      num: '04',
      title: 'Track & Enjoy',
      desc: 'Follow your live cooking progress on the order tracker and enjoy prompt table service.',
      icon: Clock,
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#14532D] uppercase tracking-widest block mb-2">
            Frictionless Dining Experience
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#14532D] tracking-tight">
            A Better Way for Customers to Order
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-3">
            Empower your diners to discover, customize, and order dishes directly from their smartphones without forced account registration.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-[#FAFAF7] border border-slate-200 hover:border-[#14532D] transition duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-2xl font-extrabold text-[#B08D57] font-serif">{s.num}</span>
                  <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white flex items-center justify-center transition shadow-sm">
                    <s.icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-base font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition">
                  {s.title}
                </h3>
                <p className="text-xs text-[#5F6B63] mt-2 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Zero Registration Feature Box */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#14532D] text-white border border-[#166534] shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0B3B24] border border-[#166534] text-[#DCFCE7] text-[10px] font-bold uppercase rounded-md">
              <UserX className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Guest Ordering Architecture</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif">
              Order Without Creating an Account
            </h3>
            <p className="text-xs sm:text-sm text-[#DCFCE7] leading-relaxed">
              Your customers can browse your menu, place an order, customize preparation notes, and track their ticket status without going through a complicated registration or password setup process.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0">
            <Link
              to="/menu/tarik-shiro?table=12"
              className="px-6 py-3.5 bg-white text-[#14532D] hover:bg-[#FAFAF7] text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-2"
            >
              <Smartphone className="w-4 h-4 text-[#14532D]" />
              <span>Try Live Table Order Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CustomerOrderingSection;
