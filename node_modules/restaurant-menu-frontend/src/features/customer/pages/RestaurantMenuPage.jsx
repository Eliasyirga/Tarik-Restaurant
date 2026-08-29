import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { restaurantConfig } from '../../../data/restaurantConfig';
import { useCustomerCart } from '../context/CustomerCartContext';

import CustomerHero from '../components/CustomerHero';
import MenuSearch from '../components/MenuSearch';
import CategoryNavigation from '../components/CategoryNavigation';
import FoodCard from '../components/FoodCard';
import FoodDetailsModal from '../components/FoodDetailsModal';
import CartBar from '../components/CartBar';
import { Flame, Search } from 'lucide-react';

const RestaurantMenuPage = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const tableParam = searchParams.get('table');

  const { setTableNumber } = useCustomerCart();

  // Auto-detect table from QR URL param
  useEffect(() => {
    if (tableParam) {
      setTableNumber(tableParam);
    }
  }, [tableParam]);

  const restaurant = restaurantConfig;

  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [fastingOnly, setFastingOnly] = useState(false);
  const [activeItem, setActiveItem] = useState(null);

  // Filtered menu items
  const filteredItems = restaurant.featuredItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFasting = !fastingOnly || item.tag === '100% Vegan';
    return matchesCategory && matchesSearch && matchesFasting;
  });

  // Popular items (first 2 shown as "Popular Today")
  const popularItems = restaurant.featuredItems.slice(0, 2);

  return (
    <>
      {/* Restaurant Hero Banner */}
      <CustomerHero restaurant={restaurant} />

      {/* Search + Dietary Filter */}
      <MenuSearch
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        fastingOnly={fastingOnly}
        setFastingOnly={setFastingOnly}
      />

      {/* Category Tabs */}
      <CategoryNavigation
        categories={restaurant.categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        totalItemsCount={restaurant.featuredItems.length}
      />

      {/* Page Content */}
      <div className="p-4 space-y-8 pb-28">

        {/* Popular Today Section (only when no filter/search active) */}
        {selectedCategory === 'ALL' && !searchQuery && !fastingOnly && (
          <section className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <Flame className="w-4 h-4 text-[#B08D57]" />
              <h2 className="text-sm font-bold text-[#14532D] font-serif">Popular Today</h2>
            </div>
            <div className="space-y-3">
              {popularItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onOpenDetails={setActiveItem}
                  currency={restaurant.currency}
                />
              ))}
            </div>
          </section>
        )}

        {/* Full Menu Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-bold text-[#14532D] font-serif">
              {selectedCategory === 'ALL' ? 'Full Menu' : selectedCategory}
            </h2>
            <span className="text-xs text-[#5F6B63]">{filteredItems.length} dishes</span>
          </div>

          {filteredItems.length === 0 ? (
            <div className="py-16 bg-white rounded-2xl border border-slate-200 flex flex-col items-center gap-3 text-center px-6">
              <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-[#14532D] font-serif">No dishes found</h3>
              <p className="text-xs text-[#5F6B63]">
                Try a different search term, category, or clear your filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSearchQuery('');
                  setFastingOnly(false);
                }}
                className="mt-2 px-5 py-2 bg-[#14532D] text-white text-xs font-semibold rounded-xl"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onOpenDetails={setActiveItem}
                  currency={restaurant.currency}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Floating Cart Bar */}
      <CartBar />

      {/* Food Detail Modal */}
      {activeItem && (
        <FoodDetailsModal
          item={activeItem}
          onClose={() => setActiveItem(null)}
          currency={restaurant.currency}
        />
      )}
    </>
  );
};

export default RestaurantMenuPage;
