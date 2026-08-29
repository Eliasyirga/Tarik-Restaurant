import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';
import {
  Utensils, LayoutDashboard, Building2, Users,
  LogOut, ChevronLeft, ChevronRight, Menu, Bell, User, Home, ShieldCheck
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Overview',       to: ROUTES.SUPER_ADMIN.DASHBOARD,   icon: LayoutDashboard },
  { label: 'Restaurants',    to: ROUTES.SUPER_ADMIN.RESTAURANTS, icon: Building2 },
];

const SuperAdminLayout = () => {
  const { user, logout } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const isActive = (path) => location.pathname === path;

  const SidebarContent = ({ mobile = false }) => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-3 p-5 border-b border-[#0B3B24] ${collapsed && !mobile ? 'justify-center px-3' : ''}`}>
        <div className="w-9 h-9 rounded-xl bg-[#0B3B24] border border-[#166534]/60 flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="w-4.5 h-4.5 text-[#B08D57]" />
        </div>
        {(!collapsed || mobile) && (
          <div className="overflow-hidden">
            <span className="text-base font-bold text-white font-serif block leading-tight">Super Admin</span>
            <span className="text-[9px] tracking-widest uppercase font-semibold text-[#B08D57] block">Platform Control</span>
          </div>
        )}
      </div>

      {/* Platform badge */}
      {(!collapsed || mobile) && (
        <div className="mx-3 mt-3 px-3 py-2 rounded-xl bg-[#0B3B24] border border-[#166534]/50">
          <p className="text-[10px] uppercase tracking-widest font-bold text-[#B08D57]">Tarik Shiro Platform</p>
          <p className="text-[10px] text-[#DCFCE7]/60 mt-0.5">Full administrative access</p>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto mt-2">
        {NAV_LINKS.map(({ label, to, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            onClick={() => mobile && setMobileOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition duration-150
              ${isActive(to)
                ? 'bg-white text-[#14532D] shadow-sm'
                : 'text-[#DCFCE7] hover:bg-[#166534] hover:text-white'
              }
              ${collapsed && !mobile ? 'justify-center' : ''}
            `}
            title={collapsed && !mobile ? label : undefined}
          >
            <Icon className="w-4.5 h-4.5 flex-shrink-0" />
            {(!collapsed || mobile) && <span>{label}</span>}
          </Link>
        ))}
      </nav>

      {/* Bottom: user + logout */}
      <div className="p-3 border-t border-[#0B3B24] space-y-1">
        <Link
          to={ROUTES.HOME}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-[#DCFCE7]/70 hover:bg-[#166534] hover:text-white transition ${collapsed && !mobile ? 'justify-center' : ''}`}
          title={collapsed && !mobile ? 'Public Page' : undefined}
        >
          <Home className="w-4 h-4 flex-shrink-0" />
          {(!collapsed || mobile) && <span>Restaurant Home</span>}
        </Link>

        <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#0B3B24] border border-[#166534]/50 ${collapsed && !mobile ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 rounded-lg bg-[#B08D57]/20 border border-[#B08D57]/40 flex items-center justify-center flex-shrink-0">
            <User className="w-3.5 h-3.5 text-[#B08D57]" />
          </div>
          {(!collapsed || mobile) && (
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">{user?.fullName || 'Super Admin'}</p>
              <p className="text-[10px] text-[#DCFCE7]/50 truncate">{user?.email}</p>
            </div>
          )}
        </div>

        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-300 hover:bg-red-900/30 hover:text-red-200 transition ${collapsed && !mobile ? 'justify-center' : ''}`}
          title={collapsed && !mobile ? 'Logout' : undefined}
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {(!collapsed || mobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FAFAF7]">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile Drawer */}
      <div className={`
        fixed top-0 left-0 h-full z-40 w-72 bg-[#14532D] border-r border-[#0B3B24] shadow-xl
        transform transition-transform duration-200 lg:hidden
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <SidebarContent mobile />
      </div>

      {/* Desktop Sidebar */}
      <aside className={`
        hidden lg:flex flex-col flex-shrink-0 bg-[#14532D] border-r border-[#0B3B24]
        transition-all duration-200
        ${collapsed ? 'w-[70px]' : 'w-64'}
      `}>
        <SidebarContent />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center py-3 border-t border-[#0B3B24] text-[#DCFCE7]/40 hover:text-white hover:bg-[#0B3B24] transition"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 shadow-sm">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg text-[#14532D] hover:bg-[#DCFCE7] transition"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden lg:flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#B08D57]" />
            <span className="text-sm font-semibold text-[#17201A]">Platform Administration</span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button className="p-2 rounded-lg text-[#5F6B63] hover:text-[#14532D] hover:bg-[#DCFCE7] transition">
              <Bell className="w-4.5 h-4.5" />
            </button>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#B08D57]/20 border border-[#B08D57]/40 flex items-center justify-center">
                <User className="w-4 h-4 text-[#B08D57]" />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-[#17201A] leading-none">{user?.fullName}</p>
                <p className="text-[10px] text-[#B08D57] mt-0.5 font-medium">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-5 sm:p-7 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SuperAdminLayout;
