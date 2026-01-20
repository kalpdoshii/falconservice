import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Settings, LogOut, Clock, Edit, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

// Mock bookings data
const MOCK_BOOKINGS = [
  {
    id: 'booking-1',
    serviceId: 'home-cleaning-1',
    serviceName: 'Full Home Deep Cleaning',
    date: '2025-06-25',
    timeSlot: '10:00 - 12:00',
    status: 'upcoming',
    price: 1999,
    address: '123 Main Street, Apartment 4B, Mumbai'
  },
  {
    id: 'booking-2',
    serviceId: 'appliance-repair-1',
    serviceName: 'AC Service & Repair',
    date: '2025-06-22',
    timeSlot: '14:00 - 16:00',
    status: 'completed',
    price: 799,
    address: '123 Main Street, Apartment 4B, Mumbai'
  },
  {
    id: 'booking-3',
    serviceId: 'beauty-salon-2',
    serviceName: 'Haircut & Styling',
    date: '2025-06-18',
    timeSlot: '16:00 - 18:00',
    status: 'completed',
    price: 599,
    address: '123 Main Street, Apartment 4B, Mumbai'
  }
];

const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    // Set form data if user exists
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: ''
      });
    }
    
    // Update page title
    document.title = 'My Profile - Falcon Service';
    
    // Scroll to top
    window.scrollTo(0, 0);
  }, [isAuthenticated, navigate, user]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSaveProfile = () => {
    // Simulate updating profile
    toast.success('Profile updated successfully');
    setIsEditing(false);
  };
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };
  
  if (!isAuthenticated) {
    return null; // Will redirect in useEffect
  }
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-4 gap-8"
        >
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-3xl font-bold">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mt-4">{user?.name}</h2>
                <p className="text-gray-600">{user?.email}</p>
              </div>
              
              <div className="mt-6 space-y-1">
                <button
                  className={`w-full py-2.5 px-4 rounded-lg flex items-center ${activeTab === 'bookings' ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'}`}
                  onClick={() => setActiveTab('bookings')}
                >
                  <Clock className="h-5 w-5 mr-3" />
                  My Bookings
                </button>
                <button
                  className={`w-full py-2.5 px-4 rounded-lg flex items-center ${activeTab === 'profile' ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'}`}
                  onClick={() => setActiveTab('profile')}
                >
                  <User className="h-5 w-5 mr-3" />
                  Profile Information
                </button>
                <button
                  className={`w-full py-2.5 px-4 rounded-lg flex items-center ${activeTab === 'settings' ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'}`}
                  onClick={() => setActiveTab('settings')}
                >
                  <Settings className="h-5 w-5 mr-3" />
                  Account Settings
                </button>
                <button
                  className="w-full py-2.5 px-4 rounded-lg flex items-center text-red-600 hover:bg-red-50"
                  onClick={handleLogout}
                >
                  <LogOut className="h-5 w-5 mr-3" />
                  Logout
                </button>
              </div>
            </div>
          </div>
          
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* My Bookings */}
            {activeTab === 'bookings' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">My Bookings</h2>
                
                {MOCK_BOOKINGS.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                      <Clock className="h-8 w-8" />
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-gray-800">No bookings yet</h3>
                    <p className="mt-2 text-gray-600">
                      You haven't booked any services yet. Browse our services and book now.
                    </p>
                    <button
                      onClick={() => navigate('/services')}
                      className="btn-primary mt-4"
                    >
                      Browse Services
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {MOCK_BOOKINGS.map(booking => (
                      <div 
                        key={booking.id}
                        className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between">
                          <div className="flex-grow">
                            <h3 className="text-lg font-medium text-gray-900">{booking.serviceName}</h3>
                            <div className="mt-2 text-sm text-gray-600">
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                <span>{formatDate(booking.date)} | {booking.timeSlot}</span>
                              </div>
                              <div className="flex items-start mt-1">
                                <MapPin className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" />
                                <span className="line-clamp-1">{booking.address}</span>
                              </div>
                            </div>
                            <div className="mt-2 flex items-center">
                              <span className="text-primary-700 font-medium">₹{booking.price}</span>
                              <span className={`ml-3 px-2 py-1 text-xs font-medium rounded-full ${
                                booking.status === 'upcoming' 
                                  ? 'bg-blue-100 text-blue-800' 
                                  : 'bg-green-100 text-green-800'
                              }`}>
                                {booking.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                              </span>
                            </div>
                          </div>
                          <div className="mt-4 md:mt-0">
                            <button
                              className="btn-outline flex items-center"
                              onClick={() => navigate(`/booking/${booking.id}`)}
                            >
                              View Details
                              <ChevronRight className="ml-1 h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            {/* Profile Information */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Profile Information</h2>
                  <button
                    className="flex items-center text-primary-600 hover:text-primary-700"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    {isEditing ? 'Cancel' : 'Edit'}
                  </button>
                </div>
                
                {isEditing ? (
                  <form className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="input-field"
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="input-field bg-gray-50"
                        value={formData.email}
                        readOnly
                      />
                      <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="input-field"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                        Default Address
                      </label>
                      <textarea
                        id="address"
                        name="address"
                        rows={3}
                        className="input-field"
                        value={formData.address}
                        onChange={handleInputChange}
                      ></textarea>
                    </div>
                    
                    <div className="pt-2">
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={handleSaveProfile}
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-start border-b border-gray-100 pb-4">
                      <User className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Full Name</h3>
                        <p className="text-gray-900">{formData.name}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start border-b border-gray-100 pb-4">
                      <Mail className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Email Address</h3>
                        <p className="text-gray-900">{formData.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start border-b border-gray-100 pb-4">
                      <Phone className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Phone Number</h3>
                        <p className="text-gray-900">{formData.phone || 'Not provided'}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start pb-2">
                      <MapPin className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Default Address</h3>
                        <p className="text-gray-900">{formData.address || 'No default address set'}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {/* Account Settings */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Account Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3">Change Password</h3>
                    <form className="space-y-4">
                      <div>
                        <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-1">
                          Current Password
                        </label>
                        <input
                          type="password"
                          id="currentPassword"
                          className="input-field"
                          placeholder="••••••••"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
                          New Password
                        </label>
                        <input
                          type="password"
                          id="newPassword"
                          className="input-field"
                          placeholder="••••••••"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          id="confirmPassword"
                          className="input-field"
                          placeholder="••••••••"
                        />
                      </div>
                      
                      <div>
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => toast.success('Password updated successfully')}
                        >
                          Update Password
                        </button>
                      </div>
                    </form>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-3">Notifications</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <input
                          id="emailNotifications"
                          type="checkbox"
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                          defaultChecked
                        />
                        <label htmlFor="emailNotifications" className="ml-2 block text-sm text-gray-700">
                          Email notifications for bookings and promotions
                        </label>
                      </div>
                      
                      <div className="flex items-center">
                        <input
                          id="smsNotifications"
                          type="checkbox"
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                          defaultChecked
                        />
                        <label htmlFor="smsNotifications" className="ml-2 block text-sm text-gray-700">
                          SMS notifications for booking reminders
                        </label>
                      </div>
                      
                      <div className="flex items-center">
                        <input
                          id="marketingEmails"
                          type="checkbox"
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <label htmlFor="marketingEmails" className="ml-2 block text-sm text-gray-700">
                          Marketing emails about new services and offers
                        </label>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => toast.success('Notification preferences updated')}
                      >
                        Save Preferences
                      </button>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-medium text-red-600 mb-3">Danger Zone</h3>
                    <p className="text-gray-600 mb-4">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <button
                      type="button"
                      className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                      onClick={() => toast.error('Account deletion is disabled in this demo')}
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;