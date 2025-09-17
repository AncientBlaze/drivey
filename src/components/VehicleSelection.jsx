import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Car, Bike, Truck, Bus, ArrowRight } from 'lucide-react';

const VehicleSelection = ({ onNext }) => {
  const navigate = useNavigate();
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const vehicleTypes = [
    {
      id: '2-wheeler',
      name: '2-Wheeler',
      icon: Bike,
      description: 'Motorcycles, Scooters, Bicycles',
      private: ['Motorcycle', 'Scooter', 'Electric Bike', 'Bicycle'],
      commercial: ['Delivery Bike', 'Taxi Bike', 'Courier Motorcycle', 'Commercial Scooter']
    },
    {
      id: '3-wheeler',
      name: '3-Wheeler',
      icon: Car,
      description: 'Auto-rickshaws, Three-wheelers',
      private: ['Private Auto-rickshaw', 'Three-wheeler'],
      commercial: ['Commercial Auto-rickshaw', 'Goods Carrier', 'Passenger Auto']
    },
    {
      id: '4-wheeler',
      name: '4-Wheeler',
      icon: Car,
      description: 'Cars, Small Vans, SUVs',
      private: ['Hatchback', 'Sedan', 'SUV', 'Estate', 'Coupe'],
      commercial: ['Taxi', 'Delivery Van', 'Goods Vehicle', 'Commercial Car']
    },
    {
      id: 'heavy-vehicle',
      name: 'Heavy Vehicle',
      icon: Truck,
      description: 'Lorries, Buses, Large Trucks',
      private: ['Motor Home', 'Large SUV', 'Pickup Truck'],
      commercial: ['Lorry', 'Bus', 'Heavy Goods Vehicle', 'Coach', 'Construction Vehicle']
    }
  ];

  const handleVehicleSelect = (wheelType) => {
    setSelectedVehicle(vehicleTypes.find(v => v.id === wheelType));
    setSelectedCategory('');
    setSelectedType('');
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedType('');
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
  };

  const handleContinue = () => {
    if (selectedVehicle && selectedCategory && selectedType) {
      const vehicleData = {
        wheelType: selectedVehicle.id,
        category: selectedCategory,
        vehicleType: selectedType
      };
      onNext(vehicleData);
      navigate('/personal-info');
    }
  };

  const availableTypes = selectedVehicle && selectedCategory 
    ? selectedVehicle[selectedCategory] 
    : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-6xl mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Select Your Vehicle</h2>
          <p className="text-gray-600">Choose your vehicle details to begin registration</p>
        </div>

        {/* Step 1: Vehicle Wheeler Type */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">1. Choose Vehicle Category</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {vehicleTypes.map((vehicle) => {
              const Icon = vehicle.icon;
              return (
                <motion.button
                  key={vehicle.id}
                  onClick={() => handleVehicleSelect(vehicle.id)}
                  className={`
                    p-6 rounded-xl border-2 text-left transition-all duration-300 hover:shadow-lg
                    ${selectedVehicle?.id === vehicle.id
                      ? 'border-blue-600 bg-blue-50 shadow-md'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className={`w-8 h-8 mb-3 ${
                    selectedVehicle?.id === vehicle.id ? 'text-blue-600' : 'text-gray-600'
                  }`} />
                  <h4 className="font-semibold text-gray-900 mb-1">{vehicle.name}</h4>
                  <p className="text-sm text-gray-600">{vehicle.description}</p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Private vs Commercial */}
        {selectedVehicle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-6">2. Usage Type</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.button
                onClick={() => handleCategorySelect('private')}
                className={`
                  p-6 rounded-xl border-2 text-left transition-all duration-300
                  ${selectedCategory === 'private'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <h4 className="font-semibold text-gray-900 mb-2">Private Use</h4>
                <p className="text-gray-600">Personal vehicle for private use only</p>
              </motion.button>
              <motion.button
                onClick={() => handleCategorySelect('commercial')}
                className={`
                  p-6 rounded-xl border-2 text-left transition-all duration-300
                  ${selectedCategory === 'commercial'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <h4 className="font-semibold text-gray-900 mb-2">Commercial Use</h4>
                <p className="text-gray-600">Vehicle used for business or commercial purposes</p>
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Specific Vehicle Type */}
        {selectedCategory && availableTypes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-6">3. Specific Vehicle Type</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableTypes.map((type) => (
                <motion.button
                  key={type}
                  onClick={() => handleTypeSelect(type)}
                  className={`
                    p-4 rounded-lg border-2 text-left transition-all duration-300
                    ${selectedType === type
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <h4 className="font-medium text-gray-900">{type}</h4>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Continue Button */}
        {selectedVehicle && selectedCategory && selectedType && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-end mt-8"
          >
            <motion.button
              onClick={handleContinue}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Continue <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default VehicleSelection;
