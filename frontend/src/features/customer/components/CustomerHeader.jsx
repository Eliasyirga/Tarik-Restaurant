import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Utensils, MapPin, Clock, Phone, Bell, ShoppingBag } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const CustomerHeader = ({ onOpenServiceModal }) => {
  const { slug } = useParams();
  const { tableNumber, totalItemsCount } = useCustomerCart();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 shadow-xs">
      <div className="max-w-xl mx-auto flex items-center justify-between">
        
        {/* Brand & Table ID */}
        <Link to={`/menu/${slug || 'tarik-shiro'}`} className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#14532D] text-white flex items-center justify-center shadow-xs">
            <Utensils className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-sm font-bold text-[#14532D] font-serif block leading-none">
              Tarik Shiro
            </span>
            {tableNumber ? (
              <span className="text-[10px] font-bold text-[#B08D57] block mt-0.5">
                Table #{tableNumber}
              </span>
            ) : (
              <span className="text-[10px] text-[#5F6B63] block mt-0.5">
                Authentic Ethiopian
              </span>
            )}
          </div>
        </Link>

        {/* Right Actions: Call Waiter / Cart */}
        <div className="flex items-center gap-2">
          {tableNumber && (
            <button
              onClick={onOpenServiceModal}
              className="px-2.5 py-1.5 bg-[#FAFAF7] hover:bg-[#DCFCE7] border border-slate-200 text-[#14532D] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
              title="Request Waiter Assistance"
            >
              <Bell className="w-3.5 h-3.5 text-[#B08D57]" />
              <span className="hidden sm:inline">Call Staff</span>
            </button>
          )}

          <Link
            to={`/menu/${slug || 'tarik-shiro'}/cart`}
            className="p-2 bg-[#FAFAF7] hover:bg-[#DCFCE7] border border-slate-200 text-[#14532D] rounded-xl relative transition"
            title="View Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-[#14532D] text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">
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
