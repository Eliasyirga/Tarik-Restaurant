import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Clock, Users, ArrowRight, Sparkles } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const ReservationCTASection = () => {
  return (
    <section className="py-24 bg-[#0B3B24] text-white border-b border-[#166534]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl mx-auto bg-[#14532D] rounded-3xl border border-[#166534] p-8 sm:p-14 text-center space-y-8 shadow-xl">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B3B24] text-[#DCFCE7] text-xs font-bold border border-[#166534]">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Table Booking</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white tracking-tight">
              Reserve Your Table
            </h2>
            <p className="text-sm sm:text-base text-[#DCFCE7]/85 max-w-xl mx-auto leading-relaxed">
              Plan your visit and enjoy an exceptional dining experience. Whether celebrating an anniversary, hosting business partners, or gathering family.
            </p>
          </div>

          {/* Highlights Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left pt-2">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0B3B24]/80 border border-[#166534]">
              <CalendarDays className="w-5 h-5 text-[#B08D57] flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">Guaranteed Seating</p>
                <p className="text-[10px] text-[#DCFCE7]/70">No waiting in line</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0B3B24]/80 border border-[#166534]">
              <Clock className="w-5 h-5 text-[#B08D57] flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">Instant Confirmation</p>
                <p className="text-[10px] text-[#DCFCE7]/70">SMS & email notification</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0B3B24]/80 border border-[#166534]">
              <Users className="w-5 h-5 text-[#B08D57] flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">Group Accommodation</p>
                <p className="text-[10px] text-[#DCFCE7]/70">Tables for up to 30 guests</p>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <Link
              to={ROUTES.RESERVATIONS}
              id="reserve-table-cta-btn"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#B08D57] hover:bg-[#967442] text-white text-sm font-bold rounded-xl shadow-lg transition duration-150"
            >
              <CalendarDays className="w-4 h-4" />
              <span>Make a Reservation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-[11px] text-[#DCFCE7]/60">
            For same-day urgent reservations, call directly at <a href="tel:+251911000000" className="underline text-white font-semibold">+251 911 000 000</a>
          </p>

        </div>

      </div>
    </section>
  );
};

export default ReservationCTASection;
