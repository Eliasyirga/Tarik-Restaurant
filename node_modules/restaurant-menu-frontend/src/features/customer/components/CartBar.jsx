import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const CartBar = () => {
  const { slug } = useParams();
  const { totalItemsCount, subtotal, serviceFee } = useCustomerCart();
  const total = subtotal + serviceFee;

  if (totalItemsCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 sm:p-4 bg-transparent pointer-events-none">
      <div className="max-w-xl mx-auto pointer-events-auto">
        <Link
          to={`/menu/${slug || 'tarik-shiro'}/cart`}
          className="flex items-center justify-between bg-[#14532D] hover:bg-[#0B3B24] text-white rounded-2xl p-4 shadow-lg border border-[#166534] transition duration-150 group"
        >
          {/* Left: Item Badge + Label */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center">
                <ShoppingBag className="w-4.5 h-4.5 text-[#DCFCE7]" />
              </div>
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#B08D57] text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">
                {totalItemsCount}
              </span>
            </div>
            <div>
              <p className="text-xs font-bold text-white leading-none">
                {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} in cart
              </p>
              <p className="text-[10px] text-[#DCFCE7] mt-0.5">Tap to review your order</p>
            </div>
          </div>

          {/* Right: Total + Arrow */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-white">{total} ETB</span>
            <ArrowRight className="w-4 h-4 text-[#DCFCE7] group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default CartBar;
