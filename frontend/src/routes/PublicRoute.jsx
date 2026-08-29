import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';

const PublicRoute = () => {
  const { isAuthenticated, user, loading } = useAuthContext();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    if (user?.role === 'SUPER_ADMIN') {
      return <Navigate to={ROUTES.SUPER_ADMIN.DASHBOARD} replace />;
    }
    return <Navigate to={ROUTES.ADMIN.DASHBOARD} replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
