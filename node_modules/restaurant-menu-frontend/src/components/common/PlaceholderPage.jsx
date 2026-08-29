import React from 'react';
import { ArrowLeft, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

/**
 * Reusable Themed Placeholder Page for Upcoming ERP Modules
 */
const PlaceholderPage = ({
  title,
  subtitle,
  category = 'ERP Operations',
  icon: Icon = ShieldCheck,
  features = [],
  phase = 'Phase 4-7',
}) => {
  return (
    <div className="space-y-7 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-[#14532D] rounded-2xl p-6 sm:p-8 text-white border border-[#166534] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#0B3B24] border border-[#166534] text-[#B08D57] text-[10px] font-bold uppercase tracking-wider">
              {category}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-[#0B3B24] border border-[#166534] text-[#DCFCE7] text-[10px] font-bold flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#B08D57]" /> {phase}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif">{title}</h1>
          <p className="text-sm text-[#DCFCE7] max-w-xl">{subtitle}</p>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center flex-shrink-0 text-[#DCFCE7] shadow-inner">
          <Icon className="w-7 h-7 text-[#DCFCE7]" />
        </div>
      </div>

      {/* Main Roadmap & Feature Blueprint Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100 mb-6">
          <Sparkles className="w-4 h-4 text-[#14532D]" />
          <h2 className="text-base font-bold text-[#14532D] font-serif">Planned Architecture & Capabilities</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#FAFAF7] border border-slate-200/80 hover:border-[#14532D]/40 transition"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#14532D] mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#14532D]"></span>
                <span>{feature.title}</span>
              </div>
              <p className="text-xs text-[#5F6B63] leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-[#5F6B63]">
            Module API endpoints and database schema are mapped and prepared.
          </div>
          <Link
            to={ROUTES.ADMIN.DASHBOARD}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FAFAF7] hover:bg-[#DCFCE7] text-[#14532D] font-semibold text-xs border border-slate-200 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
