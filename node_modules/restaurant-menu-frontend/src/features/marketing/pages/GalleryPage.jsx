import React, { useState } from 'react';
import { Camera, Sparkles } from 'lucide-react';
import heroImg from '../../../assets/images/hero_restaurant.jpg';
import welcomeImg from '../../../assets/images/welcome_food.jpg';
import storyImg from '../../../assets/images/story_interior.jpg';
import beyaynetuImg from '../../../assets/images/gallery_beyaynetu.jpg';

const GALLERY_DATA = [
  {
    id: 1,
    title: 'Warm Candlelit Dining Hall',
    category: 'Interior & Atmosphere',
    categoryKey: 'interior',
    image: heroImg,
    description: 'Intimate ambiance with traditional wooden tables and woven art.',
  },
  {
    id: 2,
    title: 'Freshly Simmered Tegabino Shiro',
    category: 'Food Specialties',
    categoryKey: 'food',
    image: welcomeImg,
    description: 'Bubbling hot clay pot stew garnished with fresh herbs and spiced butter.',
  },
  {
    id: 3,
    title: 'Mesob Hall & Coffee Corner',
    category: 'Interior & Atmosphere',
    categoryKey: 'interior',
    image: storyImg,
    description: 'Traditional Ethiopian seating with handcrafted straw basket tables.',
  },
  {
    id: 4,
    title: 'Royal Beyaynetu Vegan Platter',
    category: 'Food Specialties',
    categoryKey: 'food',
    image: beyaynetuImg,
    description: 'A colorful celebration of fasting vegetable stews, lentils, and fresh greens.',
  },
  {
    id: 5,
    title: 'Communal Dining & Feasts',
    category: 'Dining Experience',
    categoryKey: 'experience',
    image: heroImg,
    description: 'Gathering with friends and loved ones for authentic shared meals.',
  },
  {
    id: 6,
    title: 'Clay Pot Culinary Heritage',
    category: 'Food Specialties',
    categoryKey: 'food',
    image: welcomeImg,
    description: 'Traditional earthenware cookware preserving ancient flavor profiles.',
  },
];

const FILTER_TABS = [
  { key: 'all', label: 'All Photos' },
  { key: 'food', label: 'Food & Dishes' },
  { key: 'interior', label: 'Interior & Decor' },
  { key: 'experience', label: 'Dining Experience' },
];

const GalleryPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.categoryKey === activeFilter);

  return (
    <div className="pt-28 pb-20 bg-[#FAFAF7]">
      
      {/* Header */}
      <div className="bg-[#0B3B24] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#166534]">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14532D] text-[#DCFCE7] text-xs font-bold border border-[#166534]">
            <Camera className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Photography Gallery</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            The Tarik Shiro Gallery
          </h1>
          <p className="text-sm sm:text-base text-[#DCFCE7]/80 max-w-xl mx-auto">
            Explore glimpses of our delicious dishes, traditional architecture, and vibrant atmosphere.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8">
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition duration-150 ${
                activeFilter === tab.key
                  ? 'bg-[#14532D] text-white shadow-sm'
                  : 'bg-white text-[#5F6B63] hover:text-[#17201A] border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col"
            >
              <div className="h-64 overflow-hidden relative bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#0B3B24]/90 text-[#DCFCE7] text-[10px] font-bold uppercase tracking-wider rounded-md backdrop-blur-sm border border-[#166534]">
                  {item.category}
                </span>
              </div>
              <div className="p-5 space-y-1.5 flex-1">
                <h3 className="text-base font-serif font-bold text-[#0B3B24]">{item.title}</h3>
                <p className="text-xs text-[#5F6B63] leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default GalleryPage;
