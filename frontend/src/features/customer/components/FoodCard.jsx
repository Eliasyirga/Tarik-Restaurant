import React from 'react';
import {
  Utensils, Soup, Flame, Salad, Beef, Coffee,
  Plus, Minus, Clock, Sparkles, ChevronRight
} from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const iconMap = {
  Soup,
  Flame,
  Salad,
  Beef,
  Coffee,
  Utensils,
};

const FoodCard = ({ item, onOpenDetails, currency = 'ETB' }) => {
  const { cart, addToCart, updateQuantity } = useCustomerCart();
  const cartItem = cart.find((ci) => ci.id === item.id);
  const IconComponent = iconMap[item.iconName] || Utensils;

  return (
    <div
      onClick={() => onOpenDetails(item)}
      className="bg-white rounded-3xl border border-slate-200/90 hover:border-[#14532D] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group cursor-pointer relative"
    >
      {/* 1. Appetizing Visual Media Header */}
      <div className="relative h-44 sm:h-48 w-full bg-[#FAFAF7] overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#DCFCE7]/60">
            <IconComponent className="w-12 h-12 text-[#14532D]" />
          </div>
        )}

        {/* Top Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {item.tag ? (
            <span className="px-2.5 py-1 bg-[#0B3B24]/90 backdrop-blur-xs text-[#DCFCE7] text-[10px] font-bold uppercase tracking-wider rounded-lg border border-[#166534] shadow-xs">
              {item.tag}
            </span>
          ) : (
            <span className="px-2.5 py-1 bg-[#0B3B24]/80 backdrop-blur-xs text-[#DCFCE7] text-[10px] font-bold rounded-lg border border-[#166534]/60">
              {item.category}
            </span>
          )}

          {/* Spice Indicator */}
          {item.spiceLevel && item.spiceLevel !== 'None' && (
            <span className="px-2 py-0.5 bg-black/75 backdrop-blur-xs text-white text-[10px] font-bold rounded-md flex items-center gap-1 shadow-xs border border-white/15">
              <Flame className="w-3 h-3 text-[#B08D57]" />
              <span>{item.spiceLevel}</span>
            </span>
          )}
        </div>

        {/* Prep Time pill floating at bottom left of image */}
        <div className="absolute bottom-2.5 left-3 px-2.5 py-0.5 bg-white/90 backdrop-blur-xs text-[#17201A] text-[10px] font-semibold rounded-md flex items-center gap-1 shadow-xs border border-slate-200/60">
          <Clock className="w-3 h-3 text-[#B08D57]" />
          <span>{item.prepTime}</span>
        </div>
      </div>

      {/* 2. Dish Information Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
        <div className="space-y-1.5">
          <h3 className="text-base sm:text-[17px] font-serif font-bold text-[#0B3B24] group-hover:text-[#14532D] transition leading-snug">
            {item.name}
          </h3>
          <p className="text-xs text-[#5F6B63] line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* 3. Price & Add Action Bar */}
        <div
          className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Price */}
          <div className="flex flex-col">
            <span className="text-[10px] text-[#5F6B63] uppercase font-bold tracking-wider">Price</span>
            <span className="text-base sm:text-lg font-serif font-extrabold text-[#14532D] leading-none">
              {item.price} <span className="text-[11px] font-sans font-bold text-[#5F6B63]">{currency}</span>
            </span>
          </div>

          {/* Add / Stepper Button */}
          {cartItem ? (
            <div className="flex items-center gap-1.5 bg-[#DCFCE7] border border-[#14532D]/30 rounded-xl p-1 shadow-xs">
              <button
                type="button"
                onClick={() => updateQuantity(item.id, -1)}
                className="w-7 h-7 rounded-lg bg-white hover:bg-slate-100 text-[#14532D] flex items-center justify-center font-bold transition shadow-2xs"
                title="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-bold text-[#14532D] px-1.5 min-w-[20px] text-center font-mono">
                {cartItem.quantity}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(item.id, 1)}
                className="w-7 h-7 rounded-lg bg-[#14532D] hover:bg-[#0B3B24] text-white flex items-center justify-center font-bold transition shadow-2xs"
                title="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(item, 1)}
              className="px-4 py-2 bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#082818] text-white text-xs font-bold rounded-xl shadow-sm hover:shadow transition duration-150 flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5 text-[#DCFCE7]" />
              <span>Add</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
};

export default FoodCard;
