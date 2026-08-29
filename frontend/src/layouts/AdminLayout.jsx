import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';
import {
  Utensils, LayoutDashboard, List, UtensilsCrossed,
  QrCode, Settings, LogOut, ChevronLeft, ChevronRight,
  Menu, X, Bell, User, Home,
  Users, LayoutGrid, Receipt, Flame, CreditCard,
  Boxes, Truck, Wallet, Heart, Calendar, BarChart3, Sliders
} from 'lucide-react';

const NAV_GROUPS = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', to: ROUTES.ADMIN.DASHBOARD, icon: LayoutDashboard },
    ],
  },
  {
    title: 'Digital Menu',
    items: [
      { label: 'Categories', to: ROUTES.ADMIN.CATEGORIES, icon: List },
      { label: 'Menu Items', to: ROUTES.ADMIN.MENU_ITEMS, icon: UtensilsCrossed },
      { label: 'QR Generator', to: ROUTES.ADMIN.QR_CODE, icon: QrCode },
    ],
  },
  {
    title: 'Operations',
    items: [
      { label: 'Live Orders', to: ROUTES.ADMIN.ORDERS, icon: Receipt },
      { label: 'Tables & Areas', to: ROUTES.ADMIN.TABLES, icon: LayoutGrid },
      { label: 'Kitchen (KDS)', to: ROUTES.ADMIN.KITCHEN, icon: Flame },
      { label: 'POS Billing', to: ROUTES.ADMIN.POS, icon: CreditCard },
    ],
  },
  {
    title: 'Supply Chain',
    items: [
      { label: 'Inventory', to: ROUTES.ADMIN.INVENTORY, icon: Boxes },
      { label: 'Purchases & Vendors', to: ROUTES.ADMIN.PURCHASING, icon: Truck },
    ],
  },
  {
    title: 'Finance & CRM',
    items: [
      { label: 'Expenses', to: ROUTES.ADMIN.EXPENSES, icon: Wallet },
      { label: 'Customers', to: ROUTES.ADMIN.CUSTOMERS, icon: Heart },
      { label: 'Reservations', to: ROUTES.ADMIN.RESERVATIONS, icon: Calendar },
    ],
  },
  {
    title: 'Intelligence & Staff',
    items: [
      { label: 'Reports & Analytics', to: ROUTES.ADMIN.REPORTS, icon: BarChart3 },
      { label: 'Employees & Staff', to: ROUTES.ADMIN.EMPLOYEES, icon: Users },
      { label: 'Notifications', to: ROUTES.ADMIN.NOTIFICATIONS, icon: Bell },
      { label: 'Settings', to: ROUTES.ADMIN.SETTINGS, icon: Sliders },
    ],
  },
];

const AdminLayout = () => {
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
      <div className={`flex items-center gap-3 p-5 border-b border-[#166534] flex-shrink-0 ${collapsed && !mobile ? 'justify-center px-3' : ''}`}>
        <div className="w-9 h-9 rounded-xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center flex-shrink-0">
          <Utensils className="w-4.5 h-4.5 text-white" />
        </div>
        {(!collapsed || mobile) && (
          <div className="overflow-hidden">
            <span className="text-base font-bold text-white font-serif block leading-tight">Tarik Shiro</span>
            <span className="text-[9px] tracking-widest uppercase font-semibold text-[#B08D57] block">Restaurant ERP</span>
          </div>
        )}
      </div>

      {/* Grouped Navigation Links */}
      <nav className="flex-1 p-3 space-y-4 overflow-y-auto custom-scrollbar">
        {NAV_GROUPS.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            {(!collapsed || mobile) && (
              <p className="px-3 text-[10px] uppercase font-bold tracking-wider text-[#B08D57]/90 mb-1.5">
                {group.title}
              </p>
            )}
            {group.items.map(({ label, to, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => mobile && setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition duration-150
                  ${isActive(to)
                    ? 'bg-white text-[#14532D] shadow-sm font-semibold'
                    : 'text-[#DCFCE7] hover:bg-[#166534] hover:text-white'
                  }
                  ${collapsed && !mobile ? 'justify-center' : ''}
                `}
                title={collapsed && !mobile ? label : undefined}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {(!collapsed || mobile) && <span>{label}</span>}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      {/* Bottom: View Public Page + User + Logout */}
      <div className="p-3 border-t border-[#166534] space-y-1 flex-shrink-0">
        <Link
          to={ROUTES.HOME}
          className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-[#DCFCE7]/80 hover:bg-[#166534] hover:text-white transition ${collapsed && !mobile ? 'justify-center' : ''}`}
          title={collapsed && !mobile ? 'Public Website' : undefined}
        >
          <Home className="w-3.5 h-3.5 flex-shrink-0" />
          {(!collapsed || mobile) && <span>Public Restaurant Home</span>}
        </Link>

        <div className={`flex items-center gap-3 px-3 py-2 rounded-xl bg-[#0B3B24] border border-[#166534] ${collapsed && !mobile ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 rounded-lg bg-[#14532D] border border-[#166534] flex items-center justify-center flex-shrink-0">
            <User className="w-3.5 h-3.5 text-[#DCFCE7]" />
          </div>
          {(!collapsed || mobile) && (
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">{user?.fullName || 'Admin'}</p>
              <p className="text-[10px] text-[#DCFCE7]/60 truncate">{user?.email}</p>
            </div>
          )}
        </div>

        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-red-300 hover:bg-red-900/30 hover:text-red-200 transition ${collapsed && !mobile ? 'justify-center' : ''}`}
          title={collapsed && !mobile ? 'Logout' : undefined}
        >
          <LogOut className="w-3.5 h-3.5 flex-shrink-0" />
          {(!collapsed || mobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FAFAF7]">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <div className={`
        fixed top-0 left-0 h-full z-40 w-72 bg-[#14532D] border-r border-[#166534] shadow-xl
        transform transition-transform duration-200 lg:hidden
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <SidebarContent mobile />
      </div>

      {/* Desktop Sidebar */}
      <aside className={`
        hidden lg:flex flex-col flex-shrink-0 bg-[#14532D] border-r border-[#166534]
        transition-all duration-200 h-screen sticky top-0
        ${collapsed ? 'w-[72px]' : 'w-64'}
      `}>
        <SidebarContent />
        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center py-2.5 border-t border-[#166534] text-[#DCFCE7]/50 hover:text-white hover:bg-[#166534] transition flex-shrink-0"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 shadow-sm sticky top-0 z-20">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg text-[#14532D] hover:bg-[#DCFCE7] transition"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Breadcrumb Title */}
          <div className="hidden lg:flex items-center gap-2">
            <span className="text-sm font-bold text-[#14532D] font-serif">Restaurant ERP Management Hub</span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 ml-auto">
            <Link
              to={ROUTES.ADMIN.NOTIFICATIONS}
              className="p-2 rounded-lg text-[#5F6B63] hover:text-[#14532D] hover:bg-[#DCFCE7] transition relative"
            >
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#B08D57] rounded-full"></span>
            </Link>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#14532D] flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-[#17201A] leading-none">{user?.fullName || 'Admin'}</p>
                <p className="text-[10px] text-[#5F6B63] mt-0.5">{user?.role?.replace('_', ' ')}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Viewport */}
        <main className="flex-1 p-5 sm:p-7 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
