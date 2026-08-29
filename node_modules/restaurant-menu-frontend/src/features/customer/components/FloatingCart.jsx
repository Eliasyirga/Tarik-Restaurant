import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const FloatingCart = ({ onOpenDrawer }) => {
  const { totalItemsCount, subtotal, serviceFee } = useCustomerCart();
  const total = subtotal + serviceFee;

  if (totalItemsCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 sm:p-4 bg-transparent pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        <button
          onClick={onOpenDrawer}
          className="w-full flex items-center justify-between bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#082818] text-white rounded-2xl p-4 sm:p-4.5 shadow-2xl border border-[#166534] transition duration-200 group text-left cursor-pointer"
        >
          {/* Left: Item Badge + Counter */}
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-5 h-5 text-[#DCFCE7]" />
              </div>
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#B08D57] text-white text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-xs">
                {totalItemsCount}
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-none">
                {totalItemsCount} {totalItemsCount === 1 ? 'Item' : 'Items'} in Cart
              </p>
              <p className="text-[11px] text-[#DCFCE7]/90 mt-0.5">Tap to view order & customize</p>
            </div>
          </div>

          {/* Right: Total + Action */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[10px] text-[#DCFCE7]/80 block leading-none uppercase font-semibold">Total</span>
              <span className="text-sm sm:text-base font-serif font-extrabold text-white mt-0.5 block">{total} ETB</span>
            </div>
            <div className="px-3.5 py-2 bg-[#B08D57] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 group-hover:bg-[#967442] transition shadow-xs">
              <span>View Cart</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default FloatingCart;
