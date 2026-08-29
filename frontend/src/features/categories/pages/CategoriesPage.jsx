import React from 'react';
import { List, PlusCircle, Sparkles, MoveVertical, Edit3, Trash2 } from 'lucide-react';
import { restaurantConfig } from '../../../data/restaurantConfig';

const CategoriesPage = () => {
  const categories = restaurantConfig.categories;

  return (
    <div className="space-y-7 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#14532D] font-serif">Menu Categories</h1>
          <p className="text-sm text-[#5F6B63] mt-1">
            Organize your menu into structured sections for customer digital browsing.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-sm font-semibold rounded-xl shadow-sm transition flex-shrink-0">
          <PlusCircle className="w-4 h-4" />
          <span>Add New Category</span>
        </button>
      </div>

      {/* Category List Cards */}
      <div className="space-y-3">
        {categories.map((cat, idx) => (
          <div
            key={cat.id}
            className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4 hover:border-[#14532D]/30 transition"
          >
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#FAFAF7] border border-slate-200 flex items-center justify-center text-xs font-bold text-[#5F6B63]">
                #{idx + 1}
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center flex-shrink-0">
                <List className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#14532D] font-serif">{cat.name}</h3>
                <p className="text-xs text-[#5F6B63] mt-0.5">{cat.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#FAFAF7] text-[#14532D] border border-slate-200 text-xs font-semibold rounded-lg">
                {cat.itemCount} Dishes
              </span>
              <button className="p-2 text-[#5F6B63] hover:text-[#14532D] hover:bg-[#DCFCE7] rounded-lg transition" title="Edit">
                <Edit3 className="w-4 h-4" />
              </button>
              <button className="p-2 text-[#5F6B63] hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;
