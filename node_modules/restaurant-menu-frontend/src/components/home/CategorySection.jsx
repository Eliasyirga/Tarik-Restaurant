import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import CategoryCard from './CategoryCard';

const CategorySection = ({ categories, restaurantSlug }) => {
  const menuUrl = `/menu/${restaurantSlug || 'tarik-shiro'}`;

  return (
    <section id="categories" className="py-20 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-semibold mb-3 border border-[#166534]/20">
              <BookOpen className="w-3.5 h-3.5 text-[#14532D]" />
              <span>Menu Selections</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#14532D] font-serif tracking-tight">
              Explore Our Menu
            </h2>
            <p className="text-[#5F6B63] text-sm sm:text-base mt-2 max-w-xl">
              Traditional clay-pot Shiro stews, seasoned beef and lamb classics, wholesome fasting platters, and hot drinks.
            </p>
          </div>

          <Link
            to={menuUrl}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#14532D] hover:text-[#0B3B24] transition self-start md:self-auto"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              restaurantSlug={restaurantSlug}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default CategorySection;
