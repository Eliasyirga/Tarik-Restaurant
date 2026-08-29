import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles } from 'lucide-react';

const ContactSection = () => {
  return (
    <section className="py-24 bg-[#FAFAF7] text-[#17201A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Find & Contact Us</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3B24] tracking-tight">
            Visit Us in <br />
            <span className="text-[#14532D]">Addis Ababa</span>
          </h2>

          <p className="text-sm sm:text-base text-[#5F6B63] leading-relaxed">
            We are centrally located in Bole. Stop by for lunch, a celebratory dinner, or an authentic afternoon coffee ceremony.
          </p>
        </div>

        {/* Contact Info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Info Cards (5 Columns) */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            
            {/* Address */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D] flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6B63]">Restaurant Address</h4>
                <p className="text-sm font-serif font-bold text-[#0B3B24]">Tarik Shiro Main Branch</p>
                <p className="text-xs text-[#5F6B63]">Bole Road, Next to Edna Mall, Addis Ababa, Ethiopia</p>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D] flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6B63]">Direct Phone Line</h4>
                <p className="text-sm font-serif font-bold text-[#0B3B24]">+251 911 000 000</p>
                <p className="text-xs text-[#5F6B63]">+251 116 123 456 (Reservations)</p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D] flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6B63]">Email Enquiries</h4>
                <p className="text-sm font-serif font-bold text-[#0B3B24]">hello@tarikshiro.com</p>
                <p className="text-xs text-[#5F6B63]">catering@tarikshiro.com</p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D] flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F6B63]">Opening Hours</h4>
                <p className="text-xs font-bold text-[#0B3B24]">Monday – Saturday: 8:00 AM – 10:30 PM</p>
                <p className="text-xs text-[#5F6B63]">Sunday: 9:00 AM – 10:00 PM</p>
              </div>
            </div>

          </div>

          {/* Right Column: Map Placeholder & Quick Message Box (7 Columns) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm">
            
            {/* Map Integration Placeholder */}
            <div className="w-full h-64 rounded-xl bg-[#FAFAF7] border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-6 text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D]">
                <MapPin className="w-6 h-6" />
              </div>
              <p className="text-sm font-serif font-bold text-[#0B3B24]">Interactive Map View</p>
              <p className="text-xs text-[#5F6B63] max-w-sm">
                Bole Road, Addis Ababa • Valet parking and dedicated guest entrance available
              </p>
              <span className="px-3 py-1 bg-[#14532D] text-white text-[10px] font-bold rounded-lg mt-1">
                GPS: 9.0054° N, 38.7885° E
              </span>
            </div>

            {/* Quick Enquiry Form */}
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <h4 className="text-sm font-serif font-bold text-[#0B3B24]">Send Us a Quick Note</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Full Name"
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] placeholder-slate-400 focus:outline-none focus:border-[#14532D]"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] placeholder-slate-400 focus:outline-none focus:border-[#14532D]"
                />
              </div>

              <textarea
                rows="3"
                placeholder="How can we assist you? (Questions, private reservations, feedback...)"
                className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs text-[#17201A] placeholder-slate-400 focus:outline-none focus:border-[#14532D] resize-none"
              />

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl transition duration-150 shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
