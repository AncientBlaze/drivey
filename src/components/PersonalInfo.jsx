import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  User,
  Phone,
  Mail,
  Lock,
  FileText,
} from "lucide-react";
import useVehicleRegistrationStore from "../store/RegistrationStore";
import { AxiosInstance } from "../../utils/AxiosInstance";

const PersonalInfo = () => {
  const navigate = useNavigate();
  const { vehicleId, updatePersonalData, personalData, setUserId } = useVehicleRegistrationStore();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    address: {
      street: "",
      city: "",
      state: "",
      pincode: "",
      policeStation: ""
    },
    panNumber: "",
    aadharNumber: "",
    licenceNumber: "",
    licenceExpDate: "",
    referalNumber: "",
    relation: "",
    emergencyContact: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (personalData) setFormData(personalData);
  }, [personalData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImageChange = (e) => setImageFile(e.target.files[0]);

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "password",
      "address",
      "panNumber",
      "aadharNumber",
      "licenceNumber",
      "licenceExpDate",
      "referalNumber",
      "relation",
    ];
    requiredFields.forEach((field) => {
      if (!formData[field]) newErrors[field] = "This field is required";
    });
    if (!imageFile) newErrors.image = "Profile image is required";
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBack = () => navigate("/vehicle-selection");

  const handleContinue = async () => {
    if (!validateForm()) return;

    if (!vehicleId) {
      setSubmitError("Vehicle not selected. Please go back and select a vehicle.");
      return;
    }

    const submissionData = new FormData();
    submissionData.append("name", `${formData.firstName} ${formData.lastName}`);
    submissionData.append("email", formData.email);
    submissionData.append("phone", formData.phone);
    submissionData.append("password", formData.password);
    Object.entries(formData.address).forEach(([key, value]) => {
      submissionData.append(`address[${key}]`, value);
    });
    submissionData.append("pan_number", formData.panNumber);
    submissionData.append("aadhar_number", formData.aadharNumber);
    submissionData.append("driving_licence_number", formData.licenceNumber);
    submissionData.append("driving_licence_expair_date", formData.licenceExpDate);
    submissionData.append("referal_number", formData.referalNumber);
    submissionData.append("relation", formData.relation);
    submissionData.append("vehicle", vehicleId);
    if (imageFile) submissionData.append("image", imageFile);

    updatePersonalData(formData);
    setLoading(true);
    setSubmitError("");

    try {
      const res = await AxiosInstance.post("/user/registerUser", submissionData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(res.data);
      setUserId(res.data.id);

      navigate("/continue-signup");
    } catch (error) {
      console.error(error);
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong during registration";
      setSubmitError(msg);
    } finally {
      setLoading(false);
    }
  };


  const personalFields = [
    { label: "First Name", name: "firstName", type: "text", icon: User },
    { label: "Last Name", name: "lastName", type: "text", icon: User },
    { label: "Email", name: "email", type: "email", icon: Mail },
    { label: "Phone", name: "phone", type: "tel", icon: Phone },
    { label: "Password", name: "password", type: "password", icon: Lock },
    { label: "PAN Number", name: "panNumber", type: "text", icon: FileText },
    { label: "Aadhar Number", name: "aadharNumber", type: "text", icon: FileText },
    { label: "Licence Number", name: "licenceNumber", type: "text", icon: FileText },
    { label: "Referral Number", name: "referalNumber", type: "text" },
    { label: "Relation", name: "relation", type: "text" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-5xl mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Personal Information
        </h2>

        {vehicleId && (
          <p className="text-sm text-blue-600 mb-4 text-center">
            Vehicle ID: <strong>{vehicleId}</strong>
          </p>
        )}

        {submitError && (
          <p className="text-red-500 text-center mb-4">{submitError}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-800 mb-4">
              <User className="w-5 h-5 text-blue-600" /> Personal Details
            </h3>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Image *
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.image ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.image && (
                <p className="text-red-500 text-sm mt-1">{errors.image}</p>
              )}
            </div>

            {personalFields.map(({ label, name, type, icon: Icon }) => (
              <div key={name}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {label} *
                </label>
                <div className="relative">
                  {Icon && <Icon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />}
                  <input
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 ${Icon ? "pl-12" : ""} border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors[name] ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                </div>
                {errors[name] && (
                  <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
                )}
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driving Licence Expiry Date *
              </label>
              <input
                type="date"
                name="licenceExpDate"
                value={formData.licenceExpDate}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.licenceExpDate ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.licenceExpDate && (
                <p className="text-red-500 text-sm mt-1">{errors.licenceExpDate}</p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-800 mb-4">
              <MapPin className="w-5 h-5 text-blue-600" /> Address Information
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Street *
              </label>
              <input
                type="text"
                name="street"
                value={formData.address.street}
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    address: { ...prev.address, street: e.target.value }
                  }))
                }
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.address?.street ? "border-red-500" : "border-gray-300"
                  }`}
                placeholder="Street address"
              />
              {errors.address?.street && (
                <p className="text-red-500 text-sm mt-1">{errors.address.street}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City *
              </label>
              <input
                type="text"
                name="city"
                value={formData.address.city}
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    address: { ...prev.address, city: e.target.value }
                  }))
                }
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.address?.city ? "border-red-500" : "border-gray-300"
                  }`}
                placeholder="City"
              />
              {errors.address?.city && (
                <p className="text-red-500 text-sm mt-1">{errors.address.city}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State *
              </label>
              <input
                type="text"
                name="state"
                value={formData.address.state}
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    address: { ...prev.address, state: e.target.value }
                  }))
                }
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.address?.state ? "border-red-500" : "border-gray-300"
                  }`}
                placeholder="State"
              />
              {errors.address?.state && (
                <p className="text-red-500 text-sm mt-1">{errors.address.state}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pincode *
              </label>
              <input
                type="text"
                name="pincode"
                value={formData.address.pincode}
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    address: { ...prev.address, pincode: e.target.value }
                  }))
                }
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.address?.pincode ? "border-red-500" : "border-gray-300"
                  }`}
                placeholder="Pincode"
              />
              {errors.address?.pincode && (
                <p className="text-red-500 text-sm mt-1">{errors.address.pincode}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Police Station *
              </label>
              <input
                type="text"
                name="policeStation"
                value={formData.address.policeStation}
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    address: { ...prev.address, policeStation: e.target.value }
                  }))
                }
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.address?.policeStation ? "border-red-500" : "border-gray-300"
                  }`}
                placeholder="Police Station"
              />
              {errors.address?.policeStation && (
                <p className="text-red-500 text-sm mt-1">{errors.address.policeStation}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Emergency Contact (Optional)
              </label>
              <input
                type="text"
                name="emergencyContact"
                value={formData.emergencyContact}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Emergency contact phone number"
              />
            </div>
          </div>
          <div className="flex justify-between mt-8">
            <motion.button
              onClick={handleBack}
              className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft className="w-5 h-5" /> Back
            </motion.button>

            <motion.button
              onClick={handleContinue}
              disabled={loading}
              className={`bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition-colors ${loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? "Submitting..." : "Continue"} <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PersonalInfo;
