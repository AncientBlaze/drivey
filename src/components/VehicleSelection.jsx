import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Car, Bike, Truck, ArrowRight } from "lucide-react";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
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

const initialFormData = {
  number: "",
  engine_number: "",
  chasis_number: "",
  brand: "",
  mode: "",
  tax_expair_date: "",
  insurence_expair_date: "",
  pollution_expair_date: "",
  tax_doc: null,
  insurance_doc: null,
  pollution_doc: null,
};

const VehicleSelection = ({ onNext }) => {
  const navigate = useNavigate();

  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  // Dynamic list of vehicle types based on category
  const availableTypes = selectedVehicle?.[selectedCategory] || [];

  // Handle vehicle, category, type selection
  const handleVehicleSelect = (id) => {
    const vehicle = vehicleTypes.find((v) => v.id === id);
    setSelectedVehicle(vehicle);
    setSelectedCategory("");
    setSelectedType("");
    setFormData(initialFormData);
    setErrors({});
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedType("");
    setFormData((prev) => ({ ...prev, mode: "", tax_doc: null, insurance_doc: null, pollution_doc: null }));
    setErrors({});
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setFormData((prev) => ({ ...prev, mode: type, tax_doc: null, insurance_doc: null, pollution_doc: null }));
    setErrors({});
  };

  // Input change handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // File input handler with validation
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (!files || !files[0]) return;

    const file = files[0];
    if (file.size > MAX_FILE_SIZE) {
      setErrors((prev) => ({ ...prev, [name]: "File size must be less than 2MB" }));
      return;
    }
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setErrors((prev) => ({ ...prev, [name]: "Only PDF, JPEG, or PNG files are allowed" }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: file }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // Clear file error
  };

  // Validation logic
  const validateForm = () => {
    const newErrors = {};
    if (!formData.number || formData.number.length < 6) newErrors.number = "Registration number must be at least 6 characters";
    if (!formData.engine_number || formData.engine_number.length < 6) newErrors.engine_number = "Engine number must be at least 6 characters";
    if (!formData.chasis_number || formData.chasis_number.length < 6) newErrors.chasis_number = "Chassis number must be at least 6 characters";
    if (!formData.brand) newErrors.brand = "Brand is required";
    if (!formData.mode) newErrors.mode = "Vehicle type is required";

    const today = new Date();
    if (!formData.tax_expair_date || new Date(formData.tax_expair_date) <= today) newErrors.tax_expair_date = "Tax expiry date must be in the future";
    if (!formData.insurence_expair_date || new Date(formData.insurence_expair_date) <= today) newErrors.insurence_expair_date = "Insurance expiry date must be in the future";
    if (!formData.pollution_expair_date || new Date(formData.pollution_expair_date) <= today) newErrors.pollution_expair_date = "Pollution expiry date must be in the future";

    if (!formData.tax_doc) newErrors.tax_doc = "Tax document is required";
    if (!formData.insurance_doc) newErrors.insurance_doc = "Insurance document is required";
    if (!formData.pollution_doc) newErrors.pollution_doc = "Pollution document is required";

    return newErrors;
  };

  // Re-validate form whenever data changes
  useEffect(() => {
    setErrors(validateForm());
  }, [formData, selectedVehicle, selectedCategory, selectedType]);

  // Continue to next step
  const handleContinue = () => {
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (selectedVehicle && selectedCategory && selectedType && Object.keys(validationErrors).length === 0) {
      const vehicleData = {
        wheelType: selectedVehicle.id,
        category: selectedCategory,
        ...formData,
      };
      onNext(vehicleData);
      navigate("/personal-info");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-6xl mx-auto"
    >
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
                className={`p-6 rounded-xl border-2 text-left transition-all duration-300 hover:shadow-lg ${
                  selectedVehicle?.id === id ? "border-blue-600 bg-blue-50 shadow-md" : "border-gray-200 bg-white hover:border-gray-300"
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
                  className={`p-6 rounded-xl border-2 text-left transition-all duration-300 ${
                    selectedCategory === category ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"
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
                  className={`p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                    selectedType === type ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"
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
              {[
                { label: "Registration Number", name: "number", type: "text" },
                { label: "Engine Number", name: "engine_number", type: "text" },
                { label: "Chassis Number", name: "chasis_number", type: "text" },
                { label: "Brand", name: "brand", type: "text" },
                { label: "Tax Expiry Date", name: "tax_expair_date", type: "date" },
                { label: "Insurance Expiry Date", name: "insurence_expair_date", type: "date" },
                { label: "Pollution Expiry Date", name: "pollution_expair_date", type: "date" },
              ].map(({ label, name, type }) => (
                <div key={name}>
                  <label className="block text-gray-700 font-medium mb-2" htmlFor={name}>
                    {label}
                  </label>
                  <input
                    type={type}
                    id={name}
                    name={name}
                    value={formData[name]}
                    onChange={handleInputChange}
                    className={`w-full p-3 rounded-lg border-2 ${
                      errors[name] ? "border-red-500" : "border-gray-300"
                    } focus:outline-none focus:border-blue-600`}
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                  {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]}</p>}
                </div>
              ))}

              {["tax_doc", "insurance_doc", "pollution_doc"].map((name) => (
                <div key={name}>
                  <label className="block text-gray-700 font-medium mb-2" htmlFor={name}>
                    {name.replace("_", " ").toUpperCase()}
                  </label>
                  <input
                    type="file"
                    id={name}
                    name={name}
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className={`w-full p-3 rounded-lg border-2 ${
                      errors[name] ? "border-red-500" : "border-gray-300"
                    } focus:outline-none focus:border-blue-600`}
                  />
                  {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Continue Button */}
        {selectedVehicle && selectedCategory && selectedType && (
          <div className="flex justify-end mt-8">
            <motion.button
              onClick={handleContinue}
              disabled={Object.keys(errors).length > 0}
              className={`px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors ${
                Object.keys(errors).length > 0 ? "bg-gray-400 text-white cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
              whileHover={{ scale: Object.keys(errors).length > 0 ? 1 : 1.05 }}
              whileTap={{ scale: Object.keys(errors).length > 0 ? 1 : 0.95 }}
            >
              Continue <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default VehicleSelection;
