import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShoppingBag, Plus, Minus, Trash2, ArrowLeft, ArrowRight, UtensilsCrossed } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const CartPage = () => {
  const { slug } = useParams();
  const { cart, updateQuantity, removeFromCart, subtotal, serviceFee } = useCustomerCart();
  const total = subtotal + serviceFee;

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 gap-5 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-lg font-bold font-serif text-[#14532D]">Your cart is empty</h2>
          <p className="text-xs text-[#5F6B63] mt-1">
            Browse our menu and add your favorite dishes.
          </p>
        </div>
        <Link
          to={`/menu/${slug}`}
          className="px-6 py-2.5 bg-[#14532D] text-white text-xs font-semibold rounded-xl flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-8">

      {/* Page Title */}
      <div className="flex items-center gap-3 pt-2">
        <Link
          to={`/menu/${slug}`}
          className="p-2 rounded-xl hover:bg-slate-100 text-[#5F6B63] hover:text-[#14532D] transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl font-bold font-serif text-[#14532D]">Your Order</h1>
          <p className="text-xs text-[#5F6B63]">Review items before checkout</p>
        </div>
      </div>

      {/* Cart Items */}
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
        {cart.map((item) => (
          <div key={item.id} className="p-4 flex gap-3">
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] flex items-center justify-center flex-shrink-0">
              <UtensilsCrossed className="w-5 h-5 text-[#14532D]" />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#14532D] truncate">{item.name}</h3>
                  {item.notes && (
                    <p className="text-[10px] text-[#5F6B63] mt-0.5 truncate">Note: {item.notes}</p>
                  )}
                </div>
                <span className="text-sm font-extrabold text-[#14532D] flex-shrink-0">
                  {item.price * item.quantity} ETB
                </span>
              </div>

              {/* Quantity Controls */}
              <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center gap-2 bg-[#FAFAF7] border border-slate-200 rounded-xl px-2 py-1">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 hover:bg-[#DCFCE7] text-[#14532D] rounded transition"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-bold text-[#14532D] min-w-[16px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 hover:bg-[#DCFCE7] text-[#14532D] rounded transition"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <span className="text-[10px] text-[#5F6B63]">{item.price} ETB each</span>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-auto p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition"
                  title="Remove item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Price Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-bold text-[#17201A] uppercase tracking-wider">Price Summary</h3>
        <div className="space-y-2 text-xs text-[#5F6B63]">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{subtotal} ETB</span>
          </div>
          <div className="flex justify-between">
            <span>Service Charge (5%)</span>
            <span>{serviceFee} ETB</span>
          </div>
          <div className="pt-3 border-t border-slate-100 flex justify-between text-sm font-extrabold text-[#14532D]">
            <span>Total</span>
            <span>{total} ETB</span>
          </div>
        </div>
      </div>

      {/* Continue CTA */}
      <Link
        to={`/menu/${slug}/checkout`}
        className="w-full py-4 bg-[#14532D] hover:bg-[#0B3B24] text-white text-sm font-bold rounded-2xl shadow-xs transition flex items-center justify-center gap-2"
      >
        <span>Continue to Checkout</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
};

export default CartPage;
