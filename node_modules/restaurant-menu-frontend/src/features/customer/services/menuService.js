import { restaurantConfig } from '../../../data/restaurantConfig';

/**
 * Customer Menu Service Layer
 * Abstracts data retrieval so it can be seamlessly switched to live backend API endpoints.
 */
export const menuService = {
  /**
   * Fetch complete restaurant metadata and status
   */
  async getRestaurantInfo() {
    // Simulating light async network delay for realistic experience
    await new Promise((res) => setTimeout(res, 50));
    return {
      name: restaurantConfig.name,
      slug: restaurantConfig.slug,
      tagline: restaurantConfig.tagline,
      description: restaurantConfig.description,
      currency: restaurantConfig.currency,
      rating: restaurantConfig.rating,
      reviewsCount: restaurantConfig.reviewsCount,
      isOpen: true,
      openingHours: '8:00 AM – 10:30 PM',
      location: 'Bole Road, Next to Edna Mall, Addis Ababa',
    };
  },

  /**
   * Fetch menu categories with counts
   */
  async getCategories() {
    await new Promise((res) => setTimeout(res, 50));
    return restaurantConfig.categories;
  },

  /**
   * Fetch all menu items or filter by category/search/dietary
   */
  async getMenuItems({ category = 'ALL', search = '', fastingOnly = false, popularOnly = false } = {}) {
    await new Promise((res) => setTimeout(res, 80));

    return restaurantConfig.featuredItems.filter((item) => {
      const matchesCategory =
        category === 'ALL' || item.category === category || item.categorySlug === category;
      const matchesSearch =
        !search ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());
      const matchesFasting = !fastingOnly || item.isVegan;
      const matchesPopular = !popularOnly || item.popular;

      return matchesCategory && matchesSearch && matchesFasting && matchesPopular;
    });
  },

  /**
   * Fetch single menu item details for modal / deep-linking
   */
  async getMenuItemById(itemId) {
    await new Promise((res) => setTimeout(res, 40));
    return restaurantConfig.featuredItems.find((i) => i.id === itemId) || null;
  },

  /**
   * Fetch popular / chef's choice items for top highlight section
   */
  async getPopularItems() {
    await new Promise((res) => setTimeout(res, 50));
    return restaurantConfig.featuredItems.filter((i) => i.popular);
  },
};
