import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import welcomeImg from '../../assets/images/welcome_food.jpg';
import beyaynetuImg from '../../assets/images/gallery_beyaynetu.jpg';
import heroImg from '../../assets/images/hero_restaurant.jpg';

const FEATURED_DISHES = [
  {
    id: 'shiro-tegabino',
    name: 'Special Tegabino Shiro',
    category: 'Traditional Classics',
    description: 'A rich and velvety chickpea stew simmered slowly in a sizzling earthen pot with spiced clarified butter and organic herbs.',
    price: '180 ETB',
    badge: "Chef's Choice",
    image: welcomeImg,
  },
  {
    id: 'beyaynetu-fasting',
    name: 'Royal Beyaynetu Platter',
    category: 'Vegan / Fasting Special',
    description: 'A vibrant spread of yellow split peas, spicy red lentils, collard greens, beetroot, and cabbage over fresh teff injera.',
    price: '240 ETB',
    badge: 'Popular',
    image: beyaynetuImg,
  },
  {
    id: 'special-beef-tibs',
    name: 'Sizzling Shekla Tibs',
    category: 'Meat Specialties',
    description: 'Tender prime beef cubes sautéed with onions, rosemary, garlic, and sliced jalapeño peppers, served over charcoal clay plate.',
    price: '320 ETB',
    badge: 'House Favorite',
    image: heroImg,
  },
  {
    id: 'shiro-bozena',
    name: 'Shiro Bozena',
    category: 'Traditional Classics',
    description: 'Traditional slow-cooked shiro infused with minced lean beef and infused with seasoned Ethiopian butter (Niter Kibbeh).',
    price: '220 ETB',
    badge: 'Authentic',
    image: welcomeImg,
  },
];

const FeaturedMenuSection = () => {
  return (
    <section className="py-24 bg-white text-[#17201A] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold border border-[#166534]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Discover Our Favorites</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3B24] tracking-tight">
            Crafted with Tradition, <br />
            <span className="text-[#14532D]">Served with Heart</span>
          </h2>
          <p className="text-sm sm:text-base text-[#5F6B63] leading-relaxed">
            Every recipe is passed down through generations, honoring the genuine spices and techniques of Ethiopian culinary culture.
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_DISHES.map((dish) => (
            <div
              key={dish.id}
              className="bg-[#FAFAF7] rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              {/* Dish Image */}
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#0B3B24]/90 text-[#DCFCE7] text-[10px] font-bold uppercase tracking-wider rounded-md backdrop-blur-sm border border-[#166534]">
                  {dish.badge}
                </span>
                <span className="absolute bottom-3 right-3 px-3 py-1 bg-[#14532D] text-white text-xs font-serif font-bold rounded-lg shadow-sm">
                  {dish.price}
                </span>
              </div>

              {/* Dish Info */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-[#B08D57] uppercase tracking-wider block">
                    {dish.category}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-[#0B3B24] group-hover:text-[#14532D] transition">
                    {dish.name}
                  </h3>
                  <p className="text-xs text-[#5F6B63] leading-relaxed line-clamp-3">
                    {dish.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
                  <Link
                    to={ROUTES.CUSTOMER.MENU}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14532D] hover:text-[#0B3B24] transition group/btn"
                  >
                    <span>Order Dish</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to={ROUTES.CUSTOMER.MENU}
                    className="p-2 rounded-xl bg-[#DCFCE7] text-[#14532D] hover:bg-[#14532D] hover:text-white transition shadow-sm"
                    aria-label={`Order ${dish.name}`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA to Full Menu */}
        <div className="mt-14 text-center">
          <Link
            to={ROUTES.CUSTOMER.MENU}
            id="featured-explore-full-menu-btn"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#14532D] hover:bg-[#0B3B24] text-white text-sm font-bold rounded-xl shadow-md transition duration-150"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedMenuSection;
