import React, { useState } from 'react';
import { Utensils, Clock, X, Plus, Minus, ShoppingBag, Sparkles } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const FoodDetailsModal = ({ item, onClose, currency = 'ETB' }) => {
  const { addToCart } = useCustomerCart();
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  if (!item) return null;

  const handleAdd = () => {
    addToCart(item, quantity, notes);
    onClose();
  };

  const totalPrice = item.price * quantity;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-4 max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex justify-between items-start">
          <div>
            <span className="px-2.5 py-1 rounded-lg bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold uppercase tracking-wider">
              {item.category}
            </span>
            <h3 className="text-xl font-bold font-serif text-[#14532D] mt-2 leading-tight">
              {item.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Frame */}
        <div className="h-40 rounded-2xl bg-[#FAFAF7] border border-slate-200 flex flex-col items-center justify-center text-center p-4">
          <div className="w-14 h-14 rounded-2xl bg-[#14532D] text-white flex items-center justify-center shadow-xs mb-2">
            <Utensils className="w-7 h-7 text-white" />
          </div>
          <p className="text-xs font-serif text-[#14532D] font-bold">Traditional Clay Pot Preparation</p>
          <p className="text-[11px] text-[#5F6B63]">Served with fresh 100% Teff Injera</p>
        </div>

        {/* Description */}
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-[#17201A] uppercase tracking-wider">Recipe & Details</h4>
          <p className="text-xs text-[#5F6B63] leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Specs Pills */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="p-3 rounded-xl bg-[#FAFAF7] border border-slate-100">
            <span className="text-[10px] text-[#5F6B63] uppercase font-bold block">Estimated Prep Time</span>
            <span className="text-xs font-bold text-[#14532D] mt-0.5 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {item.prepTime}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#FAFAF7] border border-slate-100">
            <span className="text-[10px] text-[#5F6B63] uppercase font-bold block">Availability</span>
            <span className="text-xs font-bold text-[#14532D] mt-0.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#14532D]"></span> In Kitchen Stock
            </span>
          </div>
        </div>

        {/* Special Instructions */}
        <div className="space-y-1 pt-1">
          <label className="text-xs font-bold text-[#17201A] uppercase tracking-wider block">
            Special Instructions (Optional)
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Mild spice, extra Injera, no onions..."
            className="w-full px-3 py-2 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] placeholder-[#5F6B63] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
          />
        </div>

        {/* Quantity Controller & Add to Cart */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-[#FAFAF7] border border-slate-200 rounded-xl p-1">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-lg hover:bg-[#DCFCE7] text-[#14532D] flex items-center justify-center font-bold"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-bold text-[#14532D] px-2">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-lg hover:bg-[#DCFCE7] text-[#14532D] flex items-center justify-center font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleAdd}
            className="flex-1 py-3 bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 text-[#DCFCE7]" />
            <span>Add to Cart • {totalPrice} {currency}</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default FoodDetailsModal;
