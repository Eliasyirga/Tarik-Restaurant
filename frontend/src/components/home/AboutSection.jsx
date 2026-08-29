import React from 'react';
import { Heart, CheckCircle2, Utensils, History } from 'lucide-react';

const AboutSection = ({ restaurant }) => {
  return (
    <section id="about" className="py-20 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="bg-[#14532D] rounded-2xl p-8 text-white border border-[#166534] shadow-sm">
              <div className="text-center space-y-4 py-6">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center text-[#DCFCE7] shadow-sm">
                  <Utensils className="w-10 h-10 text-[#DCFCE7]" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-white">Traditional Clay Pot Preparation</h3>
                <p className="text-sm text-[#DCFCE7] max-w-xs mx-auto leading-relaxed">
                  Slow-simmered in earthen pots with garlic, ginger, and berbere spices to preserve aroma and warmth.
                </p>
              </div>

              {/* Stats Bar */}
              <div className="mt-4 pt-6 border-t border-[#166534] grid grid-cols-3 gap-2 text-center">
                {restaurant.about.stats.map((stat, idx) => (
                  <div key={idx} className="bg-[#0B3B24] p-3 rounded-xl border border-[#166534]">
                    <p className="text-base sm:text-lg font-bold text-[#B08D57]">{stat.value}</p>
                    <p className="text-[10px] text-[#DCFCE7] font-medium uppercase mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-semibold border border-[#166534]/20">
              <History className="w-3.5 h-3.5 text-[#14532D]" />
              <span>{restaurant.about.subtitle}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14532D] font-serif tracking-tight leading-tight">
              {restaurant.about.title}
            </h2>

            <p className="text-[#5F6B63] text-base sm:text-lg leading-relaxed font-normal">
              {restaurant.about.content}
            </p>

            {/* Core Pillars */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-left">
                <CheckCircle2 className="w-5 h-5 text-[#14532D] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#17201A] text-sm">Authentic Clay Pot Cooking</h4>
                  <p className="text-xs text-[#5F6B63] mt-0.5">Every serving is prepared individually in earthen pots to ensure boiling freshness.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-left">
                <CheckCircle2 className="w-5 h-5 text-[#14532D] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#17201A] text-sm">Traditional Gursha Culture</h4>
                  <p className="text-xs text-[#5F6B63] mt-0.5">Creating authentic dining experiences centered around hospitality and community.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-left">
                <CheckCircle2 className="w-5 h-5 text-[#14532D] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#17201A] text-sm">Contactless Tabletop QR Convenience</h4>
                  <p className="text-xs text-[#5F6B63] mt-0.5">Instant menu browsing on your personal smartphone at any dining table.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
