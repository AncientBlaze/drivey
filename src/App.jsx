import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import VehicleSelection from "./components/VehicleSelection.jsx";
import PersonalInfo from "./components/PersonalInfo.jsx";
import PaymentInfo from "./components/PaymentInfo.jsx";
import RegistrationComplete from "./components/RegistrationComplete.jsx";
import ProgressBar from "./components/ProgressBar.jsx";

const TOTAL_STEPS = 4;

const stepMap = {
  "/vehicle-selection": 1,
  "/personal-info": 2,
  "/payment": 3,
  "/complete": 4,
};

// Wrapper to provide dynamic progress bar based on route
function StepWrapper({ children }) {
  const location = useLocation();
  const currentStep = stepMap[location.pathname] || 1;

  return (
    <div>
      <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />
      {children}
    </div>
  );
}

function App() {
  const [registrationData, setRegistrationData] = useState({
    vehicle: null,
    personal: null,
    payment: null,
  });

  const updateRegistrationData = (step, data) => {
    setRegistrationData((prev) => ({
      ...prev,
      [step]: data,
    }));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Vehicle Registration
            </h1>
            <p className="text-gray-600">
              Complete your vehicle registration in just a few steps
            </p>
          </header>

          <Routes>
            <Route path="/" element={<Navigate to="/vehicle-selection" replace />} />

            <Route
              path="/vehicle-selection"
              element={
                <StepWrapper>
                  <VehicleSelection
                    onNext={(data) => updateRegistrationData("vehicle", data)}
                  />
                </StepWrapper>
              }
            />

            <Route
              path="/personal-info"
              element={
                <StepWrapper>
                  <PersonalInfo
                    vehicleData={registrationData.vehicle}
                    onNext={(data) => updateRegistrationData("personal", data)}
                  />
                </StepWrapper>
              }
            />

            <Route
              path="/payment"
              element={
                <StepWrapper>
                  <PaymentInfo
                    registrationData={registrationData}
                    onNext={(data) => updateRegistrationData("payment", data)}
                  />
                </StepWrapper>
              }
            />

            <Route
              path="/complete"
              element={
                <StepWrapper>
                  <RegistrationComplete registrationData={registrationData} />
                </StepWrapper>
              }
            />
          </Routes>
        </div>
      </div>

      {/* Debugging only – remove in production */}
      {console.log("Registration Data:", registrationData)}
    </Router>
  );
}

export default App;
