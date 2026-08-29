import React from 'react';
import { Users } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const EmployeesPage = () => {
  const features = [
    { title: 'Role-Based Access Control', desc: 'Granular permissions per employee role' },
    { title: 'Staff Profiles', desc: 'Contact information, emergency contacts, and active status' },
    { title: 'Shift Logs & Activity', desc: 'Track employee logins, table service assignments, and activity history' },
  ];

  return (
    <PlaceholderPage
      title="Employee & Staff Management"
      subtitle="Manage restaurant workforce, assign operational roles (Manager, Waiter, Cashier, Kitchen Staff), and handle shift permissions."
      category="Staff & Roles"
      icon={Users}
      phase="Phase 1"
      features={features}
    />
  );
};

export default EmployeesPage;
