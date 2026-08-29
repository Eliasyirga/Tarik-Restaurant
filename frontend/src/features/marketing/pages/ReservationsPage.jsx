import React, { useState } from 'react';
import { CalendarDays, Clock, Users, Sparkles, CheckCircle2, Phone, MapPin } from 'lucide-react';

const ReservationsPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '19:00',
    guests: '2',
    seating: 'standard',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAFAF7]">
      
      {/* Header */}
      <div className="bg-[#0B3B24] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#166534]">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14532D] text-[#DCFCE7] text-xs font-bold border border-[#166534]">
            <CalendarDays className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Table Booking</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            Reserve Your Table
          </h1>
          <p className="text-sm sm:text-base text-[#DCFCE7]/80 max-w-xl mx-auto">
            Book your dining experience at Tarik Shiro. We look forward to welcoming you and your guests.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm space-y-8">
          
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#DCFCE7] flex items-center justify-center mx-auto text-[#14532D]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-[#0B3B24]">Reservation Request Received!</h2>
              <p className="text-sm text-[#5F6B63] max-w-md mx-auto">
                Thank you, <strong>{formData.name}</strong>. We have received your booking for <strong>{formData.guests} guests</strong> on <strong>{formData.date || 'selected date'}</strong> at <strong>{formData.time}</strong>.
              </p>
              <p className="text-xs text-[#5F6B63]">
                Our host team will send a confirmation SMS to <strong>{formData.phone}</strong> within 15 minutes.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 bg-[#14532D] text-white text-xs font-bold rounded-xl"
              >
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-serif font-bold text-[#0B3B24]">Guest & Dining Details</h3>
                <p className="text-xs text-[#5F6B63]">Please fill out the form below to secure your table.</p>
              </div>

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#17201A] mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Abebe Bikila"
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#17201A] mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+251 9..."
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#17201A] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                  />
                </div>
              </div>

              {/* Booking Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#17201A] mb-1.5">Reservation Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#17201A] mb-1.5">Arrival Time *</label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                  >
                    <option value="12:00">12:00 PM (Lunch)</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="13:30">1:30 PM</option>
                    <option value="18:00">6:00 PM (Dinner)</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#17201A] mb-1.5">Number of Guests *</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="8">8 Guests</option>
                    <option value="10">10+ Guests (Large Party)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#17201A] mb-1.5">Seating Preference</label>
                  <select
                    value={formData.seating}
                    onChange={(e) => setFormData({ ...formData, seating: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                  >
                    <option value="mesob">Traditional Mesob</option>
                    <option value="standard">Standard Dining Table</option>
                    <option value="window">Window Table</option>
                    <option value="private">Private Hall (Subject to availability)</option>
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-bold text-[#17201A] mb-1.5">Special Requests or Occasion</label>
                <textarea
                  rows="3"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Birthday celebration, dietary allergies, fasting-only preference, quiet corner..."
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D] resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[11px] text-[#5F6B63]">
                  No upfront credit card deposit needed. Table held for 15 minutes past reservation time.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-md transition duration-150"
                >
                  Confirm Table Reservation
                </button>
              </div>

            </form>
          )}

        </div>

        {/* Immediate Call Notice */}
        <div className="mt-8 text-center text-xs text-[#5F6B63] space-y-1">
          <p>Need a table within the next 2 hours?</p>
          <p className="font-bold text-[#14532D]">
            Call direct dispatch at <a href="tel:+251911000000" className="underline">+251 911 000 000</a>
          </p>
        </div>

      </div>

    </div>
  );
};

export default ReservationsPage;
