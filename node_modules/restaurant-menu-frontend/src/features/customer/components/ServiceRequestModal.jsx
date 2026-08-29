import React from 'react';
import { X, Bell, Droplets, Receipt, Sparkles, HelpCircle } from 'lucide-react';

const SERVICE_TYPES = [
  {
    id: 'call-waiter',
    icon: Bell,
    label: 'Call Waiter',
    desc: 'Request assistance from a staff member',
  },
  {
    id: 'request-bill',
    icon: Receipt,
    label: 'Request Bill',
    desc: 'Ask for the bill when you are ready',
  },
  {
    id: 'request-water',
    icon: Droplets,
    label: 'Request Water',
    desc: 'Request a refill for your water',
  },
  {
    id: 'request-assistance',
    icon: HelpCircle,
    label: 'Request Assistance',
    desc: 'Need something special? Let us know',
  },
];

const ServiceRequestModal = ({ onClose, tableNumber }) => {
  const [sent, setSent] = React.useState(null);

  const handleRequest = (type) => {
    setSent(type);
    // TODO: POST /api/v1/restaurants/:id/service-requests
    setTimeout(() => {
      setSent(null);
      onClose();
    }, 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-5 border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold font-serif text-[#14532D]">Table Service</h3>
            {tableNumber && (
              <p className="text-xs text-[#5F6B63]">Table #{tableNumber}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Toast */}
        {sent && (
          <div className="p-3 bg-[#DCFCE7] border border-[#166534]/20 rounded-xl text-xs font-semibold text-[#14532D] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#B08D57]" />
            <span>{sent} request sent — staff will be with you shortly.</span>
          </div>
        )}

        {/* Service Buttons Grid */}
        <div className="grid grid-cols-2 gap-3">
          {SERVICE_TYPES.map((svc) => (
            <button
              key={svc.id}
              onClick={() => handleRequest(svc.label)}
              className="p-4 rounded-2xl bg-[#FAFAF7] hover:bg-[#DCFCE7] border border-slate-200 hover:border-[#14532D] transition duration-150 text-left space-y-2 group"
            >
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 group-hover:bg-[#14532D] group-hover:border-[#14532D] flex items-center justify-center transition">
                <svc.icon className="w-4.5 h-4.5 text-[#14532D] group-hover:text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#14532D]">{svc.label}</p>
                <p className="text-[10px] text-[#5F6B63] leading-tight mt-0.5">{svc.desc}</p>
              </div>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ServiceRequestModal;
