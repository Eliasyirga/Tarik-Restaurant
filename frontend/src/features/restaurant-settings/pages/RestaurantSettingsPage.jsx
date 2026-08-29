import React from 'react';
import { Sliders, Save, Building2, MapPin, Phone, DollarSign, Clock } from 'lucide-react';
import { restaurantConfig } from '../../../data/restaurantConfig';

const RestaurantSettingsPage = () => {
  return (
    <div className="space-y-7 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#14532D] font-serif">Restaurant Profile & Settings</h1>
          <p className="text-sm text-[#5F6B63] mt-1">
            Configure your restaurant identity, currency, operating hours, and contact information.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-sm font-semibold rounded-xl shadow-sm transition flex-shrink-0">
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Settings Form Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        
        {/* Section 1: Basic Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Building2 className="w-4 h-4 text-[#14532D]" />
            <h2 className="text-sm font-bold text-[#14532D] uppercase tracking-wider">Restaurant Details</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#17201A] mb-1">Restaurant Name</label>
              <input
                type="text"
                defaultValue={restaurantConfig.name}
                className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#17201A] mb-1">Public URL Slug</label>
              <input
                type="text"
                defaultValue={restaurantConfig.slug}
                className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#17201A] mb-1">Tagline & Motto</label>
            <input
              type="text"
              defaultValue={restaurantConfig.tagline}
              className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
            />
          </div>
        </div>

        {/* Section 2: Currency & Location */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <DollarSign className="w-4 h-4 text-[#14532D]" />
            <h2 className="text-sm font-bold text-[#14532D] uppercase tracking-wider">Currency & Taxes</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#17201A] mb-1">Menu Currency</label>
              <input
                type="text"
                defaultValue={restaurantConfig.currency}
                disabled
                className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-[#14532D]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#17201A] mb-1">VAT Rate (%)</label>
              <input
                type="text"
                defaultValue="15%"
                className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#17201A] mb-1">Service Charge (%)</label>
              <input
                type="text"
                defaultValue="10%"
                className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Contact & Address */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <MapPin className="w-4 h-4 text-[#14532D]" />
            <h2 className="text-sm font-bold text-[#14532D] uppercase tracking-wider">Location & Contact</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#17201A] mb-1">Primary Phone</label>
              <input
                type="text"
                defaultValue={restaurantConfig.contact.phone}
                className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#17201A] mb-1">Address</label>
              <input
                type="text"
                defaultValue={restaurantConfig.contact.address}
                className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RestaurantSettingsPage;
