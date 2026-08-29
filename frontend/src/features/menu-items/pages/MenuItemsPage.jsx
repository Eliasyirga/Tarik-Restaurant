import React from 'react';
import { UtensilsCrossed, PlusCircle, Search, Edit3, Trash2, Eye, EyeOff } from 'lucide-react';
import { restaurantConfig } from '../../../data/restaurantConfig';

const MenuItemsPage = () => {
  const items = restaurantConfig.featuredItems;

  return (
    <div className="space-y-7 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#14532D] font-serif">Menu Dishes & Items</h1>
          <p className="text-sm text-[#5F6B63] mt-1">
            Manage your food items, prices in ETB, descriptions, and real-time availability toggles.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-sm font-semibold rounded-xl shadow-sm transition flex-shrink-0">
          <PlusCircle className="w-4 h-4" />
          <span>Add Menu Item</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6B63]" />
          <input
            type="text"
            placeholder="Search dish name, ingredients..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D] shadow-sm"
          />
        </div>
        <select className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 shadow-sm">
          <option value="ALL">All Categories</option>
          <option value="Shiro">Shiro Specialties</option>
          <option value="Meat">Meat Classics</option>
          <option value="Veggie">Vegetarian & Fasting</option>
        </select>
      </div>

      {/* Food Items Table / Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {items.map((item) => (
            <div key={item.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFAF7] transition">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center flex-shrink-0">
                  <UtensilsCrossed className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-[#14532D] font-serif">{item.name}</h3>
                    {item.tag && (
                      <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold rounded">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#5F6B63] mt-0.5 line-clamp-1">{item.description}</p>
                  <span className="text-[11px] text-[#B08D57] font-semibold">{item.category}</span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5">
                <div className="text-right">
                  <span className="text-base font-extrabold text-[#14532D]">
                    {item.price} {restaurantConfig.currency}
                  </span>
                  <span className="text-[10px] text-[#14532D] font-bold block flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14532D]"></span> In Stock
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 text-[#5F6B63] hover:text-[#14532D] hover:bg-[#DCFCE7] rounded-lg transition" title="Toggle Availability">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-[#5F6B63] hover:text-[#14532D] hover:bg-[#DCFCE7] rounded-lg transition" title="Edit">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-[#5F6B63] hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuItemsPage;
