export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    REFRESH: '/auth/refresh-token',
  },
  RESTAURANTS: {
    MINE: '/restaurants/mine',
    UPDATE_LOGO: '/restaurants/mine/logo',
  },
  CATEGORIES: (restaurantId) => `/restaurants/${restaurantId}/categories`,
  MENU_ITEMS: (restaurantId) => `/restaurants/${restaurantId}/menu-items`,
  QR_CODES: (restaurantId) => `/restaurants/${restaurantId}/qr-codes`,
  UPLOADS: '/uploads/image',
  SUPER_ADMIN: {
    STATS: '/admin/stats',
    RESTAURANTS: '/admin/restaurants',
    USERS: '/admin/users',
  },
  PUBLIC: {
    RESTAURANT: (slug) => `/public/restaurants/${slug}`,
    MENU: (slug) => `/public/restaurants/${slug}/menu`,
    SEARCH: (slug) => `/public/restaurants/${slug}/search`,
  },
};
