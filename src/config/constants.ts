// API Configuration
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Service Categories
export const SERVICE_CATEGORIES = [
  {
    id: 'home-cleaning',
    name: 'Home Cleaning',
    icon: 'Spray',
    description: 'Professional home cleaning services',
    image: 'https://images.pexels.com/photos/4107108/pexels-photo-4107108.jpeg'
  },
  {
    id: 'appliance-repair',
    name: 'Appliance Repair',
    icon: 'Wrench',
    description: 'Repair services for all home appliances',
    image: 'https://images.pexels.com/photos/4113894/pexels-photo-4113894.jpeg'
  },
  {
    id: 'beauty-salon',
    name: 'Beauty & Salon',
    icon: 'Scissors',
    description: 'Professional beauty services at home',
    image: 'https://images.pexels.com/photos/3993447/pexels-photo-3993447.jpeg'
  },
  {
    id: 'electrical',
    name: 'Electrical Services',
    icon: 'Lightbulb',
    description: 'All electrical work by certified professionals',
    image: 'https://images.pexels.com/photos/2965790/pexels-photo-2965790.jpeg'
  },
  {
    id: 'plumbing',
    name: 'Plumbing Services',
    icon: 'Droplets',
    description: 'Expert plumbing solutions',
    image: 'https://images.pexels.com/photos/5749144/pexels-photo-5749144.jpeg'
  },
  {
    id: 'pest-control',
    name: 'Pest Control',
    icon: 'Bug',
    description: 'Effective pest management solutions',
    image: 'https://images.pexels.com/photos/8480698/pexels-photo-8480698.jpeg'
  },
  {
    id: 'home-painting',
    name: 'Home Painting',
    icon: 'Paintbrush',
    description: 'Professional painting services',
    image: 'https://images.pexels.com/photos/6444360/pexels-photo-6444360.jpeg'
  },
  {
    id: 'carpentry',
    name: 'Carpentry',
    icon: 'Hammer',
    description: 'Furniture repair and custom carpentry',
    image: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg'
  }
];

// Cities List for India
export const CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'
];

// Payment Methods
export const PAYMENT_METHODS = [
  { id: 'upi', name: 'UPI', icon: 'CreditCard' },
  { id: 'card', name: 'Credit/Debit Card', icon: 'CreditCard' },
  { id: 'netbanking', name: 'Net Banking', icon: 'Building' },
  { id: 'cod', name: 'Cash on Delivery', icon: 'Banknote' }
];

// Time Slots
export const TIME_SLOTS = [
  '08:00 - 10:00', '10:00 - 12:00', '12:00 - 14:00', 
  '14:00 - 16:00', '16:00 - 18:00', '18:00 - 20:00'
];