import React from 'react';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { RestaurantProvider } from './context/RestaurantContext';

function App() {
  return (
    <AuthProvider>
      <RestaurantProvider>
        <AppRoutes />
      </RestaurantProvider>
    </AuthProvider>
  );
}

export default App;
