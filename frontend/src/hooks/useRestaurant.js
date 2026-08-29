import { useRestaurantContext } from '../context/RestaurantContext';

export const useRestaurant = () => {
  return useRestaurantContext();
};
