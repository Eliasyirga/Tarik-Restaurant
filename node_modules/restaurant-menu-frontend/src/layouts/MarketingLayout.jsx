import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';

/**
 * MarketingLayout – wraps all official restaurant website pages.
 * Provides the restaurant Navbar + Footer while the page content renders
 * in between via <Outlet />.
 */
const MarketingLayout = () => {
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17201A] font-sans selection:bg-[#14532D] selection:text-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MarketingLayout;
