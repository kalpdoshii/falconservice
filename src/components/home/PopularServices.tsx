import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../config/constants';

const PopularServices: React.FC = () => {
  const navigate = useNavigate();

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
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Book trusted professionals for your home and personal needs. We provide 100+ services to make your life easier.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {SERVICE_CATEGORIES.map((category) => (
            <motion.div
              key={category.id}
              variants={item}
              className="service-card"
              onClick={() => navigate(`/services/${category.id}`)}
            >
              <div className="relative h-48 overflow-hidden rounded-t-lg">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <h3 className="absolute bottom-3 left-4 text-white font-semibold text-lg">{category.name}</h3>
              </div>
              <div className="p-4">
                <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                <button 
                  className="text-primary-500 font-medium flex items-center text-sm"
                  onClick={() => navigate(`/services/${category.id}`)}
                >
                  Explore Services
                  <ArrowRight className="ml-1 h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <button 
            className="btn-primary"
            onClick={() => navigate('/services')}
          >
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularServices;