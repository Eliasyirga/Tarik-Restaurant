import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, CheckCircle2 } from 'lucide-react';

const ContactPage = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-28 pb-20 bg-[#FAFAF7]">
      
      {/* Header */}
      <div className="bg-[#0B3B24] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#166534]">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14532D] text-[#DCFCE7] text-xs font-bold border border-[#166534]">
            <MapPin className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Visit Us & Get in Touch</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            Contact Tarik Shiro
          </h1>
          <p className="text-sm sm:text-base text-[#DCFCE7]/80 max-w-xl mx-auto">
            We are always delighted to hear from our guests, patrons, and event partners.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Direct Info Cards (5 Columns) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D] flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6B63]">Restaurant Location</h4>
                <p className="text-sm font-serif font-bold text-[#0B3B24]">Tarik Shiro Authentic Kitchen</p>
                <p className="text-xs text-[#5F6B63]">Bole Road, Next to Edna Mall, Addis Ababa, Ethiopia</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D] flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6B63]">Telephone Lines</h4>
                <p className="text-sm font-serif font-bold text-[#0B3B24]">+251 911 000 000 (Main Front Desk)</p>
                <p className="text-xs text-[#5F6B63]">+251 116 123 456 (Catering & Events)</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D] flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6B63]">Email Communications</h4>
                <p className="text-sm font-serif font-bold text-[#0B3B24]">hello@tarikshiro.com</p>
                <p className="text-xs text-[#5F6B63]">catering@tarikshiro.com</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D] flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6B63]">Service Hours</h4>
                <p className="text-xs font-bold text-[#0B3B24]">Monday – Saturday: 8:00 AM – 10:30 PM</p>
                <p className="text-xs text-[#5F6B63]">Sunday: 9:00 AM – 10:00 PM</p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form (7 Columns) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            {sent ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#DCFCE7] flex items-center justify-center mx-auto text-[#14532D]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#0B3B24]">Message Sent Successfully!</h3>
                <p className="text-xs text-[#5F6B63]">
                  Thank you for reaching out. A member of our team will review your inquiry and get back to you shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="px-6 py-2 bg-[#14532D] text-white text-xs font-bold rounded-xl"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-5"
              >
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-lg font-serif font-bold text-[#0B3B24]">Send Us a Message</h3>
                  <p className="text-xs text-[#5F6B63]">We typically respond within 1-2 hours during operating hours.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#17201A] mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Almaz Bekele"
                      className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#17201A] mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#17201A] mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+251 9..."
                      className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#17201A] mb-1.5">Subject / Topic</label>
                    <select className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D]">
                      <option value="general">General Inquiries</option>
                      <option value="catering">Catering & Events</option>
                      <option value="reservations">Table Booking Support</option>
                      <option value="feedback">Guest Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#17201A] mb-1.5">Message *</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Tell us how we can help you..."
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] focus:outline-none focus:border-[#14532D] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-md transition duration-150"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Enquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};

export default ContactPage;
