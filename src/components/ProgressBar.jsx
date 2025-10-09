import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const ProgressBar = ({ currentStep, totalSteps }) => {
  const steps = [
    { number: 1, title: 'Vehicle Selection' },
    { number: 2, title: 'Personal Information' },
    { number: 3, title: 'Upload Documents' },
    { number: 4, title: 'Registration Complete' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-around">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                  ${currentStep > step.number 
                    ? 'bg-green-600 text-white' 
                    : currentStep === step.number 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-300 text-gray-600'
                  }
                `}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {currentStep > step.number ? (
                  <Check className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </motion.div>
              <span className={`
                text-xs mt-2 text-center max-w-20
                ${currentStep >= step.number ? 'text-gray-900 font-medium' : 'text-gray-500'}
              `}>
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`
                h-1 w-28 mx-4 rounded-full
                ${currentStep > step.number ? 'bg-green-600' : 'bg-gray-300'}
              `} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
