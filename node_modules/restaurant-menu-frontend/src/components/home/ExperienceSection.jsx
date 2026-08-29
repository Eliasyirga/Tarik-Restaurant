import React from 'react';
import { Utensils, HeartHandshake, Leaf, Sparkles, Flame, Users2 } from 'lucide-react';

const PILLARS = [
  {
    icon: Utensils,
    title: 'Exceptional Food',
    description:
      'Recipes refined over decades using heritage clay pots, time-honored slow-cooking, and hand-selected spices.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm Hospitality',
    description:
      'The traditional Ethiopian spirit of welcoming guests like family, sharing meals around the communal mesob.',
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description:
      'Directly sourced stone-ground legumes, organic teff grain, and pure spiced butter prepared fresh every morning.',
  },
  {
    icon: Flame,
    title: 'Comfortable Atmosphere',
    description:
      'An inviting ambiance combining rustic Ethiopian craftsmanship, warm lighting, and soothing traditional coffee aromas.',
  },
];

const ExperienceSection = () => {
  return (
    <section className="py-24 bg-[#0B3B24] text-white border-b border-[#166534]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14532D] text-[#DCFCE7] text-xs font-bold border border-[#166534]">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>The Tarik Shiro Experience</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white tracking-tight">
            More Than Just a Meal, <br />
            <span className="text-[#DCFCE7]">A Cultural Celebration</span>
          </h2>

          <p className="text-sm sm:text-base text-[#DCFCE7]/80 leading-relaxed max-w-2xl mx-auto">
            Dining in Ethiopia is a shared ritual of joy and community. We have crafted every detail of our restaurant to transport you into the heart of genuine hospitality.
          </p>
        </div>

        {/* 4 Experience Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-[#14532D]/70 rounded-2xl border border-[#166534] p-6 space-y-4 hover:bg-[#14532D] transition-colors duration-200 flex flex-col justify-between"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center text-[#B08D57] shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-serif font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#DCFCE7]/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="w-8 h-0.5 bg-[#B08D57]/60" />
              </div>
            );
          })}
        </div>

        {/* Traditional Coffee Ceremony Callout */}
        <div className="mt-12 bg-[#14532D] rounded-3xl border border-[#166534] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B08D57]">Daily Tradition</span>
            <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">
              Traditional Ethiopian Coffee Ceremony (Buna)
            </h4>
            <p className="text-xs text-[#DCFCE7]/80 max-w-xl">
              Freshly roasted green beans, ground by mortar and pestle, brewed in a clay jebena pot and served with freshly popped popcorn.
            </p>
          </div>
          <div className="flex-shrink-0">
            <span className="px-5 py-2.5 bg-[#0B3B24] border border-[#B08D57]/60 text-[#B08D57] text-xs font-bold rounded-xl shadow-sm block">
              Complimentary on Weekends
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ExperienceSection;
