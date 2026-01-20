import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, User, ShoppingCart, Phone, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { CITIES } from '../../config/constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMobileMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowUserDropdown(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-navbar' : 'bg-transparent'}`}>
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary-500">Falcon</span>
            <span className="text-xl font-medium text-gray-700">Service</span>
          </Link>

          {/* City Selector */}
          <div className="relative hidden md:block">
            <button 
              onClick={() => setShowCityDropdown(!showCityDropdown)}
              className="flex items-center space-x-1 text-gray-700 hover:text-primary-500"
            >
              <span className="font-medium">{selectedCity}</span>
              <ChevronDown size={16} />
            </button>
            
            <AnimatePresence>
              {showCityDropdown && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50"
                >
                  {CITIES.map(city => (
                    <button
                      key={city}
                      className={`block w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors ${city === selectedCity ? 'text-primary-500 font-medium' : 'text-gray-700'}`}
                      onClick={() => {
                        setSelectedCity(city);
                        setShowCityDropdown(false);
                      }}
                    >
                      {city}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}>
              Home
            </NavLink>
            <NavLink to="/services" className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}>
              Services
            </NavLink>
            {isAuthenticated ? (
              <div className="relative">
                <button 
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-500"
                >
                  <User size={20} />
                  <span>{user?.name?.split(' ')[0]}</span>
                  <ChevronDown size={16} />
                </button>
                
                <AnimatePresence>
                  {showUserDropdown && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50"
                    >
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setShowUserDropdown(false)}
                      >
                        <div className="flex items-center space-x-2">
                          <User size={16} />
                          <span>My Profile</span>
                        </div>
                      </Link>
                      <button
                        className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50 transition-colors"
                        onClick={handleLogout}
                      >
                        <div className="flex items-center space-x-2">
                          <LogOut size={16} />
                          <span>Logout</span>
                        </div>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="btn-primary">
                Login / Register
              </Link>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={toggleMenu}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="container-custom py-4 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="font-medium">Select City</span>
                <select 
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-white border-none text-gray-700 focus:outline-none"
                >
                  {CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              
              <nav className="flex flex-col space-y-3">
                <NavLink 
                  to="/" 
                  className={({ isActive }) => `p-2 ${isActive ? 'text-primary-500 bg-primary-50 rounded-md' : 'text-gray-700'}`}
                  onClick={closeMobileMenu}
                >
                  Home
                </NavLink>
                <NavLink 
                  to="/services" 
                  className={({ isActive }) => `p-2 ${isActive ? 'text-primary-500 bg-primary-50 rounded-md' : 'text-gray-700'}`}
                  onClick={closeMobileMenu}
                >
                  Services
                </NavLink>
                
                {isAuthenticated ? (
                  <>
                    <NavLink 
                      to="/profile" 
                      className={({ isActive }) => `p-2 ${isActive ? 'text-primary-500 bg-primary-50 rounded-md' : 'text-gray-700'}`}
                      onClick={closeMobileMenu}
                    >
                      <div className="flex items-center space-x-2">
                        <User size={16} />
                        <span>My Profile</span>
                      </div>
                    </NavLink>
                    <button
                      className="flex items-center space-x-2 p-2 text-red-600 text-left"
                      onClick={() => {
                        handleLogout();
                        closeMobileMenu();
                      }}
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <div className="pt-2 flex flex-col space-y-2">
                    <Link 
                      to="/login" 
                      className="btn-primary"
                      onClick={closeMobileMenu}
                    >
                      Login
                    </Link>
                    <Link 
                      to="/register" 
                      className="btn-outline"
                      onClick={closeMobileMenu}
                    >
                      Register
                    </Link>
                  </div>
                )}
                
                <div className="flex items-center space-x-2 p-2 text-gray-700">
                  <Phone size={16} />
                  <span>Customer Support: 1800-123-4567</span>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;