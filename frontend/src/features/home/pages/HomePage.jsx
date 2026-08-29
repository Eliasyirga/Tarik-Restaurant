import React from 'react';
import Navbar from '../../../components/home/Navbar';
import Hero from '../../../components/home/Hero';
import ValueSection from '../../../components/home/ValueSection';
import CustomerOrderingSection from '../../../components/home/CustomerOrderingSection';
import ConnectedEcosystemSection from '../../../components/home/ConnectedEcosystemSection';
import FeaturesSection from '../../../components/home/FeaturesSection';
import DashboardPreview from '../../../components/home/DashboardPreview';
import MenuManagementSection from '../../../components/home/MenuManagementSection';
import OperationsSection from '../../../components/home/OperationsSection';
import InventorySection from '../../../components/home/InventorySection';
import AnalyticsSection from '../../../components/home/AnalyticsSection';
import TeamSection from '../../../components/home/TeamSection';
import QRMenuSection from '../../../components/home/QRMenuSection';
import HowItWorks from '../../../components/home/HowItWorks';
import BenefitsSection from '../../../components/home/BenefitsSection';
import FinalCTA from '../../../components/home/FinalCTA';
import Footer from '../../../components/home/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17201A] font-sans selection:bg-[#14532D] selection:text-white">
      {/* 1. SaaS Navigation Bar */}
      <Navbar />

      <main>
        {/* 2. Platform Hero: Run Your Restaurant. Serve Your Customers. */}
        <Hero />

        {/* 3. Centralized Value Statement */}
        <ValueSection />

        {/* 4. Customer Ordering Experience & Zero-Registration Benefit */}
        <CustomerOrderingSection />

        {/* 5. Connected Restaurant Ecosystem Flow */}
        <ConnectedEcosystemSection />

        {/* 6. 12-Module ERP Feature Grid */}
        <FeaturesSection />

        {/* 7. Live Operations Dashboard Overview */}
        <DashboardPreview />

        {/* 8. Dedicated Menu Management Section */}
        <MenuManagementSection />

        {/* 9. Interconnected Operations (Front -> Kitchen -> Management) */}
        <OperationsSection />

        {/* 10. Raw Inventory & Supplier Purchasing Section */}
        <InventorySection />

        {/* 11. Sales Trends & Financial Analytics */}
        <AnalyticsSection />

        {/* 12. Multi-User Team Roles & RBAC Permissions */}
        <TeamSection />

        {/* 13. Tabletop QR Touchpoint (5-Step Flow) */}
        <QRMenuSection />

        {/* 14. 3-Step Setup & How It Works */}
        <HowItWorks />

        {/* 15. Core Business Benefits Grid */}
        <BenefitsSection />

        {/* 16. Final Call to Action */}
        <FinalCTA />
      </main>

      {/* 17. Comprehensive SaaS Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
