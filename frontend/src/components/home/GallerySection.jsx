import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Camera } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import heroImg from '../../assets/images/hero_restaurant.jpg';
import welcomeImg from '../../assets/images/welcome_food.jpg';
import storyImg from '../../assets/images/story_interior.jpg';
import beyaynetuImg from '../../assets/images/gallery_beyaynetu.jpg';

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Authentic Candlelit Dining',
    category: 'Dining Experience',
    categoryKey: 'experience',
    image: heroImg,
    span: 'col-span-1 md:col-span-2 row-span-2',
  },
  {
    id: 2,
    title: 'Simmering Tegabino Shiro',
    category: 'Food',
    categoryKey: 'food',
    image: welcomeImg,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 3,
    title: 'Traditional Mesob Dining Hall',
    category: 'Restaurant Interior',
    categoryKey: 'interior',
    image: storyImg,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 4,
    title: 'Colorful Beyaynetu Platter',
    category: 'Food',
    categoryKey: 'food',
    image: beyaynetuImg,
    span: 'col-span-1 md:col-span-2 row-span-1',
  },
];

const CATEGORIES = [
  { key: 'all', label: 'All Photos' },
  { key: 'food', label: 'Food & Dishes' },
  { key: 'interior', label: 'Restaurant Interior' },
  { key: 'experience', label: 'Dining Experience' },
];

const GallerySection = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredItems =
    activeTab === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.categoryKey === activeTab);

  return (
    <section className="py-24 bg-[#FAFAF7] text-[#17201A] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
              <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Visual Journey</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3B24] tracking-tight">
              Moments at <br />
              <span className="text-[#14532D]">Tarik Shiro</span>
            </h2>

            <p className="text-sm text-[#5F6B63] leading-relaxed">
              Step into the warm atmosphere of our restaurant, the vibrant colors of our communal platters, and the handcrafted interior details.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition duration-150 ${
                  activeTab === cat.key
                    ? 'bg-[#14532D] text-white shadow-sm'
                    : 'bg-white text-[#5F6B63] hover:text-[#17201A] border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`group relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#0B3B24]/40 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#B08D57]">
                  {item.category}
                </span>
                <h4 className="text-base font-serif font-bold text-white mt-1">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Gallery Link */}
        <div className="mt-12 text-center">
          <Link
            to={ROUTES.GALLERY}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-300 hover:border-[#14532D] text-[#14532D] text-xs font-bold rounded-xl transition duration-150 shadow-sm"
          >
            <Camera className="w-4 h-4" />
            <span>Explore Full Gallery Archive</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default GallerySection;
