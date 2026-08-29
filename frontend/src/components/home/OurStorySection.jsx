import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Quote } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import storyImg from '../../assets/images/story_interior.jpg';

const OurStorySection = () => {
  return (
    <section className="py-24 bg-[#FAFAF7] text-[#17201A] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Story Editorial Content (7 Columns) */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
              <BookOpen className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Our Story & Heritage</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3B24] tracking-tight leading-tight">
              Rooted in Family, <br />
              <span className="text-[#14532D]">Inspired by Tradition</span>
            </h2>

            <p className="text-base text-[#5F6B63] leading-relaxed">
              Tarik Shiro was born out of a simple passion: to honor the depth and richness of authentic Ethiopian home cooking and share it with the world.
            </p>

            <p className="text-sm text-[#5F6B63] leading-relaxed">
              Shiro is not merely a dish — in Ethiopia, it is a symbol of unity, sustenance, and comfort. From the bustling morning markets selecting sun-cured chilies to the patient slow-simmering of chickpea flour in heavy clay pots, every pot of Shiro tells a story of patience, love, and community.
            </p>

            {/* Pullquote */}
            <div className="p-5 rounded-2xl bg-white border-l-4 border-[#14532D] border-slate-200 shadow-sm space-y-2">
              <Quote className="w-5 h-5 text-[#B08D57]" />
              <p className="text-sm font-serif italic text-[#17201A]">
                "Food is best enjoyed when broken by hand, shared from one mesob, and celebrated with people you cherish."
              </p>
              <span className="text-xs font-bold text-[#5F6B63] block">
                — Tarik Shiro Founders
              </span>
            </div>

            {/* Statistics / Milestones */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                <p className="text-2xl font-serif font-bold text-[#14532D]">100%</p>
                <p className="text-[11px] text-[#5F6B63] font-semibold mt-0.5">Teff Grain Injera</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                <p className="text-2xl font-serif font-bold text-[#14532D]">35+</p>
                <p className="text-[11px] text-[#5F6B63] font-semibold mt-0.5">Traditional Spices</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                <p className="text-2xl font-serif font-bold text-[#14532D]">12k+</p>
                <p className="text-[11px] text-[#5F6B63] font-semibold mt-0.5">Happy Guests Served</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to={ROUTES.ABOUT}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-sm transition duration-150"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Interior / Restaurant Atmosphere Photo (5 Columns) */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white">
              <img
                src={storyImg}
                alt="Traditional Ethiopian restaurant dining atmosphere at Tarik Shiro"
                className="w-full h-[460px] object-cover object-center transform hover:scale-105 transition duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#B08D57]">The Dining Hall</p>
                  <p className="text-sm font-serif font-semibold">Hand-crafted woven mesob tables & clay pottery</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurStorySection;
