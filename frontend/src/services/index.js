import apiClient from '../config/api';
import { API_ENDPOINTS } from '../constants/apiEndpoints';

export const authService = {
  login: async (credentials) => apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials),
  register: async (userData) => apiClient.post(API_ENDPOINTS.AUTH.REGISTER, userData),
  getMe: async () => apiClient.get(API_ENDPOINTS.AUTH.ME),
};

export const restaurantService = {
  getMyRestaurant: async () => apiClient.get(API_ENDPOINTS.RESTAURANTS.MINE),
  updateMyRestaurant: async (data) => apiClient.put(API_ENDPOINTS.RESTAURANTS.MINE, data),
};

export const categoryService = {
  getByRestaurant: async (restaurantId) => apiClient.get(API_ENDPOINTS.CATEGORIES(restaurantId)),
};

export const menuItemService = {
  getByRestaurant: async (restaurantId, params) => apiClient.get(API_ENDPOINTS.MENU_ITEMS(restaurantId), { params }),
};

export const qrService = {
  generate: async (restaurantId, data) => apiClient.post(`${API_ENDPOINTS.QR_CODES(restaurantId)}/generate`, data),
};

export const publicMenuService = {
  getMenuBySlug: async (slug) => apiClient.get(API_ENDPOINTS.PUBLIC.MENU(slug)),
  getRestaurantBySlug: async (slug) => apiClient.get(API_ENDPOINTS.PUBLIC.RESTAURANT(slug)),
};
