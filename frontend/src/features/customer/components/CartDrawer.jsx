import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';
import { ROUTES } from '../../../constants/routes';

const CartDrawer = ({ isOpen, onClose }) => {
  const { slug } = useParams();
  const { cart, updateQuantity, removeFromCart, subtotal, serviceFee, totalItemsCount } = useCustomerCart();
  const total = subtotal + serviceFee;

  if (!isOpen) return null;

  const checkoutPath = slug ? `/menu/${slug}/checkout` : ROUTES.CUSTOMER.CHECKOUT;
  const cartPath = slug ? `/menu/${slug}/cart` : ROUTES.CUSTOMER.CART;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-slideLeft"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-[#FAFAF7]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#14532D] text-white flex items-center justify-center">
              <ShoppingBag className="w-4.5 h-4.5 text-[#DCFCE7]" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-[#0B3B24]">Your Order</h3>
              <p className="text-[11px] text-[#5F6B63]">{totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} selected</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 divide-y divide-slate-100">
          {cart.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] flex items-center justify-center mx-auto text-[#14532D]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="text-sm font-serif font-bold text-[#0B3B24]">Your cart is empty</p>
              <p className="text-xs text-[#5F6B63]">Add delicious traditional dishes from our menu.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.cartKey || item.id} className="pt-3 first:pt-0 flex items-start justify-between gap-3">
                <div className="space-y-1 flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#0B3B24] truncate">{item.name}</h4>
                  {item.customizations?.size && (
                    <p className="text-[10px] text-[#B08D57] font-semibold">{item.customizations.size}</p>
                  )}
                  {item.customizations?.spiceLevel && (
                    <p className="text-[10px] text-[#5F6B63]">Spice: {item.customizations.spiceLevel}</p>
                  )}
                  {item.customizations?.addons?.length > 0 && (
                    <p className="text-[10px] text-[#5F6B63]">
                      Extras: {item.customizations.addons.map((a) => a.name).join(', ')}
                    </p>
                  )}
                  <p className="text-xs font-extrabold text-[#14532D]">{item.price * item.quantity} ETB</p>
                </div>

                {/* Quantity Stepper */}
                <div className="flex items-center gap-1.5 bg-[#FAFAF7] border border-slate-200 rounded-xl p-1">
                  <button
                    onClick={() => updateQuantity(item.cartKey || item.id, -1)}
                    className="w-6 h-6 rounded-lg hover:bg-[#DCFCE7] text-[#14532D] flex items-center justify-center font-bold"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-bold text-[#14532D] px-1">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.cartKey || item.id, 1)}
                    className="w-6 h-6 rounded-lg hover:bg-[#DCFCE7] text-[#14532D] flex items-center justify-center font-bold"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-slate-100 bg-[#FAFAF7] space-y-4">
            <div className="space-y-1.5 text-xs text-[#5F6B63]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#17201A]">{subtotal} ETB</span>
              </div>
              <div className="flex justify-between">
                <span>Service Fee (5%)</span>
                <span className="font-bold text-[#17201A]">{serviceFee} ETB</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-[#0B3B24] pt-1.5 border-t border-slate-200">
                <span>Total Amount</span>
                <span className="font-serif">{total} ETB</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to={cartPath}
                onClick={onClose}
                className="py-3 px-4 bg-white border border-slate-300 hover:border-[#14532D] text-[#14532D] text-xs font-bold rounded-xl text-center transition"
              >
                Review Cart
              </Link>
              <Link
                to={checkoutPath}
                onClick={onClose}
                className="py-3 px-4 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl text-center shadow-md transition flex items-center justify-center gap-1.5"
              >
                <span>Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
