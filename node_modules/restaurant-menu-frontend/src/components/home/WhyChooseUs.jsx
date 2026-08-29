import React from 'react';
import { Leaf, Utensils, Clock, Heart, Award } from 'lucide-react';

const iconMap = {
  Leaf: Leaf,
  Utensils: Utensils,
  Clock: Clock,
  Heart: Heart,
};

const WhyChooseUs = ({ features }) => {
  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-semibold mb-3 border border-[#166534]/20">
            <Award className="w-3.5 h-3.5 text-[#14532D]" />
            <span>Our Commitment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#14532D] font-serif tracking-tight">
            Why Choose Tarik Shiro
          </h2>
          <p className="text-[#5F6B63] text-sm sm:text-base mt-2">
            Every dish is made with passion, quality ingredients, and respect for tradition.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || Utensils;
            return (
              <div
                key={index}
                className="bg-[#FAFAF7] rounded-2xl p-7 border border-slate-200 hover:border-[#14532D] transition-all duration-200 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white flex items-center justify-center mb-5 transition duration-200 shadow-sm">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5F6B63] mt-2.5 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
