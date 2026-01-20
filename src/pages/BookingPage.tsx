import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import { TIME_SLOTS, PAYMENT_METHODS } from '../config/constants';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  image: string;
}

// Mock service data
const SERVICE: Service = {
  id: 'home-cleaning-1',
  name: 'Full Home Deep Cleaning',
  price: 1999,
  duration: '4-5 hours',
  image: 'https://images.pexels.com/photos/4107108/pexels-photo-4107108.jpeg'
};

const BookingPage: React.FC = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookingDate, setBookingDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [currentStep, setCurrentStep] = useState(1);

  // Get tomorrow's date in YYYY-MM-DD format for the date picker
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowFormatted = tomorrow.toISOString().split('T')[0];

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to continue booking');
      navigate('/login');
    }
    
    // Simulate API call to fetch service details
    setTimeout(() => {
      setService(SERVICE);
      setLoading(false);
    }, 800);
    
    // Update page title
    document.title = loading ? 'Loading Booking - Falcon Service' : `Book ${SERVICE.name} - Falcon Service`;
    
    // Scroll to top
    window.scrollTo(0, 0);
  }, [isAuthenticated, loading, navigate]);

  const handleContinue = () => {
    if (currentStep === 1) {
      if (!bookingDate || !selectedTimeSlot) {
        toast.error('Please select date and time');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!address) {
        toast.error('Please enter your address');
        return;
      }
      setCurrentStep(3);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleBookingSubmit = () => {
    if (!selectedPayment) {
      toast.error('Please select a payment method');
      return;
    }
    
    // Simulate booking process
    toast.success('Booking successful!');
    
    // Redirect to home page or booking confirmation
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        <p className="mt-4 text-gray-600">Loading booking details...</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 container-custom">
        <div className="bg-white p-8 rounded-lg shadow-sm text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-800 mt-4">Service not found</h3>
          <p className="text-gray-600 mt-2">The service you're trying to book doesn't exist or has been removed.</p>
          <button
            className="btn-primary mt-4"
            onClick={() => navigate('/services')}
          >
            Browse Services
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Book Your Service</h1>
            
            {/* Progress Steps */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    <Calendar className="h-5 w-5" />
                  </div>
                  <span className="text-sm mt-2 text-gray-700">Schedule</span>
                </div>
                
                <div className="flex-grow mx-2 h-1 bg-gray-200">
                  <div className={`h-full ${currentStep >= 2 ? 'bg-primary-500' : 'bg-gray-200'} transition-all duration-300`} style={{ width: currentStep >= 2 ? '100%' : '0%' }}></div>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    <MapPin className="h-5 w-5" />
                  </div>
                  <span className="text-sm mt-2 text-gray-700">Address</span>
                </div>
                
                <div className="flex-grow mx-2 h-1 bg-gray-200">
                  <div className={`h-full ${currentStep >= 3 ? 'bg-primary-500' : 'bg-gray-200'} transition-all duration-300`} style={{ width: currentStep >= 3 ? '100%' : '0%' }}></div>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <span className="text-sm mt-2 text-gray-700">Payment</span>
                </div>
              </div>
            </div>
            
            {/* Service Summary */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex items-center">
                <div className="h-16 w-16 rounded-lg overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="ml-4">
                  <h2 className="text-lg font-medium text-gray-900">{service.name}</h2>
                  <div className="flex items-center mt-1">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="ml-1 text-sm text-gray-600">{service.duration}</span>
                    <span className="ml-3 text-primary-700 font-semibold">₹{service.price}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Step 1: Schedule */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg shadow-sm p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose Date & Time</h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                      Select Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      min={tomorrowFormatted}
                      className="input-field"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Select Time Slot
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`py-2 px-3 rounded-lg text-sm ${
                            selectedTimeSlot === slot
                              ? 'bg-primary-500 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                          onClick={() => setSelectedTimeSlot(slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleContinue}
                  >
                    Continue
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
            
            {/* Step 2: Address */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg shadow-sm p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Service Address</h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="input-field"
                      defaultValue={user?.name || ''}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="input-field"
                      defaultValue={user?.phone || ''}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                      Complete Address
                    </label>
                    <textarea
                      id="address"
                      rows={3}
                      className="input-field"
                      placeholder="House/Flat No., Building, Street, Area"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-between">
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={handlePrevious}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleContinue}
                  >
                    Continue
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
            
            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg shadow-sm p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Information</h2>
                
                <div className="mb-6 p-4 bg-primary-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Service Price</span>
                    <span className="font-semibold">₹{service.price}</span>
                  </div>
                  
                  <div className="border-t border-gray-200 my-3"></div>
                  
                  <div className="flex items-center justify-between font-medium">
                    <span className="text-gray-900">Total Amount</span>
                    <span className="text-primary-700 text-lg">₹{service.price}</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Payment Method
                  </label>
                  <div className="space-y-3">
                    {PAYMENT_METHODS.map((method) => (
                      <div 
                        key={method.id}
                        className={`flex items-center p-3 border rounded-lg cursor-pointer ${
                          selectedPayment === method.id
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setSelectedPayment(method.id)}
                      >
                        <div className={`w-5 h-5 rounded-full border ${
                          selectedPayment === method.id
                            ? 'border-primary-500'
                            : 'border-gray-300'
                        } flex items-center justify-center`}>
                          {selectedPayment === method.id && (
                            <div className="w-3 h-3 rounded-full bg-primary-500"></div>
                          )}
                        </div>
                        <span className="ml-3 text-gray-800">{method.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6 flex justify-between">
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={handlePrevious}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleBookingSubmit}
                  >
                    Book Now
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingPage;