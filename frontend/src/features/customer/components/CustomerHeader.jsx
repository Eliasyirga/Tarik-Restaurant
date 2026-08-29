import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { UtensilsCrossed, ShoppingBag, ArrowLeft, Bell } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';
import { ROUTES } from '../../../constants/routes';

const CustomerHeader = ({ onOpenServiceModal }) => {
  const { slug } = useParams();
  const { tableNumber, totalItemsCount } = useCustomerCart();

  const cartPath = slug ? `/menu/${slug}/cart` : ROUTES.CUSTOMER.CART;

  return (
    <header className="sticky top-0 z-30 bg-white/98 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 h-14 sm:h-15 flex items-center shadow-2xs">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        
        {/* Left: Home Navigation & Restaurant Brand */}
        <div className="flex items-center gap-2.5">
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FAFAF7] hover:bg-[#DCFCE7] text-[#14532D] rounded-xl text-xs font-bold border border-slate-200 transition duration-150"
            title="Back to Restaurant Website"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Home</span>
          </Link>

          <Link to={ROUTES.CUSTOMER.MENU} className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-[#14532D] text-white flex items-center justify-center shadow-xs">
              <UtensilsCrossed className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <span className="text-sm font-serif font-bold text-[#0B3B24] block leading-tight group-hover:text-[#14532D] transition">
                Tarik Shiro
              </span>
            </div>
          </Link>
        </div>

        {/* Right: Table Service & Compact Cart Button */}
        <div className="flex items-center gap-2">
          {tableNumber && (
            <button
              onClick={onOpenServiceModal}
              className="px-2.5 py-1 bg-[#FAFAF7] hover:bg-[#DCFCE7] border border-slate-200 text-[#14532D] rounded-xl text-xs font-semibold flex items-center gap-1 transition"
              title="Request Waiter Assistance"
            >
              <Bell className="w-3.5 h-3.5 text-[#B08D57]" />
              <span className="hidden sm:inline">Table #{tableNumber}</span>
            </button>
          )}

          {/* Compact Cart Button */}
          <Link
            to={cartPath}
            id="header-cart-btn"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition shadow-2xs ${
              totalItemsCount > 0
                ? 'bg-[#14532D] text-white border-[#14532D] hover:bg-[#0B3B24]'
                : 'bg-[#FAFAF7] text-[#5F6B63] border-slate-200 hover:text-[#14532D]'
            }`}
          >
            <ShoppingBag className={`w-3.5 h-3.5 ${totalItemsCount > 0 ? 'text-[#DCFCE7]' : 'text-[#5F6B63]'}`} />
            <span>Cart</span>
            {totalItemsCount > 0 && (
              <span className="px-1.5 py-0.2 bg-[#B08D57] text-white text-[10px] font-extrabold rounded-full">
                {totalItemsCount}
              </span>
            )}
          </Link>
        </div>

      </div>
    </header>
  );
};

export default CustomerHeader;
