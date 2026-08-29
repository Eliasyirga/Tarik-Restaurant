import React from 'react';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from 'lucide-react';

const ContactSection = ({ restaurant }) => {
  return (
    <section id="contact" className="py-20 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-semibold mb-3 border border-[#166534]/20">
            <MapPin className="w-3.5 h-3.5 text-[#14532D]" />
            <span>Visit Our Kitchen</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#14532D] font-serif tracking-tight">
            Contact & Location
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            We are centrally located in Addis Ababa, ready to welcome you with warm Ethiopian hospitality.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Address */}
          <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center mb-5">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#14532D] font-serif">Our Location</h3>
            <p className="text-sm text-[#5F6B63] mt-2 leading-relaxed">
              {restaurant.contact.address}
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <span className="text-xs text-[#14532D] font-semibold">Addis Ababa, Ethiopia</span>
            </div>
          </div>

          {/* Card 2: Phone */}
          <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center mb-5">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#14532D] font-serif">Phone & Inquiries</h3>
            <div className="mt-2 space-y-1">
              <a
                href={`tel:${restaurant.contact.phone}`}
                className="text-base font-bold text-[#14532D] hover:underline block"
              >
                {restaurant.contact.phone}
              </a>
              <span className="text-xs text-[#5F6B63] block">
                Secondary: {restaurant.contact.secondaryPhone}
              </span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-3 text-xs text-[#5F6B63]">
              <span>Follow Us:</span>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[#14532D] hover:opacity-75">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-[#14532D] hover:opacity-75">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 3: Opening Hours */}
          <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center mb-5">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#14532D] font-serif">Opening Hours</h3>
            <div className="mt-2 space-y-2 text-sm text-[#5F6B63]">
              {restaurant.contact.hours.map((h, i) => (
                <div key={i} className="flex justify-between items-center text-xs sm:text-sm">
                  <span className="text-[#5F6B63]">{h.days}:</span>
                  <span className="font-semibold text-[#17201A]">{h.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <span className="text-xs text-[#14532D] font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#14532D]"></span> Open 7 Days a Week
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
