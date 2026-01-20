import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const AppDownload: React.FC = () => {
  return (
    <section className="py-16 bg-primary-50">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-gray-900 leading-tight">
              Download Falcon Service App
              <span className="block text-primary-500 mt-1">For Easy Booking</span>
            </h2>
            <p className="text-gray-600">
              Book services on the go with our easy-to-use mobile app. Get exclusive app-only offers and track your service appointments in real-time.
            </p>
            
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <Star key={num} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
              <span className="text-gray-700 font-medium ml-1">4.8/5</span>
              <span className="text-gray-500 text-sm">(5000+ reviews)</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#" className="transition-transform hover:scale-105">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                  alt="Get it on Google Play" 
                  className="h-12" 
                />
              </a>
              <a href="#" className="transition-transform hover:scale-105">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                  alt="Download on the App Store" 
                  className="h-12" 
                />
              </a>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Secure Payments</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Track Appointments</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Exclusive Offers</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="relative z-10">
              <img 
                src="https://images.pexels.com/photos/5053847/pexels-photo-5053847.jpeg" 
                alt="Falcon Service Mobile App" 
                className="max-w-full h-auto rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 border-8 border-white rounded-2xl"></div>
            </div>
            <div className="absolute bottom-[-20px] right-[-20px] w-32 h-32 bg-secondary-100 rounded-full z-0"></div>
            <div className="absolute top-[-30px] left-[-30px] w-48 h-48 bg-primary-100 rounded-full z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;