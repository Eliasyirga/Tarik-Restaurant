import React, { createContext, useContext, useState } from 'react';

const RestaurantContext = createContext(null);

export const RestaurantProvider = ({ children }) => {
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <RestaurantContext.Provider value={{ restaurant, setRestaurant, loading, setLoading }}>
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurantContext = () => useContext(RestaurantContext);
