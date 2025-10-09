import { useState } from "react";
import useVehicleRegistrationStore from "../store/RegistrationStore";
import { AxiosInstance } from "../../utils/AxiosInstance";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const fileTypes = [
  { 
    name: "PAN Card", 
    key: "pan",
    icon: "description",
    description: "Upload your PAN card for identity verification"
  },
  { 
    name: "Aadhar Card", 
    key: "aadhar",
    icon: "badge",
    description: "Upload your Aadhar card for address proof"
  },
  { 
    name: "Driving License", 
    key: "licence",
    icon: "card_membership",
    description: "Upload your valid driving license"
  },
];

function ContinueSignUp() {
  const Navigate = useNavigate();
  const userID = useVehicleRegistrationStore((state) => state.userId);
  const [files, setFiles] = useState({ pan: [], aadhar: [], licence: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const handleFileChange = (event, key) => {
    const newFiles = Array.from(event.target.files);
    setFiles((prev) => ({
      ...prev,
      [key]: [...prev[key], ...newFiles],
    }));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const formData = new FormData();
    Object.keys(files).forEach((key) => {
      files[key].forEach((file) => formData.append(key, file));
    });
    try {
      const res = await AxiosInstance.put(`/user/verifydocs/${userID}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.status === 200 || res.status === 201) {
        Navigate("/complete");
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Document Verification</h2>
          <p className="text-lg text-gray-600">Please upload the required documents to complete your registration</p>
        </motion.div>

        <form onSubmit={handleUpload} className="space-y-8">
          <div className="grid gap-8 md:grid-cols-1">
            {fileTypes.map(({ name, key, description }, index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
                    <p className="text-gray-500 text-sm mb-4">{description}</p>
                    <div className="relative">
                      <input
                        type="file"
                        name={key}
                        onChange={(e) => handleFileChange(e, key)}
                        multiple
                        className="hidden"
                        id={`file-${key}`}
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      <label
                        htmlFor={`file-${key}`}
                        className="inline-flex items-center px-4 py-2 border border-blue-300 rounded-md shadow-sm text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
                      >
                        <span className="material-icons mr-2">upload_file</span>
                        Choose Files
                      </label>
                    </div>
                    {files[key].length > 0 && (
                      <motion.ul 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-4 space-y-2"
                      >
                        {files[key].map((file, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <span className="material-icons mr-2 text-green-500">✔️</span>
                            <span className="truncate">{file.name}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <button
              type="submit"
              disabled={loading}
              className={`w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-white ${
                loading 
                  ? 'bg-blue-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
              } transition-colors duration-300`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Uploading Documents...
                </>
              ) : (
                <>
                  <p className="material-icons mr-2 uppercase">Submit Documents</p>
                </>
              )}
            </button>
          </motion.div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-md"
            >
              <div className="flex">
                <span className="material-icons text-red-500 mr-2">error</span>
                <p className="text-red-700">{error}</p>
              </div>
            </motion.div>
          )}
        </form>
      </div>
    </motion.div>
  );
}

export default ContinueSignUp;

