import React, { useState } from 'react';
import { SearchIcon, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { SERVICE_CATEGORIES, CITIES } from '../../config/constants';

const HeroSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/services?query=${searchQuery}`);
  };

  return (
    <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10" />
      </div>
      
      <div className="container-custom relative py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              <span className="block">Expert Home Services</span>
              <span className="block text-secondary-300">At Your Doorstep</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-100 max-w-lg">
              Book trusted professionals for 100+ services including cleaning, repairs, beauty treatments, and more.
            </p>
            
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <SearchIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for a service..."
                  className="w-full pl-10 py-2.5 pr-3 bg-white rounded-lg text-gray-800 focus:ring-2 focus:ring-secondary-300 focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="relative sm:w-40">
                <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <select
                  className="w-full pl-10 py-2.5 pr-3 bg-white rounded-lg text-gray-800 focus:ring-2 focus:ring-secondary-300 focus:outline-none appearance-none"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  {CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              
              <button
                type="submit"
                className="btn-secondary py-2.5"
              >
                Search
              </button>
            </form>
            
            <div className="pt-2">
              <p className="text-gray-200 mb-2">Popular Services:</p>
              <div className="flex flex-wrap gap-2">
                {SERVICE_CATEGORIES.slice(0, 5).map(category => (
                  <button
                    key={category.id}
                    className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-sm text-white transition-colors"
                    onClick={() => navigate(`/services/${category.id}`)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
          
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img 
              src="https://images.pexels.com/photos/4482900/pexels-photo-4482900.jpeg"
              alt="Professional home services" 
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </motion.div>
        </div>
      </div>
      
      <div className="bg-white py-4 shadow-md">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center md:justify-between gap-4 text-center md:text-left">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-gray-900">100% Verified Experts</p>
                <p className="text-sm text-gray-600">Background verified professionals</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-gray-900">On-Time Service</p>
                <p className="text-sm text-gray-600">Punctual and reliable</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-gray-900">Affordable Prices</p>
                <p className="text-sm text-gray-600">Transparent pricing, no hidden charges</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;