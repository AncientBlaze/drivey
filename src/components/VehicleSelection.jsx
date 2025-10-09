// components/VehicleSelection.jsx
import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Car, Bike, Truck, ArrowRight } from "lucide-react";
import useVehicleRegistrationStore from "../store/RegistrationStore.js";

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const ALLOWED_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const vehicleTypes = [
  {
    id: "2-wheeler",
    name: "2-Wheeler",
    icon: Bike,
    description: "Motorcycles, Scooters, Bicycles",
    private: ["Motorcycle", "Scooter", "Electric Bike", "Bicycle"],
    commercial: ["Delivery Bike", "Taxi Bike", "Courier Motorcycle", "Commercial Scooter"],
  },
  {
    id: "3-wheeler",
    name: "3-Wheeler",
    icon: Car,
    description: "Auto-rickshaws, Three-wheelers",
    private: ["Private Auto-rickshaw", "Three-wheeler"],
    commercial: ["Commercial Auto-rickshaw", "Goods Carrier", "Passenger Auto"],
  },
  {
    id: "4-wheeler",
    name: "4-Wheeler",
    icon: Car,
    description: "Cars, Small Vans, SUVs",
    private: ["Hatchback", "Sedan", "SUV", "Estate", "Coupe"],
    commercial: ["Taxi", "Delivery Van", "Goods Vehicle", "Commercial Car"],
  },
  {
    id: "heavy-vehicle",
    name: "Heavy Vehicle",
    icon: Truck,
    description: "Lorries, Buses, Large Trucks",
    private: ["Motor Home", "Large SUV", "Pickup Truck"],
    commercial: ["Lorry", "Bus", "Heavy Goods Vehicle", "Coach", "Construction Vehicle"],
  },
];

const VehicleSelection = () => {
  const navigate = useNavigate();

  // ---------------------------------
  // Use the merged registration store
  // ---------------------------------
  const {
    vehicleId,
    vehicleForm,
    updateVehicleField,
    clearVehicleForm,
    submitVehicle,
  } = useVehicleRegistrationStore();

  // Local UI state (unchanged behaviour)
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);

  const availableTypes = selectedVehicle?.[selectedCategory] || [];

  // Navigate to next step once backend returns an id
  useEffect(() => {
    if (vehicleId) {
      navigate("/personal-info");
    }
  }, [vehicleId, navigate]);

  // -----------------------
  // Handlers
  // -----------------------
  const handleVehicleSelect = useCallback(
    (vehicleId) => {
      const vehicle = vehicleTypes.find((v) => v.id === vehicleId);
      setSelectedVehicle(vehicle);
      setSelectedCategory("");
      setSelectedType("");
      clearVehicleForm();
      setErrors({});
    },
    [clearVehicleForm]
  );

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedType("");
    updateVehicleField("mode", "");
    setErrors({});
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    updateVehicleField("mode", type);
    setErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    updateVehicleField(name, value);
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (!files || !files[0]) return;
    const file = files[0];

    // debug check (kept from original)
    console.log(file, file instanceof File);

    if (file.size > MAX_FILE_SIZE) {
      setErrors((prev) => ({ ...prev, [name]: "File size must be less than 2MB" }));
      return;
    }
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setErrors((prev) => ({ ...prev, [name]: "Only PDF, JPEG, or PNG files are allowed" }));
      return;
    }

    updateVehicleField(name, file);
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // -----------------------
  // Validation (uses vehicleForm)
  // -----------------------
  const validateForm = () => {
    const newErrors = {};
    if (!vehicleForm.number || vehicleForm.number.length < 6)
      newErrors.number = "Registration number must be at least 6 characters";
    if (!vehicleForm.engine_number || vehicleForm.engine_number.length < 6)
      newErrors.engine_number = "Engine number must be at least 6 characters";
    if (!vehicleForm.chasis_number || vehicleForm.chasis_number.length < 6)
      newErrors.chasis_number = "Chassis number must be at least 6 characters";
    if (!vehicleForm.brand) newErrors.brand = "Brand is required";
    if (!vehicleForm.mode) newErrors.mode = "Vehicle type is required";

    const today = new Date();
    if (!vehicleForm.tax_expair_date || new Date(vehicleForm.tax_expair_date) <= today)
      newErrors.tax_expair_date = "Tax expiry date must be in the future";
    if (!vehicleForm.insurence_expair_date || new Date(vehicleForm.insurence_expair_date) <= today)
      newErrors.insurence_expair_date = "Insurance expiry date must be in the future";
    if (!vehicleForm.pollution_expair_date || new Date(vehicleForm.pollution_expair_date) <= today)
      newErrors.pollution_expair_date = "Pollution expiry date must be in the future";

    if (!(vehicleForm.tax) || !(vehicleForm.tax instanceof File)) newErrors.tax = "Tax document is required";
    if (!(vehicleForm.insurance) || !(vehicleForm.insurance instanceof File)) newErrors.insurance = "Insurance document is required";
    if (!(vehicleForm.pollution) || !(vehicleForm.pollution instanceof File)) newErrors.pollution = "Pollution document is required";

    return newErrors;
  };

  useEffect(() => {
    setErrors(validateForm());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicleForm, selectedVehicle, selectedCategory, selectedType]);

  const handleContinue = async () => {
    const validationErrors = validateForm();
    setErrors(validationErrors);
    setApiError(null);

    if (Object.keys(validationErrors).length === 0) {
      setLoading(true);
      try {
        await submitVehicle();
        // Navigation is handled by useEffect watching vehicleId
      } catch (error) {
        setApiError(error.message);
        // Scroll error into view
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      } finally {
        setLoading(false);
      }
    } else {
      // Focus first error field
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.querySelector(`[name="${firstErrorField}"]`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // -----------------------
  // Render (UI unchanged)
  // -----------------------
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Register Your Vehicle</h2>
          <p className="text-gray-600">Select and provide details for your vehicle</p>
        </div>

        {/* Step 1: Vehicle Type */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">1. Choose Vehicle Category</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {vehicleTypes.map(({ id, name, description, icon: Icon }) => (
              <motion.button
                key={id}
                onClick={() => handleVehicleSelect(id)}
                className={`p-6 rounded-xl border-2 text-left transition-all duration-300 hover:shadow-lg ${selectedVehicle?.id === id ? "border-blue-600 bg-blue-50 shadow-md" : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className={`w-8 h-8 mb-3 ${selectedVehicle?.id === id ? "text-blue-600" : "text-gray-600"}`} />
                <h4 className="font-semibold text-gray-900 mb-1">{name}</h4>
                <p className="text-sm text-gray-600">{description}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Step 2: Category */}
        {selectedVehicle && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">2. Usage Type</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["private", "commercial"].map((category) => (
                <motion.button
                  key={category}
                  onClick={() => handleCategorySelect(category)}
                  className={`p-6 rounded-xl border-2 text-left transition-all duration-300 ${selectedCategory === category ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <h4 className="font-semibold text-gray-900 mb-2">{category.charAt(0).toUpperCase() + category.slice(1)} Use</h4>
                  <p className="text-gray-600">{category === "private" ? "Personal vehicle" : "Commercial vehicle"}</p>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Specific Type */}
        {selectedCategory && availableTypes.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">3. Specific Vehicle Type</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableTypes.map((type) => (
                <motion.button
                  key={type}
                  onClick={() => handleTypeSelect(type)}
                  className={`p-4 rounded-lg border-2 text-left transition-all duration-300 ${selectedType === type ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <h4 className="font-medium text-gray-900">{type}</h4>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Vehicle Details */}
        {selectedType && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">4. Vehicle Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[{ label: "Registration Number", name: "number", type: "text" },
              { label: "Engine Number", name: "engine_number", type: "text" },
              { label: "Chassis Number", name: "chasis_number", type: "text" },
              { label: "Brand", name: "brand", type: "text" },
              { label: "Tax Expiry Date", name: "tax_expair_date", type: "date" },
              { label: "Insurance Expiry Date", name: "insurence_expair_date", type: "date" },
              { label: "Pollution Expiry Date", name: "pollution_expair_date", type: "date" }].map(({ label, name, type }) => (
                <div key={name}>
                  <label className="block text-gray-700 font-medium mb-2">{label}</label>
                  <input
                    type={type}
                    name={name}
                    value={vehicleForm[name] || ""}
                    onChange={handleInputChange}
                    className={`w-full p-3 rounded-lg border-2 ${errors[name] ? "border-red-500" : "border-gray-300"} focus:outline-none focus:border-blue-600`}
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                  {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]}</p>}
                </div>
              ))}

              {["tax", "insurance", "pollution"].map((name) => (
                <div key={name}>
                  <label className="block text-gray-700 font-medium mb-2">{name.replace("_", " ").toUpperCase()}</label>
                  <input
                    type="file"
                    name={name}
                    accept=".pdf"
                    onChange={handleFileChange}
                    className={`w-full p-3 rounded-lg border-2 ${errors[name] ? "border-red-500" : "border-gray-300"} focus:outline-none focus:border-blue-600`}
                  />
                  {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedVehicle && selectedCategory && selectedType && (
          <div className="flex justify-end mt-8">
            {apiError && (
              <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
                <p className="font-medium">Submission Error</p>
                <p>{apiError}</p>
              </div>
            )}
            <motion.button
              onClick={handleContinue}
              disabled={Object.keys(errors).length > 0}
              className={`px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors 
    ${Object.keys(errors).length > 0 
      ? "bg-gray-400 text-white cursor-not-allowed" 
      : "bg-blue-600 text-white hover:bg-blue-700"}`}
              whileHover={{ scale: Object.keys(errors).length > 0 ? 1 : 1.05 }}
              whileTap={{ scale: Object.keys(errors).length > 0 ? 1 : 0.95 }}
            >
              {loading ? (
                <>
                  <span className="animate-spin">⌛</span> Submitting...
                </>
              ) : (
                <>
                  Continue <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default VehicleSelection;
