import React from 'react';
import { Calendar } from 'lucide-react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';

const ReservationsPage = () => {
  const features = [
    { title: 'Reservation Calendar', desc: 'Daily, weekly, and monthly booking schedules' },
    { title: 'Table Allocation', desc: 'Auto-assign optimal tables based on guest party count' },
    { title: 'SMS/Email Reminders', desc: 'Automated booking confirmations and arrival alerts' },
  ];

  return (
    <PlaceholderPage
      title="Table Reservations & Booking"
      subtitle="Manage dining reservations, guest party sizes, arrival schedules, and table assignments."
      category="Front of House"
      icon={Calendar}
      phase="Phase 6"
      features={features}
    />
  );
};

export default ReservationsPage;
