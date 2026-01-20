import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SERVICE_CATEGORIES } from '../config/constants';
import { Search, Filter, ChevronDown, Star } from 'lucide-react';

interface Service {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  rating: number;
}

// Mock data for services
const MOCK_SERVICES: Service[] = [
  {
    id: 'home-cleaning-1',
    name: 'Full Home Deep Cleaning',
    categoryId: 'home-cleaning',
    description: 'Professional deep cleaning service for your entire home including kitchen, bathrooms, living areas and bedrooms.',
    price: 1999,
    duration: '4-5 hours',
    image: 'https://images.pexels.com/photos/4107108/pexels-photo-4107108.jpeg',
    rating: 4.8
  },
  {
    id: 'home-cleaning-2',
    name: 'Kitchen Cleaning',
    categoryId: 'home-cleaning',
    description: 'Specialized deep cleaning service for kitchen including cabinets, appliances, and countertops.',
    price: 799,
    duration: '1-2 hours',
    image: 'https://images.pexels.com/photos/4107098/pexels-photo-4107098.jpeg',
    rating: 4.7
  },
  {
    id: 'home-cleaning-3',
    name: 'Bathroom Cleaning',
    categoryId: 'home-cleaning',
    description: 'Thorough cleaning of bathrooms including sanitization and deep cleaning of tiles.',
    price: 599,
    duration: '1-2 hours',
    image: 'https://images.pexels.com/photos/4107274/pexels-photo-4107274.jpeg',
    rating: 4.6
  },
  {
    id: 'appliance-repair-1',
    name: 'AC Service & Repair',
    categoryId: 'appliance-repair',
    description: 'Complete AC service including gas refill, filter cleaning and overall maintenance.',
    price: 799,
    duration: '1 hour',
    image: 'https://images.pexels.com/photos/4108771/pexels-photo-4108771.jpeg',
    rating: 4.5
  },
  {
    id: 'appliance-repair-2',
    name: 'Washing Machine Repair',
    categoryId: 'appliance-repair',
    description: 'Fixing all types of washing machine issues with 30-day service guarantee.',
    price: 499,
    duration: '1 hour',
    image: 'https://images.pexels.com/photos/4108718/pexels-photo-4108718.jpeg',
    rating: 4.7
  },
  {
    id: 'beauty-salon-1',
    name: 'Bridal Makeup',
    categoryId: 'beauty-salon',
    description: 'Professional bridal makeup with premium products for your special day.',
    price: 3999,
    duration: '2-3 hours',
    image: 'https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg',
    rating: 4.9
  },
  {
    id: 'beauty-salon-2',
    name: 'Haircut & Styling',
    categoryId: 'beauty-salon',
    description: 'Professional haircut and styling by experienced stylists at your home.',
    price: 599,
    duration: '1 hour',
    image: 'https://images.pexels.com/photos/3993369/pexels-photo-3993369.jpeg',
    rating: 4.6
  }
];

const ServiceListPage: React.FC = () => {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('query') || '';

  const [services, setServices] = useState<Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(searchQuery);
  const [priceFilter, setPriceFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const selectedCategory = categoryId 
    ? SERVICE_CATEGORIES.find(cat => cat.id === categoryId) 
    : null;

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      let filteredData = MOCK_SERVICES;
      
      if (categoryId) {
        filteredData = MOCK_SERVICES.filter(service => service.categoryId === categoryId);
      }
      
      if (searchQuery) {
        filteredData = filteredData.filter(service => 
          service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          service.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      
      setServices(filteredData);
      setFilteredServices(filteredData);
      setLoading(false);
    }, 800);

    // Update page title
    document.title = selectedCategory 
      ? `${selectedCategory.name} Services - Falcon Service` 
      : 'All Services - Falcon Service';
      
    // Scroll to top
    window.scrollTo(0, 0);
  }, [categoryId, searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    let filtered = services;
    
    if (searchInput) {
      filtered = services.filter(service => 
        service.name.toLowerCase().includes(searchInput.toLowerCase()) ||
        service.description.toLowerCase().includes(searchInput.toLowerCase())
      );
    }
    
    setFilteredServices(filtered);
  };

  const handlePriceFilter = (range: string) => {
    setPriceFilter(range);
    
    let filtered = services;
    
    if (range === 'low') {
      filtered = services.filter(service => service.price < 800);
    } else if (range === 'mid') {
      filtered = services.filter(service => service.price >= 800 && service.price < 1500);
    } else if (range === 'high') {
      filtered = services.filter(service => service.price >= 1500);
    }
    
    setFilteredServices(filtered);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <div className="flex flex-col space-y-8">
          {/* Header Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {selectedCategory ? `${selectedCategory.name} Services` : 'All Services'}
            </h1>
            <p className="text-gray-600">
              {selectedCategory 
                ? selectedCategory.description
                : 'Browse through our comprehensive list of professional services'}
            </p>
            
            {/* Search and Filter Bar */}
            <div className="mt-6">
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search services..."
                    className="input-field pl-10"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                  />
                </div>
                
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Search
                </button>
                
                <button
                  type="button"
                  className="btn-outline flex items-center md:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="h-5 w-5 mr-2" />
                  Filters
                  <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </button>
              </form>
              
              {/* Mobile Filters */}
              {showFilters && (
                <div className="mt-4 md:hidden bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      className={`px-4 py-1.5 rounded-full text-sm ${priceFilter === 'all' ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-800'}`}
                      onClick={() => handlePriceFilter('all')}
                    >
                      All
                    </button>
                    <button
                      className={`px-4 py-1.5 rounded-full text-sm ${priceFilter === 'low' ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-800'}`}
                      onClick={() => handlePriceFilter('low')}
                    >
                      Under ₹800
                    </button>
                    <button
                      className={`px-4 py-1.5 rounded-full text-sm ${priceFilter === 'mid' ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-800'}`}
                      onClick={() => handlePriceFilter('mid')}
                    >
                      ₹800 - ₹1500
                    </button>
                    <button
                      className={`px-4 py-1.5 rounded-full text-sm ${priceFilter === 'high' ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-800'}`}
                      onClick={() => handlePriceFilter('high')}
                    >
                      Above ₹1500
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6">
            {/* Desktop Filter Sidebar */}
            <div className="hidden md:block w-64 bg-white p-6 rounded-lg shadow-sm h-fit">
              <h3 className="font-medium text-gray-900 mb-4">Filters</h3>
              
              <div className="mb-6">
                <h4 className="text-gray-700 font-medium mb-3">Price Range</h4>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="price-all"
                      name="price-range"
                      className="form-radio h-4 w-4 text-primary-500"
                      checked={priceFilter === 'all'}
                      onChange={() => handlePriceFilter('all')}
                    />
                    <label htmlFor="price-all" className="ml-2 text-gray-700">All Prices</label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="price-low"
                      name="price-range"
                      className="form-radio h-4 w-4 text-primary-500"
                      checked={priceFilter === 'low'}
                      onChange={() => handlePriceFilter('low')}
                    />
                    <label htmlFor="price-low" className="ml-2 text-gray-700">Under ₹800</label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="price-mid"
                      name="price-range"
                      className="form-radio h-4 w-4 text-primary-500"
                      checked={priceFilter === 'mid'}
                      onChange={() => handlePriceFilter('mid')}
                    />
                    <label htmlFor="price-mid" className="ml-2 text-gray-700">₹800 - ₹1500</label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="price-high"
                      name="price-range"
                      className="form-radio h-4 w-4 text-primary-500"
                      checked={priceFilter === 'high'}
                      onChange={() => handlePriceFilter('high')}
                    />
                    <label htmlFor="price-high" className="ml-2 text-gray-700">Above ₹1500</label>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Services Grid */}
            <div className="flex-grow">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
                  <p className="mt-4 text-gray-600">Loading services...</p>
                </div>
              ) : filteredServices.length === 0 ? (
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-xl font-semibold text-gray-800 mt-4">No services found</h3>
                  <p className="text-gray-600 mt-2">Try adjusting your search or filter to find what you're looking for.</p>
                  <button
                    className="btn-primary mt-4"
                    onClick={() => {
                      setSearchInput('');
                      setPriceFilter('all');
                      setFilteredServices(services);
                    }}
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  variants={container}
                  initial="hidden"
                  animate="show"
                >
                  {filteredServices.map(service => (
                    <motion.div 
                      key={service.id}
                      variants={item}
                      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="relative h-48">
                        <img 
                          src={service.image} 
                          alt={service.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-sm font-medium text-gray-700">
                          {service.duration}
                        </div>
                      </div>
                      
                      <div className="p-5 space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{service.name}</h3>
                        
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="ml-1 text-sm text-gray-700">{service.rating}</span>
                        </div>
                        
                        <p className="text-gray-600 text-sm line-clamp-2">
                          {service.description}
                        </p>
                        
                        <div className="flex justify-between items-center pt-2">
                          <div className="text-primary-700 font-semibold">
                            ₹{service.price}
                          </div>
                          <a 
                            href={`/service/${service.id}`}
                            className="btn-primary py-1.5"
                          >
                            View Details
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceListPage;