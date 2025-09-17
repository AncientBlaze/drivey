import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Download, Share, RefreshCw } from 'lucide-react';

const RegistrationComplete = ({ registrationData }) => {
  const navigate = useNavigate();

  // Generate a random registration number
  const generateRegistrationNumber = () => {
    const prefix = registrationData.vehicle?.wheelType?.charAt(0).toUpperCase() || 'V';
    const randomNum = Math.floor(Math.random() * 90000) + 10000;
    return `${prefix}RG${randomNum}`;
  };

  const registrationNumber = generateRegistrationNumber();

  const handleStartNew = () => {
    navigate('/vehicle-selection');
  };

  const handleDownload = () => {
    // In a real application, this would generate and download a PDF certificate
    alert('Registration certificate download would start here');
  };

  const handleShare = () => {
    // In a real application, this would open share options
    if (navigator.share) {
      navigator.share({
        title: 'Vehicle Registration Complete',
        text: `Vehicle registration completed successfully. Registration number: ${registrationNumber}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`Vehicle registration completed! Registration number: ${registrationNumber}`);
      alert('Registration details copied to clipboard');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <CheckCircle className="w-24 h-24 text-green-600 mx-auto mb-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Registration Complete!</h2>
          <p className="text-xl text-gray-600 mb-8">
            Your vehicle has been successfully registered with the authorities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8"
        >
          <h3 className="text-lg font-semibold text-green-800 mb-4">Registration Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div>
              <p className="text-sm text-green-700 font-medium">Registration Number</p>
              <p className="text-2xl font-bold text-green-900">{registrationNumber}</p>
            </div>
            <div>
              <p className="text-sm text-green-700 font-medium">Vehicle Type</p>
              <p className="text-lg font-semibold text-green-900">
                {registrationData.vehicle?.vehicleType}
              </p>
            </div>
            <div>
              <p className="text-sm text-green-700 font-medium">Owner Name</p>
              <p className="text-lg font-semibold text-green-900">
                {registrationData.personal?.firstName} {registrationData.personal?.lastName}
              </p>
            </div>
            <div>
              <p className="text-sm text-green-700 font-medium">Registration Date</p>
              <p className="text-lg font-semibold text-green-900">
                {new Date().toLocaleDateString('en-GB')}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-4"
        >
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-blue-900 mb-2">What happens next?</h4>
            <div className="text-sm text-blue-800 text-left space-y-2">
              <p>• Your registration certificate will be posted to your address within 5-7 working days</p>
              <p>• You can download a temporary certificate below for immediate use</p>
              <p>• Your vehicle is now legally registered and roadworthy</p>
              <p>• Remember to display your registration number as required by law</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              onClick={handleDownload}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-5 h-5" />
              Download Certificate
            </motion.button>

            <motion.button
              onClick={handleShare}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-green-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Share className="w-5 h-5" />
              Share Success
            </motion.button>

            <motion.button
              onClick={handleStartNew}
              className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCw className="w-5 h-5" />
              Register Another Vehicle
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 pt-6 border-t border-gray-200"
        >
          <p className="text-sm text-gray-500">
            Need help? Contact our support team at <a href="mailto:support@vehicleregistration.gov.uk" className="text-blue-600 hover:underline">support@vehicleregistration.gov.uk</a> or call 0300 123 4567
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default RegistrationComplete;
