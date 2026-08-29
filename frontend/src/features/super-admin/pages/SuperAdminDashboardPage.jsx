import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { LayoutDashboard, Building2, ArrowRight, ShieldCheck } from 'lucide-react';

const SuperAdminDashboardPage = () => {
  return (
    <div className="space-y-7">

      {/* Page Header Banner */}
      <div className="bg-[#14532D] rounded-2xl p-6 sm:p-8 text-white border border-[#166534] shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-4 h-4 text-[#B08D57]" />
          <span className="text-[#B08D57] text-xs font-bold uppercase tracking-widest">Super Admin</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif">Platform Overview</h1>
        <p className="text-[#DCFCE7] text-sm mt-1.5">
          Full administrative access to the Tarik Shiro digital menu platform.
        </p>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Link
          to={ROUTES.SUPER_ADMIN.RESTAURANTS}
          className="bg-white rounded-2xl border border-slate-200 hover:border-[#14532D] p-6 shadow-sm hover:shadow-md transition group flex flex-col gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] group-hover:bg-[#14532D] flex items-center justify-center transition">
            <Building2 className="w-6 h-6 text-[#14532D] group-hover:text-white transition" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#14532D] font-serif">Restaurants</h3>
              <p className="text-xs text-[#5F6B63] mt-1">Manage all registered restaurants on the platform.</p>
            </div>
            <ArrowRight className="w-5 h-5 text-[#14532D] group-hover:translate-x-1 transition" />
          </div>
        </Link>

        <div className="bg-[#FAFAF7] rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col gap-4 opacity-60">
          <div className="w-12 h-12 rounded-xl bg-slate-200 flex items-center justify-center">
            <LayoutDashboard className="w-6 h-6 text-slate-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#17201A] font-serif">Analytics</h3>
            <p className="text-xs text-[#5F6B63] mt-1">Platform analytics and reporting — coming soon.</p>
          </div>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-base font-bold text-[#14532D] mb-3 font-serif">Platform Status</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Authentication', status: 'Operational' },
            { label: 'QR Engine',      status: 'Ready' },
            { label: 'Menu API',       status: 'Ready' },
          ].map(({ label, status }) => (
            <div key={label} className="p-4 bg-[#FAFAF7] rounded-xl border border-slate-100 flex items-center justify-between">
              <span className="text-sm font-medium text-[#17201A]">{label}</span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#14532D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#14532D]"></span>
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default SuperAdminDashboardPage;
