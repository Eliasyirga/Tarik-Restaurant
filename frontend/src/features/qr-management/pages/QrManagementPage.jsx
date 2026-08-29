import React from 'react';
import { QrCode, Download, Printer, ExternalLink, Smartphone, Copy, Check } from 'lucide-react';
import { restaurantConfig } from '../../../data/restaurantConfig';

const QrManagementPage = () => {
  const menuUrl = `${window.location.origin}/menu/${restaurantConfig.slug}`;

  return (
    <div className="space-y-7 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#14532D] font-serif">Tabletop QR Code Generator</h1>
        <p className="text-sm text-[#5F6B63] mt-1">
          Generate, download, and print high-resolution QR codes for tabletop tents, counters, and window displays.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left QR Preview Card */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-6">
          <div className="inline-block px-3 py-1 bg-[#14532D] text-white text-xs font-bold rounded-lg uppercase tracking-wider">
            Restaurant Master QR
          </div>

          {/* QR Box Frame */}
          <div className="w-56 h-56 mx-auto bg-[#FAFAF7] border-2 border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center shadow-inner">
            <QrCode className="w-36 h-36 text-[#14532D]" />
            <span className="text-[11px] font-mono text-[#5F6B63] mt-2">Scan with Camera</span>
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#14532D] font-serif">{restaurantConfig.name}</h3>
            <p className="text-xs text-[#5F6B63] mt-0.5">Instant Digital Menu</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-semibold rounded-xl transition shadow-sm">
              <Download className="w-4 h-4" />
              <span>Download PNG</span>
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FAFAF7] hover:bg-[#DCFCE7] text-[#14532D] border border-slate-200 text-xs font-semibold rounded-xl transition">
              <Printer className="w-4 h-4" />
              <span>Print Table Card (PDF)</span>
            </button>
          </div>
        </div>

        {/* Right Info & Table QR Settings */}
        <div className="lg:col-span-6 space-y-6">
          {/* Direct Menu Link Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h3 className="text-base font-bold text-[#14532D] font-serif">Public Digital Menu URL</h3>
            <p className="text-xs text-[#5F6B63]">
              Customers who scan this code are automatically directed to your mobile-optimized digital menu.
            </p>
            <div className="p-3 bg-[#FAFAF7] rounded-xl border border-slate-200 flex items-center justify-between gap-3">
              <span className="text-xs font-mono text-[#14532D] truncate">{menuUrl}</span>
              <a
                href={menuUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 text-[#14532D] hover:bg-[#DCFCE7] rounded-lg transition flex-shrink-0"
                title="Open menu"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Table-Specific QRs Blueprint */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-[#14532D]" />
              <h3 className="text-base font-bold text-[#14532D] font-serif">Table-Specific QR Codes</h3>
            </div>
            <p className="text-xs text-[#5F6B63] leading-relaxed">
              In Phase 4, you can generate individual QR codes for Table 1 through Table 50. Orders placed through these table codes will automatically route directly to the Kitchen KDS with the exact table number attached.
            </p>
            <div className="p-3 bg-[#FAFAF7] rounded-xl border border-slate-100 text-xs text-[#14532D] font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#14532D]"></span>
              <span>Table QR Parameter Support: Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QrManagementPage;
