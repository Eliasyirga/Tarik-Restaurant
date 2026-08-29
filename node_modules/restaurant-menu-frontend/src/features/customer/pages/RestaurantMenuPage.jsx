import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useCustomerCart } from '../context/CustomerCartContext';
import { menuService } from '../services/menuService';

// Modular Customer Menu Components
import RestaurantInfo from '../components/RestaurantInfo';
import MenuHero from '../components/MenuHero';
import MenuSearch from '../components/MenuSearch';
import CategoryNavigation from '../components/CategoryNavigation';
import MenuFilters from '../components/MenuFilters';
import FeaturedItems from '../components/FeaturedItems';
import FoodGrid from '../components/FoodGrid';
import FoodDetailsModal from '../components/FoodDetailsModal';
import FloatingCart from '../components/FloatingCart';
import CartDrawer from '../components/CartDrawer';
import EmptyState from '../components/EmptyState';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';
import Toast from '../components/Toast';

const RestaurantMenuPage = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const tableParam = searchParams.get('table');

  const { setTableNumber } = useCustomerCart();

  // State
  const [restaurant, setRestaurant] = useState(null);
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [popularItems, setPopularItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter, Sort & Search State
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [fastingOnly, setFastingOnly] = useState(false);
  const [popularOnly, setPopularOnly] = useState(false);
  const [selectedSpice, setSelectedSpice] = useState('ALL');
  const [sortBy, setSortBy] = useState('default');

  // UI Drawer & Modal State
  const [activeItem, setActiveItem] = useState(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // 1. Auto-detect table number from QR URL param (?table=12)
  useEffect(() => {
    if (tableParam) {
      setTableNumber(tableParam);
    }
  }, [tableParam, setTableNumber]);

  // 2. Fetch Initial Menu Data via Service Layer
  const loadMenuData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [restInfo, cats, items, popular] = await Promise.all([
        menuService.getRestaurantInfo(),
        menuService.getCategories(),
        menuService.getMenuItems(),
        menuService.getPopularItems(),
      ]);
      setRestaurant(restInfo);
      setCategories(cats);
      setMenuItems(items);
      setPopularItems(popular);
    } catch (err) {
      console.error('Failed to load menu', err);
      setError('Unable to load our authentic menu at this time.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMenuData();
  }, [loadMenuData]);

  // Reset Filters Function
  const handleResetFilters = useCallback(() => {
    setSelectedCategory('ALL');
    setSearchQuery('');
    setFastingOnly(false);
    setPopularOnly(false);
    setSelectedSpice('ALL');
    setSortBy('default');
  }, []);

  // Compute Active Filter Count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'ALL') count++;
    if (fastingOnly) count++;
    if (popularOnly) count++;
    if (selectedSpice !== 'ALL') count++;
    if (sortBy !== 'default') count++;
    return count;
  }, [selectedCategory, fastingOnly, popularOnly, selectedSpice, sortBy]);

  // 3. Computed Filtered & Sorted Menu Items
  const filteredAndSortedItems = useMemo(() => {
    let result = menuItems.filter((item) => {
      // Category Match
      const matchesCategory =
        selectedCategory === 'ALL' ||
        item.category === selectedCategory ||
        item.categorySlug === selectedCategory;

      // Search Match
      const matchesSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Dietary / Fasting Match
      const matchesFasting = !fastingOnly || item.isVegan;

      // Popular Match
      const matchesPopular = !popularOnly || item.popular;

      // Spice Match
      const matchesSpice =
        selectedSpice === 'ALL' ||
        (item.spiceLevel && item.spiceLevel.toLowerCase() === selectedSpice.toLowerCase());

      return matchesCategory && matchesSearch && matchesFasting && matchesPopular && matchesSpice;
    });

    // Sorting
    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'prep-time') {
      result = [...result].sort((a, b) => {
        const aTime = parseInt(a.prepTime) || 10;
        const bTime = parseInt(b.prepTime) || 10;
        return aTime - bTime;
      });
    }

    return result;
  }, [menuItems, selectedCategory, searchQuery, fastingOnly, popularOnly, selectedSpice, sortBy]);

  const isFilteringActive = Boolean(
    searchQuery || fastingOnly || popularOnly || selectedSpice !== 'ALL' || selectedCategory !== 'ALL' || sortBy !== 'default'
  );

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17201A] pb-32">
      
      {/* Toast Feedback */}
      <Toast />

      {/* Loading State */}
      {loading && <LoadingSkeleton />}

      {/* Error State */}
      {!loading && error && (
        <ErrorState onRetry={loadMenuData} message={error} />
      )}

      {/* Loaded Content */}
      {!loading && !error && restaurant && (
        <>
          {/* 1. Compact Info & Status Bar */}
          <RestaurantInfo restaurant={restaurant} />

          {/* 2. Slim Announcement */}
          <MenuHero />

          {/* 3. Search & Mobile Filter Button */}
          <MenuSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            activeFilterCount={activeFilterCount}
          />

          {/* 4. Horizontal Category Scroll on Mobile & Tablet */}
          <div className="lg:hidden">
            <CategoryNavigation
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              totalItemsCount={menuItems.length}
            />
          </div>

          {/* 5. Main Content Area with Fixed/Sticky Desktop Sidebar */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="flex items-start gap-8 relative">

              {/* Fixed / Sticky Desktop Sidebar */}
              <MenuFilters
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                fastingOnly={fastingOnly}
                setFastingOnly={setFastingOnly}
                popularOnly={popularOnly}
                setPopularOnly={setPopularOnly}
                selectedSpice={selectedSpice}
                setSelectedSpice={setSelectedSpice}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onResetFilters={handleResetFilters}
                isMobileOpen={mobileFiltersOpen}
                onCloseMobile={() => setMobileFiltersOpen(false)}
              />

              {/* Main Menu Grid Column (Scrolls independently while sidebar stays fixed in view) */}
              <div className="flex-1 min-w-0 space-y-8">

                {/* Popular Today Section */}
                {!isFilteringActive && popularItems.length > 0 && (
                  <FeaturedItems
                    items={popularItems}
                    onOpenDetails={setActiveItem}
                    currency={restaurant.currency}
                  />
                )}

                {/* Full Menu Grid or Empty State */}
                {filteredAndSortedItems.length === 0 ? (
                  <EmptyState
                    type={searchQuery ? 'search' : 'category'}
                    onReset={handleResetFilters}
                  />
                ) : (
                  <FoodGrid
                    items={filteredAndSortedItems}
                    selectedCategory={selectedCategory}
                    onOpenDetails={setActiveItem}
                    currency={restaurant.currency}
                  />
                )}

              </div>

            </div>
          </div>

          {/* 6. Floating Cart Bar */}
          <FloatingCart onOpenDrawer={() => setCartDrawerOpen(true)} />

          {/* 7. Slide-Out Quick Cart Drawer */}
          <CartDrawer
            isOpen={cartDrawerOpen}
            onClose={() => setCartDrawerOpen(false)}
          />

          {/* 8. Food Customization & Detail Modal */}
          {activeItem && (
            <FoodDetailsModal
              item={activeItem}
              onClose={() => setActiveItem(null)}
              currency={restaurant.currency}
            />
          )}
        </>
      )}

    </div>
  );
};

export default RestaurantMenuPage;
