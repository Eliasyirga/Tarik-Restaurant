import React from 'react';
import { Building2, PlusCircle, Search } from 'lucide-react';

const RestaurantManagementPage = () => {
  return (
    <div className="space-y-7">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#14532D] font-serif">Restaurant Management</h1>
          <p className="text-sm text-[#5F6B63] mt-1">View and manage all restaurants registered on the platform.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-sm font-semibold rounded-xl shadow-sm transition flex-shrink-0">
          <PlusCircle className="w-4 h-4" />
          <span>Add Restaurant</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6B63]" />
        <input
          type="text"
          placeholder="Search restaurants..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-[#17201A] placeholder-[#5F6B63] focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D] transition shadow-sm"
        />
      </div>

      {/* Empty State */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-14 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#DCFCE7] flex items-center justify-center mb-5">
          <Building2 className="w-8 h-8 text-[#14532D]" />
        </div>
        <h3 className="text-lg font-bold text-[#14532D] font-serif">No Restaurants Yet</h3>
        <p className="text-sm text-[#5F6B63] mt-2 max-w-sm mx-auto">
          Restaurant management functionality is coming in the next implementation phase. Restaurants registered via the API will appear here.
        </p>
        <button className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-sm font-semibold rounded-xl transition shadow-sm">
          <PlusCircle className="w-4 h-4" />
          <span>Add First Restaurant</span>
        </button>
      </div>

    </div>
  );
};

export default RestaurantManagementPage;
