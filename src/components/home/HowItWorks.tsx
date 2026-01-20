import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, CreditCard, CheckCircle } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: 'Choose a Service',
      description: 'Browse through our wide range of professional services',
      icon: <User className="w-8 h-8 text-white" />
    },
    {
      id: 2,
      title: 'Schedule Appointment',
      description: 'Select your preferred date and time slot',
      icon: <Calendar className="w-8 h-8 text-white" />
    },
    {
      id: 3,
      title: 'Make Payment',
      description: 'Pay securely using multiple payment options',
      icon: <CreditCard className="w-8 h-8 text-white" />
    },
    {
      id: 4,
      title: 'Get Service Delivered',
      description: 'Sit back and relax as our expert takes care of your needs',
      icon: <CheckCircle className="w-8 h-8 text-white" />
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-16">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Booking a service with Falcon Service is simple, convenient, and hassle-free. 
            Just follow these easy steps.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((step) => (
            <motion.div 
              key={step.id}
              variants={item}
              className="flex flex-col items-center text-center"
            >
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center shadow-md">
                  {step.icon}
                </div>
                <div className="absolute top-0 -left-4 w-8 h-8 bg-primary-100 rounded-full opacity-50"></div>
                <div className="absolute bottom-0 -right-2 w-6 h-6 bg-secondary-200 rounded-full opacity-70"></div>
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full border-2 border-primary-500 text-primary-500 font-bold flex items-center justify-center">
                  {step.id}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Connect Steps with Lines (Desktop View) */}
        <div className="hidden lg:block relative mt-8">
          <div className="absolute top-[-105px] left-[25%] w-[50%] border-t-2 border-dashed border-primary-300"></div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;