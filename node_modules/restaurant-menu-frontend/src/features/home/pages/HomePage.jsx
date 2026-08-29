import React from 'react';
import Hero from '../../../components/home/Hero';
import WelcomeSection from '../../../components/home/WelcomeSection';
import FeaturedMenuSection from '../../../components/home/FeaturedMenuSection';
import ExperienceSection from '../../../components/home/ExperienceSection';
import OurStorySection from '../../../components/home/OurStorySection';
import ServicesSection from '../../../components/home/ServicesSection';
import OnlineOrderingSection from '../../../components/home/OnlineOrderingSection';
import QRSection from '../../../components/home/QRSection';
import GallerySection from '../../../components/home/GallerySection';
import TestimonialsSection from '../../../components/home/TestimonialsSection';
import ReservationCTASection from '../../../components/home/ReservationCTASection';
import ContactSection from '../../../components/home/ContactSection';

/**
 * HomePage – Official Public-Facing Website for Tarik Shiro Restaurant.
 * Designed with rich aesthetics: dark green branding, authentic photography,
 * clean typography, zero gradients, zero emojis.
 */
const HomePage = () => {
  return (
    <>
      {/* 1. Hero: Authentic Flavors. Unforgettable Moments. */}
      <Hero />

      {/* 2. Welcome & Philosophy: A Taste Worth Remembering */}
      <WelcomeSection />

      {/* 3. Featured Dishes: Discover Our Favorites */}
      <FeaturedMenuSection />

      {/* 4. Dining Experience: Food, Hospitality, Fresh Ingredients, Atmosphere */}
      <ExperienceSection />

      {/* 5. Our Story: Heritage, Community & Ethiopian Food Culture */}
      <OurStorySection />

      {/* 6. Restaurant Services: Dine In, Takeout, Delivery, Catering */}
      <ServicesSection />

      {/* 7. Online Ordering: Your Favorite Food, Just a Few Taps Away */}
      <OnlineOrderingSection />

      {/* 8. QR Digital Menu: Your Menu, Always Within Reach */}
      <QRSection />

      {/* 9. Photo Gallery: Food, Interior, Experience */}
      <GallerySection />

      {/* 10. Testimonials: Guest Impressions */}
      <TestimonialsSection />

      {/* 11. Reservations Call to Action: Reserve Your Table */}
      <ReservationCTASection />

      {/* 12. Location & Contact: Visit Us in Addis Ababa */}
      <ContactSection />
    </>
  );
};

export default HomePage;
