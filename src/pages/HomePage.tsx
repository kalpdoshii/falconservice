import React, { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import PopularServices from '../components/home/PopularServices';
import HowItWorks from '../components/home/HowItWorks';
import AppDownload from '../components/home/AppDownload';

const HomePage: React.FC = () => {
  useEffect(() => {
    // Update page title
    document.title = 'Falcon Service - Professional Home Services';
    
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <HeroSection />
      <PopularServices />
      <HowItWorks />
      <AppDownload />
    </div>
  );
};

export default HomePage;