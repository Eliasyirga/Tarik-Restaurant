import React from 'react';
import { Star, Sparkles, Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Bethlehem Tessema',
    role: 'Regular Guest',
    comment:
      'The Tegabino Shiro here reminds me of my grandmother’s cooking in Gondar. The flavor depth, the authentic clay pot sizzle, and the 100% pure teff injera are simply unmatched in the city.',
    rating: 5,
    date: 'February 2026',
  },
  {
    name: 'Samuel Yohannes',
    role: 'Food Enthusiast',
    comment:
      'A true gem. The Beyaynetu platter has a wonderful variety of fresh, flavorful fasting stews. Staff is extremely polite and the traditional coffee ceremony after dinner completed our experience.',
    rating: 5,
    date: 'January 2026',
  },
  {
    name: 'Marcus Vance',
    role: 'Visiting Traveler',
    comment:
      'My first experience with Ethiopian food, and Tarik Shiro set the bar impossibly high. Warm welcoming atmosphere, delicious spiced dishes, and ordering online for takeout was completely frictionless.',
    rating: 5,
    date: 'January 2026',
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-white text-[#17201A] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Guest Impressions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3B24] tracking-tight">
            Words From Our <br />
            <span className="text-[#14532D]">Valued Guests</span>
          </h2>

          <p className="text-sm sm:text-base text-[#5F6B63] leading-relaxed">
            Honest feedback and cherished memories shared by those who have gathered at our tables.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="bg-[#FAFAF7] rounded-2xl border border-slate-200 p-7 flex flex-col justify-between space-y-5 hover:border-[#14532D]/40 transition-colors shadow-sm"
            >
              <div className="space-y-4">
                {/* Rating Stars (Lucide Icons, No Emojis) */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#B08D57]" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#B08D57] text-[#B08D57]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#5F6B63]">{review.date}</span>
                </div>

                <Quote className="w-6 h-6 text-[#14532D]/30" />

                <p className="text-xs sm:text-sm text-[#17201A] leading-relaxed font-normal">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#14532D] text-white flex items-center justify-center font-serif font-bold text-xs">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-serif font-bold text-[#0B3B24]">{review.name}</h4>
                  <p className="text-[10px] text-[#5F6B63]">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
