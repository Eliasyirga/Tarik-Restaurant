import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, Check, ArrowRight, Heart, Award, Users } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import storyImg from '../../../assets/images/story_interior.jpg';
import welcomeImg from '../../../assets/images/welcome_food.jpg';

const AboutPage = () => {
  return (
    <div className="pt-28 pb-20 bg-[#FAFAF7]">
      
      {/* Page Header */}
      <div className="bg-[#0B3B24] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#166534]">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14532D] text-[#DCFCE7] text-xs font-bold border border-[#166534]">
            <BookOpen className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Heritage & Tradition</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            Our Story & Philosophy
          </h1>
          <p className="text-sm sm:text-base text-[#DCFCE7]/80 max-w-xl mx-auto">
            Honoring century-old recipes, stone-ground ingredients, and the sacred ritual of communal dining.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-20">
        
        {/* Story Block 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B08D57]">The Beginning</span>
            <h2 className="text-3xl font-serif font-bold text-[#0B3B24]">
              Born from a Love of True Ethiopian Comfort
            </h2>
            <p className="text-sm text-[#5F6B63] leading-relaxed">
              Tarik Shiro was established with a singular mission: to bring the authentic taste of Ethiopian homestyle Shiro into a refined, welcoming restaurant space. Shiro is the heart and soul of Ethiopian cuisine — a dish that crosses every boundary and unites families across the nation.
            </p>
            <p className="text-sm text-[#5F6B63] leading-relaxed">
              We never cut corners. Our Shiro powder is made from chickpeas roasted over gentle fires, ground with fresh garlic, ginger, and wild mountain herbs.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200">
              <img
                src={storyImg}
                alt="Traditional Ethiopian restaurant setting"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Story Block 2: Our Values */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h3 className="text-2xl font-serif font-bold text-[#0B3B24]">Our Guiding Principles</h3>
            <p className="text-xs text-[#5F6B63]">The standards that shape every plate served at our tables.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#FAFAF7] border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D]">
                <Heart className="w-5 h-5" />
              </div>
              <h4 className="text-base font-serif font-bold text-[#0B3B24]">Authentic Recipes</h4>
              <p className="text-xs text-[#5F6B63] leading-relaxed">
                Strict adherence to classical cooking times, clay earthenware, and regional spice mixtures without modern shortcuts.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAFAF7] border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D]">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-base font-serif font-bold text-[#0B3B24]">100% Pure Teff</h4>
              <p className="text-xs text-[#5F6B63] leading-relaxed">
                Our injera is fermented naturally for three days and prepared purely from organic teff grain for superior taste and nutrition.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAFAF7] border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#14532D]">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-base font-serif font-bold text-[#0B3B24]">Community & Warmth</h4>
              <p className="text-xs text-[#5F6B63] leading-relaxed">
                Creating a hospitable space where friends, colleagues, and travelers break bread together in harmony.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="text-center space-y-4 pt-4">
          <h3 className="text-2xl font-serif font-bold text-[#0B3B24]">Ready to Experience Tarik Shiro?</h3>
          <div className="flex justify-center gap-4">
            <Link
              to={ROUTES.CUSTOMER.MENU}
              className="px-6 py-3 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl transition shadow-sm"
            >
              Explore Our Menu
            </Link>
            <Link
              to={ROUTES.RESERVATIONS}
              className="px-6 py-3 bg-white border border-slate-300 hover:border-[#14532D] text-[#14532D] text-xs font-bold rounded-xl transition"
            >
              Reserve a Table
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AboutPage;
