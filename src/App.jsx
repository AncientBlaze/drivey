import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import VehicleSelection from './components/VehicleSelection.jsx';
import PersonalInfo from './components/PersonalInfo.jsx';
import PaymentInfo from './components/PaymentInfo.jsx';
import RegistrationComplete from './components/RegistrationComplete.jsx';
import ProgressBar from './components/ProgressBar.jsx';

function App() {
  const [registrationData, setRegistrationData] = useState({
    vehicle: null,
    personal: null,
    payment: null
  });

  const updateRegistrationData = (step, data) => {
    setRegistrationData(prev => ({
      ...prev,
      [step]: data
    }));
  };

  const getCurrentStep = (pathname) => {
    switch (pathname) {
      case '/vehicle-selection':
        return 1;
      case '/personal-info':
        return 2;
      case '/payment':
        return 3;
      case '/complete':
        return 4;
      default:
        return 1;
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Vehicle Registration</h1>
            <p className="text-gray-600">Complete your vehicle registration in just a few steps</p>
          </div>

          <Routes>
            <Route path="/" element={<Navigate to="/vehicle-selection" replace />} />
            <Route 
              path="/vehicle-selection" 
              element={
                <div>
                  <ProgressBar currentStep={1} totalSteps={4} />
                  <VehicleSelection 
                    onNext={(data) => updateRegistrationData('vehicle', data)} 
                  />
                </div>
              } 
            />
            <Route 
              path="/personal-info" 
              element={
                <div>
                  <ProgressBar currentStep={2} totalSteps={4} />
                  <PersonalInfo 
                    vehicleData={registrationData.vehicle}
                    onNext={(data) => updateRegistrationData('personal', data)} 
                  />
                </div>
              } 
            />
            <Route 
              path="/payment" 
              element={
                <div>
                  <ProgressBar currentStep={3} totalSteps={4} />
                  <PaymentInfo 
                    registrationData={registrationData}
                    onNext={(data) => updateRegistrationData('payment', data)} 
                  />
                </div>
              } 
            />
            <Route 
              path="/complete" 
              element={
                <div>
                  <ProgressBar currentStep={4} totalSteps={4} />
                  <RegistrationComplete registrationData={registrationData} />
                </div>
              } 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
