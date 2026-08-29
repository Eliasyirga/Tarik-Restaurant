import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, ShieldCheck, QrCode } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const Footer = () => {
  return (
    <footer className="bg-[#0B3B24] text-white pt-16 pb-12 border-t border-[#166534]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pb-12 border-b border-[#166534]">
          
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#14532D] flex items-center justify-center text-white border border-[#166534] shadow-sm">
                <UtensilsCrossed className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight block font-serif">
                  Tarik Shiro <span className="text-xs font-sans text-[#B08D57]">ERP</span>
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-[#DCFCE7]/70 block -mt-0.5">
                  Restaurant Management Platform
                </span>
              </div>
            </div>
            <p className="text-xs text-[#DCFCE7]/80 max-w-sm leading-relaxed">
              A comprehensive restaurant ERP and digital menu SaaS platform designed for restaurants, cafes, and hospitality businesses.
            </p>
          </div>

          {/* Product Links */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-xs text-[#DCFCE7]/80">
              <li><a href="#features" className="hover:text-white transition">ERP Modules</a></li>
              <li><a href="#operations" className="hover:text-white transition">Kitchen KDS</a></li>
              <li><a href="#inventory" className="hover:text-white transition">Inventory Control</a></li>
              <li><a href="#analytics" className="hover:text-white transition">Reports & Analytics</a></li>
              <li><a href="#qr-menu" className="hover:text-white transition">Tabletop QR Menu</a></li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2 text-xs text-[#DCFCE7]/80">
              <li><span className="hover:text-white transition cursor-default">Full-Service Dine-In</span></li>
              <li><span className="hover:text-white transition cursor-default">Traditional Ethiopian</span></li>
              <li><span className="hover:text-white transition cursor-default">Fast Casual & Cafes</span></li>
              <li><span className="hover:text-white transition cursor-default">Multi-Branch Chains</span></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-xs text-[#DCFCE7]/80">
              <li><a href="#features" className="hover:text-white transition">About Platform</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact Support</a></li>
              <li><span className="hover:text-white transition cursor-default">Privacy Policy</span></li>
              <li><span className="hover:text-white transition cursor-default">Terms of Service</span></li>
            </ul>
          </div>

          {/* Portals */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Portals</h4>
            <div className="space-y-2">
              <Link
                to={ROUTES.LOGIN}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold rounded-lg border border-[#166534] transition w-full"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#B08D57]" />
                <span>Admin Login</span>
              </Link>
              <Link
                to="/menu/tarik-shiro"
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0B3B24] hover:bg-[#14532D] text-[#DCFCE7] text-xs font-semibold rounded-lg border border-[#166534] transition w-full"
              >
                <QrCode className="w-3.5 h-3.5 text-[#DCFCE7]" />
                <span>Customer QR Menu</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DCFCE7]/60">
          <p>© 2026 Tarik Shiro Restaurant ERP Platform. All rights reserved.</p>
          <p>Multi-Tenant SaaS Restaurant Enterprise Management</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
