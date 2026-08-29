import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  // Restore authenticated session on application mount
  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = localStorage.getItem('token');
      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const response = await authService.getMe();
        if (response.data && response.data.success) {
          setUser(response.data.data.user);
          setToken(storedToken);
        } else {
          logout();
        }
      } catch (error) {
        console.warn('Session restoration failed:', error.response?.data?.message || error.message);
        logout();
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (credentials) => {
    const response = await authService.login(credentials);
    const { user: loggedInUser, token: authToken } = response.data.data;

    setUser(loggedInUser);
    setToken(authToken);
    localStorage.setItem('token', authToken);
    return loggedInUser;
  };

  const register = async (userData) => {
    const response = await authService.register(userData);
    const { user: registeredUser, token: authToken } = response.data.data;

    setUser(registeredUser);
    setToken(authToken);
    localStorage.setItem('token', authToken);
    return registeredUser;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
