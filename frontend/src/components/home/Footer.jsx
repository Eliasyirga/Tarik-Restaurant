import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, MapPin, Phone, Mail, Clock, Lock, Instagram, Facebook, Twitter } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B3B24] text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 pb-12 border-b border-[#166534]/60">

          {/* Brand */}
          <div className="col-span-2 md:col-span-4 space-y-5">
            <Link to={ROUTES.HOME} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#14532D] flex items-center justify-center border border-[#166534]">
                <UtensilsCrossed className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-[18px] font-bold text-white tracking-tight block font-serif leading-tight">
                  Tarik Shiro
                </span>
                <span className="text-[9px] tracking-widest uppercase font-semibold text-[#B08D57] block -mt-0.5">
                  Authentic Ethiopian
                </span>
              </div>
            </Link>
            <p className="text-[13px] text-[#DCFCE7]/75 leading-relaxed max-w-xs">
              A place where tradition meets taste. We bring you the finest Ethiopian cuisine crafted with love, heritage, and the freshest ingredients.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-[#14532D] border border-[#166534] flex items-center justify-center text-[#DCFCE7]/80 hover:text-white hover:bg-[#166534] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-widest">Navigate</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', to: ROUTES.HOME },
                { label: 'Our Story', to: ROUTES.ABOUT },
                { label: 'Menu', to: ROUTES.CUSTOMER.MENU },
                { label: 'Gallery', to: ROUTES.GALLERY },
                { label: 'Services', to: ROUTES.SERVICES },
                { label: 'Contact', to: ROUTES.CONTACT },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-[13px] text-[#DCFCE7]/70 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5">
              {['Dine In', 'Take Away', 'Delivery', 'Catering', 'Private Events', 'Reservations'].map((s) => (
                <li key={s}>
                  <Link
                    to={ROUTES.SERVICES}
                    className="text-[13px] text-[#DCFCE7]/70 hover:text-white transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-widest">Visit Us</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3 text-[13px] text-[#DCFCE7]/75">
                <MapPin className="w-4 h-4 text-[#B08D57] flex-shrink-0 mt-0.5" />
                <span>Bole Road, Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center gap-3 text-[13px] text-[#DCFCE7]/75">
                <Phone className="w-4 h-4 text-[#B08D57] flex-shrink-0" />
                <a href="tel:+251911000000" className="hover:text-white transition-colors">+251 911 000 000</a>
              </li>
              <li className="flex items-center gap-3 text-[13px] text-[#DCFCE7]/75">
                <Mail className="w-4 h-4 text-[#B08D57] flex-shrink-0" />
                <a href="mailto:hello@tarikshiro.com" className="hover:text-white transition-colors">hello@tarikshiro.com</a>
              </li>
              <li className="flex items-start gap-3 text-[13px] text-[#DCFCE7]/75">
                <Clock className="w-4 h-4 text-[#B08D57] flex-shrink-0 mt-0.5" />
                <span>Mon – Sun: 8:00 AM – 10:00 PM</span>
              </li>
            </ul>

            {/* Reserve CTA */}
            <Link
              to={ROUTES.RESERVATIONS}
              className="inline-block mt-2 px-5 py-2.5 border border-[#B08D57] text-[#B08D57] hover:bg-[#B08D57] hover:text-white text-[12px] font-semibold rounded-xl transition-colors duration-150"
            >
              Reserve a Table
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-[#DCFCE7]/50">
            &copy; {year} Tarik Shiro Restaurant. All rights reserved.
          </p>
          <Link
            to={ROUTES.STAFF_LOGIN}
            className="flex items-center gap-1.5 text-[11px] text-[#DCFCE7]/40 hover:text-[#DCFCE7]/70 transition-colors"
          >
            <Lock className="w-3 h-3" />
            <span>Staff Portal</span>
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
