import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { CustomerCartProvider } from '../context/CustomerCartContext';
import CustomerHeader from '../components/CustomerHeader';
import ServiceRequestModal from '../components/ServiceRequestModal';
import { useCustomerCart } from '../context/CustomerCartContext';

// Inner wrapper so it can access context
const CustomerLayoutInner = () => {
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const { tableNumber } = useCustomerCart();

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17201A] font-sans flex flex-col">
      {/* Sticky App-Like Header */}
      <CustomerHeader onOpenServiceModal={() => setServiceModalOpen(true)} />

      {/* Page Content Area */}
      <main className="flex-1 w-full">
        <div className="max-w-xl mx-auto w-full">
          <Outlet />
        </div>
      </main>

      {/* Table Service Modal */}
      {serviceModalOpen && (
        <ServiceRequestModal
          onClose={() => setServiceModalOpen(false)}
          tableNumber={tableNumber}
        />
      )}
    </div>
  );
};

const CustomerLayout = () => (
  <CustomerCartProvider>
    <CustomerLayoutInner />
  </CustomerCartProvider>
);

export default CustomerLayout;
