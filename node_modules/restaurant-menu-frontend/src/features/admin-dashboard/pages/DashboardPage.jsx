import React from 'react';
import { useAuthContext } from '../../../context/AuthContext';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import {
  User, Mail, ShieldCheck, CheckCircle2,
  List, UtensilsCrossed, QrCode, Settings, ArrowRight
} from 'lucide-react';

const STAT_CARDS = [
  { label: 'Menu Categories',  value: 'Ready', note: 'Category management coming soon',   icon: List,            color: 'text-[#14532D]' },
  { label: 'Menu Items',       value: 'Ready', note: 'Dish catalog coming soon',           icon: UtensilsCrossed, color: 'text-[#14532D]' },
  { label: 'QR Code Engine',   value: 'Ready', note: 'Dynamic QR generation coming soon', icon: QrCode,          color: 'text-[#14532D]' },
];

const QUICK_LINKS = [
  { label: 'Manage Categories', to: ROUTES.ADMIN.CATEGORIES, icon: List },
  { label: 'Menu Items',        to: ROUTES.ADMIN.MENU_ITEMS, icon: UtensilsCrossed },
  { label: 'QR Code',           to: ROUTES.ADMIN.QR_CODE,   icon: QrCode },
  { label: 'Settings',          to: ROUTES.ADMIN.SETTINGS,  icon: Settings },
];

const DashboardPage = () => {
  const { user } = useAuthContext();

  return (
    <div className="space-y-7">

      {/* Welcome Banner */}
      <div className="bg-[#14532D] rounded-2xl p-6 sm:p-8 text-white border border-[#166534] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <p className="text-[#DCFCE7] text-xs font-semibold uppercase tracking-widest mb-1">Restaurant Admin</p>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif">
            Welcome back, {user?.fullName || 'Admin'}
          </h1>
          <p className="text-[#DCFCE7] text-sm mt-1.5">
            Signed in as <span className="font-semibold text-white">{user?.email}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
          <span className="px-3 py-1.5 bg-[#0B3B24] border border-[#166534] text-[#DCFCE7] rounded-xl text-xs font-bold uppercase tracking-wider">
            {user?.role?.replace('_', ' ')}
          </span>
          <span className="px-3 py-1.5 bg-[#0B3B24] border border-[#166534] rounded-xl text-xs font-bold text-[#DCFCE7] flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            {user?.isActive ? 'Active Account' : 'Inactive'}
          </span>
        </div>
      </div>

      {/* Account Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <User className="w-4 h-4 text-[#14532D]" />
          <h2 className="text-base font-bold text-[#14532D]">Account Profile</h2>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'User ID',       value: user?.id,       mono: true },
            { label: 'Full Name',     value: user?.fullName, mono: false },
            { label: 'Email Address', value: user?.email,    mono: false },
            { label: 'System Role',   value: user?.role,     mono: false },
          ].map(({ label, value, mono }) => (
            <div key={label} className="p-4 bg-[#FAFAF7] rounded-xl border border-slate-100">
              <p className="text-[10px] uppercase tracking-wider font-bold text-[#5F6B63]">{label}</p>
              <p className={`text-sm font-medium text-[#17201A] mt-1 truncate ${mono ? 'font-mono text-xs' : ''}`} title={value}>
                {value || '—'}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Status Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {STAT_CARDS.map(({ label, value, note, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#14532D]" />
              </div>
              <span className="px-2.5 py-1 bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold rounded-lg border border-[#166534]/20 uppercase tracking-wider">
                {value}
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#14532D]">{label}</h3>
              <p className="text-xs text-[#5F6B63] mt-0.5">{note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Navigation Links */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#14532D]" />
          <h2 className="text-base font-bold text-[#14532D]">Quick Navigation</h2>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {QUICK_LINKS.map(({ label, to, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center justify-between px-4 py-3.5 bg-[#FAFAF7] hover:bg-[#DCFCE7] border border-slate-200 hover:border-[#14532D]/30 rounded-xl transition group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 group-hover:bg-[#14532D] group-hover:border-[#14532D] flex items-center justify-center transition">
                  <Icon className="w-4 h-4 text-[#14532D] group-hover:text-white transition" />
                </div>
                <span className="text-sm font-semibold text-[#17201A] group-hover:text-[#14532D] transition">{label}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#5F6B63] group-hover:text-[#14532D] transition" />
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
};

export default DashboardPage;
