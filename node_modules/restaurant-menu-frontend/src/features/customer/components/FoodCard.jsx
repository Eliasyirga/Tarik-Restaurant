import React from 'react';
import {
  Utensils, Soup, Flame, Salad, Beef, Coffee,
  Plus, Minus, Clock, Check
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
    <div className="p-4 rounded-2xl border border-slate-200 hover:border-[#14532D] bg-white shadow-xs transition duration-150 flex gap-3.5 group">
      
      {/* Dish Icon / Visual Placeholder */}
      <div
        onClick={() => onOpenDetails(item)}
        className="w-20 h-20 rounded-xl bg-[#FAFAF7] border border-slate-100 group-hover:border-[#14532D]/30 flex-shrink-0 flex items-center justify-center relative overflow-hidden cursor-pointer"
      >
        <div className="w-12 h-12 rounded-lg bg-[#DCFCE7] text-[#14532D] flex items-center justify-center group-hover:scale-105 transition">
          <IconComponent className="w-6 h-6 text-[#14532D]" />
        </div>
      </div>

      {/* Dish Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div onClick={() => onOpenDetails(item)} className="cursor-pointer">
          <div className="flex items-center gap-1.5 mb-1">
            {item.tag && (
              <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[9px] font-bold rounded">
                {item.tag}
              </span>
            )}
            <span className="text-[10px] text-[#5F6B63] font-medium flex items-center gap-0.5">
              <Clock className="w-3 h-3 text-[#5F6B63]" /> {item.prepTime}
            </span>
          </div>

          <h3 className="text-sm font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition leading-tight">
            {item.name}
          </h3>

          <p className="text-xs text-[#5F6B63] line-clamp-2 mt-1 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Price & Add to Cart Controls */}
        <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-sm font-extrabold text-[#14532D]">
            {item.price} {currency}
          </span>

          {cartItem ? (
            <div className="flex items-center gap-2 bg-[#FAFAF7] border border-[#14532D] rounded-xl px-2 py-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  updateQuantity(item.id, -1);
                }}
                className="p-1 hover:bg-[#DCFCE7] text-[#14532D] rounded transition"
                title="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-bold text-[#14532D] px-1">{cartItem.quantity}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  updateQuantity(item.id, 1);
                }}
                className="p-1 hover:bg-[#DCFCE7] text-[#14532D] rounded transition"
                title="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(item, 1);
              }}
              className="px-3.5 py-1.5 bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#0B3B24] text-white text-xs font-semibold rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
};

export default FoodCard;
