import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { UtensilsCrossed, Menu, X, ShoppingBag, Lock } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', to: ROUTES.HOME },
    { name: 'Our Story', to: ROUTES.ABOUT },
    { name: 'Menu', to: ROUTES.CUSTOMER.MENU },
    { name: 'Gallery', to: ROUTES.GALLERY },
    { name: 'Services', to: ROUTES.SERVICES },
    { name: 'Reservations', to: ROUTES.RESERVATIONS },
    { name: 'Contact', to: ROUTES.CONTACT },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B3B24] border-b border-[#166534] shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Brand Logo */}
          <Link to={ROUTES.HOME} className="flex items-center gap-3.5 group flex-shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-[#14532D] border border-white/20 flex items-center justify-center text-white shadow-sm group-hover:border-[#B08D57] transition-colors">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight block font-serif leading-none text-white drop-shadow-sm">
                Tarik Shiro
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold block mt-1 text-[#B08D57]">
                Authentic Ethiopian
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                end={link.to === ROUTES.HOME}
                className={({ isActive }) =>
                  `text-[13px] font-medium tracking-wide transition-colors duration-200 relative py-1 ${
                    isActive
                      ? 'text-[#B08D57] font-bold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#B08D57]'
                      : 'text-white/90 hover:text-white after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#B08D57] hover:after:w-full after:transition-all after:duration-200'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
            <Link
              to={ROUTES.STAFF_LOGIN}
              className="text-xs font-medium text-white/80 hover:text-white transition-colors duration-200 flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 border border-white/15"
              title="Staff Portal"
            >
              <Lock className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Staff Login</span>
            </Link>

            <Link
              to={ROUTES.CUSTOMER.MENU}
              id="nav-order-online-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-xs font-bold rounded-xl shadow-md border border-[#DCFCE7]/30 transition-all duration-200"
            >
              <ShoppingBag className="w-4 h-4 text-[#B08D57]" />
              <span>Order Online</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              to={ROUTES.CUSTOMER.MENU}
              className="px-3 py-1.5 bg-[#14532D] text-white text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-sm border border-white/20"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Order</span>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-white hover:bg-white/10 transition focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        } bg-[#0B3B24] border-t border-[#166534] shadow-2xl`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              end={link.to === ROUTES.HOME}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#14532D] text-[#B08D57] font-bold border border-[#166534]'
                    : 'text-[#DCFCE7]/90 hover:bg-[#14532D] hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-[#166534] mt-3 space-y-2">
            <Link
              to={ROUTES.STAFF_LOGIN}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 text-xs text-[#DCFCE7]/70 hover:text-white transition-colors rounded-xl bg-[#14532D] border border-[#166534]"
            >
              <Lock className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Staff Login</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
