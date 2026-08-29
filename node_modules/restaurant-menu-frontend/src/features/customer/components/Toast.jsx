import React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const Toast = () => {
  const { toast } = useCustomerCart();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-[#DCFCE7]" />,
    info: <Info className="w-4 h-4 text-[#B08D57]" />,
    error: <AlertCircle className="w-4 h-4 text-red-400" />,
  };

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-fadeIn">
      <div className="bg-[#0B3B24] text-white px-4 py-2.5 rounded-2xl shadow-xl border border-[#166534] flex items-center gap-2.5 text-xs font-semibold">
        {icons[toast.type] || icons.success}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};

export default Toast;
