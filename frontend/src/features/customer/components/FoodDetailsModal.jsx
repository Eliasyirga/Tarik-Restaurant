import React, { useState } from 'react';
import {
  Utensils, Clock, X, Plus, Minus, ShoppingBag,
  Flame, CheckCircle2, Sparkles, Check
} from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const FoodDetailsModal = ({ item, onClose, currency = 'ETB' }) => {
  const { addToCart } = useCustomerCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedSpice, setSelectedSpice] = useState(item?.spiceLevel || 'Medium');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [notes, setNotes] = useState('');

  if (!item) return null;

  const sizes = item.options?.sizes || [{ name: 'Standard Portion', priceModifier: 0 }];
  const addons = item.options?.addons || [];

  const toggleAddon = (addon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  // Compute total unit price
  const basePrice = item.price;
  const sizePrice = sizes[selectedSizeIndex]?.priceModifier || 0;
  const addonsPrice = selectedAddons.reduce((sum, a) => sum + (a.price || 0), 0);
  const unitPrice = basePrice + sizePrice + addonsPrice;
  const finalTotal = unitPrice * quantity;

  const handleAdd = () => {
    const customizedItem = {
      ...item,
      customizations: {
        size: sizes[selectedSizeIndex]?.name,
        spiceLevel: selectedSpice,
        addons: selectedAddons,
      },
      price: unitPrice,
    };
    addToCart(customizedItem, quantity, notes);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-5 max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header & Image */}
        <div className="relative rounded-2xl overflow-hidden h-48 bg-[#FAFAF7] border border-slate-200">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#DCFCE7]/60">
              <Utensils className="w-12 h-12 text-[#14532D]" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
            <div className="text-white space-y-1">
              <span className="px-2.5 py-0.5 rounded-md bg-[#14532D] text-[#DCFCE7] text-[10px] font-bold uppercase tracking-wider">
                {item.category}
              </span>
              <h3 className="text-xl font-serif font-bold text-white leading-tight">
                {item.name}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white hover:bg-black flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Description & Prep Info */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold rounded">
                {item.tag || 'Authentic Recipe'}
              </span>
              <span className="text-[#5F6B63] flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#B08D57]" /> {item.prepTime}
              </span>
            </div>
            <span className="text-base font-extrabold text-[#14532D]">
              {item.price} {currency}
            </span>
          </div>

          <p className="text-xs text-[#5F6B63] leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Portion Size Selector */}
        {sizes.length > 1 && (
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="text-xs font-bold text-[#0B3B24] uppercase tracking-wider block">
              Choose Portion Size
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sizes.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedSizeIndex(idx)}
                  className={`p-3 rounded-xl border text-left text-xs flex items-center justify-between transition ${
                    selectedSizeIndex === idx
                      ? 'bg-[#DCFCE7] border-[#14532D] text-[#14532D] font-bold shadow-xs'
                      : 'bg-[#FAFAF7] border-slate-200 text-[#17201A] hover:bg-slate-50'
                  }`}
                >
                  <span>{s.name}</span>
                  {s.priceModifier > 0 && (
                    <span className="text-[11px] text-[#14532D]">+{s.priceModifier} {currency}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Spice Level Selector */}
        {item.spiceLevel && item.spiceLevel !== 'None' && (
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="text-xs font-bold text-[#0B3B24] uppercase tracking-wider block">
              Select Spice Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Mild', 'Medium', 'Spicy'].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedSpice(level)}
                  className={`py-2 px-3 rounded-xl border text-center text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                    selectedSpice === level
                      ? 'bg-[#14532D] text-white border-[#14532D] shadow-xs'
                      : 'bg-[#FAFAF7] border-slate-200 text-[#5F6B63] hover:border-[#14532D]'
                  }`}
                >
                  <Flame className={`w-3.5 h-3.5 ${selectedSpice === level ? 'text-[#B08D57]' : 'text-slate-400'}`} />
                  <span>{level}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Add-ons & Accompaniments */}
        {addons.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="text-xs font-bold text-[#0B3B24] uppercase tracking-wider block">
              Optional Add-ons & Extras
            </label>
            <div className="space-y-2">
              {addons.map((addon) => {
                const isSelected = selectedAddons.some((a) => a.id === addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon)}
                    className={`w-full p-2.5 rounded-xl border text-left text-xs flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-[#DCFCE7] border-[#14532D] text-[#14532D] font-bold'
                        : 'bg-[#FAFAF7] border-slate-200 text-[#17201A] hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-md flex items-center justify-center border ${isSelected ? 'bg-[#14532D] border-[#14532D] text-white' : 'border-slate-300 bg-white'}`}>
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                      <span>{addon.name}</span>
                    </div>
                    <span className="text-[11px] font-bold text-[#14532D]">+{addon.price} {currency}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Special Instructions Input */}
        <div className="space-y-1 pt-2 border-t border-slate-100">
          <label className="text-xs font-bold text-[#0B3B24] uppercase tracking-wider block">
            Special Instructions / Dietary Note
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Extra hot berbere, extra injera roll, no onions..."
            className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
          />
        </div>

        {/* Quantity Controller & Add to Cart */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-[#FAFAF7] border border-slate-200 rounded-xl p-1 shadow-2xs">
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
            className="flex-1 py-3.5 bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-md transition flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 text-[#DCFCE7]" />
            <span>Add to Cart • {finalTotal} {currency}</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default FoodDetailsModal;
