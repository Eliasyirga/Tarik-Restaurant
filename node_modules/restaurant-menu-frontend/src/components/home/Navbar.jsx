import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Menu, X, ArrowRight, ShieldCheck, User } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Operations', href: '#operations' },
    { name: 'Inventory', href: '#inventory' },
    { name: 'Analytics', href: '#analytics' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'QR Menu', href: '#qr-menu' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white border-b border-slate-200 shadow-sm py-3'
          : 'bg-white/95 backdrop-blur-sm border-b border-slate-200/80 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <Link to={ROUTES.HOME} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#14532D] text-white flex items-center justify-center shadow-sm">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-[#14532D] block font-serif">
              Tarik Shiro <span className="text-xs font-sans font-bold text-[#B08D57] uppercase tracking-wider ml-1">ERP</span>
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-[#5F6B63] block -mt-0.5">
              Restaurant Management Platform
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold text-[#17201A] hover:text-[#14532D] transition duration-150 uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            to={ROUTES.LOGIN}
            className="text-xs font-semibold px-4 py-2 text-[#17201A] hover:text-[#14532D] hover:bg-[#DCFCE7] rounded-xl transition flex items-center gap-1.5"
          >
            <User className="w-3.5 h-3.5 text-[#14532D]" />
            <span>Sign In</span>
          </Link>

          <Link
            to={ROUTES.REGISTER}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-sm transition duration-150"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            to={ROUTES.LOGIN}
            className="px-3 py-1.5 bg-[#DCFCE7] text-[#14532D] text-xs font-semibold rounded-lg"
          >
            Sign In
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl text-[#17201A] hover:bg-slate-100 transition focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#14532D]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#17201A] hover:bg-[#DCFCE7] hover:text-[#14532D] transition"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <Link
              to={ROUTES.REGISTER}
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#14532D] hover:bg-[#0B3B24] text-white font-bold rounded-xl shadow-sm text-sm"
            >
              <span>Get Started with ERP</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to={ROUTES.LOGIN}
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-100 hover:bg-slate-200 text-[#17201A] font-semibold rounded-xl text-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#14532D]" />
              <span>Sign In to Admin Hub</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
