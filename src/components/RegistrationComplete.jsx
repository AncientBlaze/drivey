import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Download, Share, RefreshCw } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import useVehicleRegistrationStore from '../store/RegistrationStore';
import { FaAppStoreIos, FaGooglePlay } from "react-icons/fa";


const RegistrationComplete = ({ registrationData }) => {
  const { vehicleID, clearRegistration } = useVehicleRegistrationStore();
  const navigate = useNavigate();
  const generateRegistrationNumber = () => {
    const prefix = registrationData.vehicle?.wheelType?.charAt(0).toUpperCase() || 'V';
    const randomNum = Math.floor(Math.random() * 90000) + 10000;
    return `${prefix}RG${randomNum}`;
  };
  useEffect(() => {
    clearRegistration();
  }, []);
  
  const registrationNumber = generateRegistrationNumber();
  
  const handleStartNew = () => {
    navigate('/vehicle-selection');
  };
  
  const handleDownload = () => {
    // In a real application, this would generate and download a PDF certificate
    toast('Registration certificate download would start here as a prototype no download option is available', {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
    })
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

        {/* <motion.div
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
        </motion.div> */}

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
            Need help? Contact our support team at <a href="mailto:support@SocialDrive.in" className="text-blue-600 hover:underline">support@SocialDrive.in</a> or call us at <a href="tel:1234567890" className="text-blue-600 hover:underline">123-456-7890</a>.
          </p>
        </motion.div>
        {/* Mobile app download CTA - added visual prompt to continue on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-6 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-2xl font-bold">Continue on Mobile</h3>
              <p className="mt-2 text-sm opacity-90">
                For the best experience, download our mobile app to access your certificate, manage registrations, and get live updates. Tap a store below or scan the QR code to continue on your phone.
              </p>

              <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg shadow hover:opacity-90 transition-opacity"
                  aria-label="Download on the App Store"
                >
                  <FaAppStoreIos />
                  <span className="text-sm">App Store</span>
                </a>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg shadow hover:opacity-90 transition-opacity"
                  aria-label="Get it on Google Play"
                >
                  <FaGooglePlay />
                  <span className="text-sm">Google Play</span>
                </a>
              </div>
            </div>

            <div className="flex-shrink-0 flex items-center gap-4">
              <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center shadow-inner">
                {/* QR placeholder - replace with dynamic QR when available */}
                <div className="text-xs text-gray-700">QR</div>
              </div>
              <div className="text-xs opacity-90">Scan to open in mobile</div>
            </div>
          </div>
        </motion.div>
        <ToastContainer />
      </div>
    </motion.div>
  );
};

export default RegistrationComplete;
