import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Star, Check, ChevronLeft, ChevronDown, ChevronUp } from 'lucide-react';

interface Service {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  rating: number;
  inclusions: string[];
  faqs: { question: string; answer: string }[];
}

// Mock data for service details
const SERVICE_DETAILS: Service = {
  id: 'home-cleaning-1',
  name: 'Full Home Deep Cleaning',
  categoryId: 'home-cleaning',
  description: 'Our professional home deep cleaning service covers all aspects of your home to ensure a pristine living environment. Our trained professionals use eco-friendly products and advanced equipment to remove dirt, dust, and grime from every corner of your home.',
  price: 1999,
  duration: '4-5 hours',
  image: 'https://images.pexels.com/photos/4107108/pexels-photo-4107108.jpeg',
  rating: 4.8,
  inclusions: [
    'Dusting and wiping of all surfaces',
    'Vacuum cleaning of carpets and furniture',
    'Cleaning of all rooms including bedrooms, living room, and dining area',
    'Kitchen deep cleaning including cabinets, countertops, and appliances',
    'Bathroom cleaning and sanitization',
    'Floor scrubbing and mopping',
    'Window cleaning (interiors)',
    'Garbage disposal',
    'Eco-friendly cleaning products'
  ],
  faqs: [
    {
      question: 'How long does the cleaning service take?',
      answer: 'The full home deep cleaning typically takes 4-5 hours depending on the size of your home and the level of cleaning required.'
    },
    {
      question: 'Do I need to provide any cleaning equipment?',
      answer: 'No, our professionals bring all necessary cleaning equipment and supplies. We use eco-friendly cleaning products that are safe for children and pets.'
    },
    {
      question: 'How many cleaning professionals will come?',
      answer: 'Typically, we send a team of 2-3 professionals for full home deep cleaning to ensure efficient service delivery.'
    },
    {
      question: 'Can I request a specific time for the service?',
      answer: 'Yes, you can select your preferred time slot during the booking process. We offer various time slots throughout the day.'
    },
    {
      question: 'Is there a satisfaction guarantee?',
      answer: 'Yes, we offer a 100% satisfaction guarantee. If you're not satisfied with any aspect of our service, we'll re-clean the area at no additional cost.'
    }
  ]
};

const ServiceDetailPage: React.FC = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [service, setService] = useState<Service | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setService(SERVICE_DETAILS);
      setLoading(false);
    }, 800);

    // Update page title
    document.title = loading ? 'Loading Service Details - Falcon Service' : `${SERVICE_DETAILS.name} - Falcon Service`;
    
    // Scroll to top
    window.scrollTo(0, 0);
  }, [loading]);

  const toggleFaq = (index: number) => {
    if (expandedFaq === index) {
      setExpandedFaq(null);
    } else {
      setExpandedFaq(index);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        <p className="mt-4 text-gray-600">Loading service details...</p>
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
          <p className="text-gray-600 mt-2">The service you're looking for doesn't exist or has been removed.</p>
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
          {/* Navigation */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-primary-500 hover:text-primary-600 mb-6"
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to Services
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Service Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Main Details */}
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="relative h-64 md:h-80">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex flex-wrap items-start justify-between">
                    <div>
                      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{service.name}</h1>
                      <div className="flex items-center mt-2">
                        <div className="flex items-center">
                          <Star className="h-5 w-5 text-yellow-400 fill-current" />
                          <span className="ml-1 text-gray-700 font-medium">{service.rating}</span>
                        </div>
                        <div className="flex items-center ml-4">
                          <Clock className="h-5 w-5 text-gray-400" />
                          <span className="ml-1 text-gray-700">{service.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 md:mt-0">
                      <div className="text-2xl font-bold text-primary-700">₹{service.price}</div>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-3">About This Service</h2>
                    <p className="text-gray-700 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </div>
              
              {/* Inclusions */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">What's Included</h2>
                <ul className="space-y-3">
                  {service.inclusions.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-accent-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* FAQs */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {service.faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        className="flex items-center justify-between w-full p-4 text-left font-medium text-gray-800 hover:bg-gray-50 transition-colors"
                        onClick={() => toggleFaq(index)}
                      >
                        <span>{faq.question}</span>
                        {expandedFaq === index ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </button>
                      
                      {expandedFaq === index && (
                        <div className="p-4 pt-0 text-gray-700 bg-gray-50 border-t border-gray-200">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Booking Section */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Book This Service</h2>
                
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
                
                <button
                  onClick={() => navigate(`/booking/${service.id}`)}
                  className="w-full btn-primary py-3"
                >
                  Book Now
                </button>
                
                <div className="mt-4 flex items-center justify-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Service duration: {service.duration}</span>
                </div>
                
                <div className="mt-6 space-y-4">
                  <div className="flex items-start">
                    <div className="mt-1 bg-primary-100 rounded-full p-1">
                      <Check className="h-4 w-4 text-primary-600" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-gray-900">Verified Professionals</h3>
                      <p className="text-xs text-gray-600">All service providers are background verified</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="mt-1 bg-primary-100 rounded-full p-1">
                      <Check className="h-4 w-4 text-primary-600" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-gray-900">Satisfaction Guaranteed</h3>
                      <p className="text-xs text-gray-600">100% quality assurance or free rework</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="mt-1 bg-primary-100 rounded-full p-1">
                      <Check className="h-4 w-4 text-primary-600" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-gray-900">Secure Payments</h3>
                      <p className="text-xs text-gray-600">Multiple secure payment options</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;