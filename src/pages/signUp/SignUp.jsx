import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheck,
  FaStar,
  FaWhatsapp,
  FaGlobe,
  FaPhone,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaArrowRight
} from 'react-icons/fa';

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    whatsappNumber: '',
    deliveryCountry: '',
    phoneNumber: '',
    companyName: '',
    address: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1);

  const passwordRequirements = [
    { id: 1, text: 'At least 8 characters', met: false },
    { id: 2, text: 'Contains uppercase letter', met: false },
    { id: 3, text: 'Contains lowercase letter', met: false },
    { id: 4, text: 'Contains number', met: false },
    { id: 5, text: 'Contains special character', met: false },
  ];

  const [requirements, setRequirements] = useState(passwordRequirements);
  const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'China', 'Japan', 'India', 'Australia', 'United Arab Emirates', 'Singapore', 'Other'];

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
      newErrors.phoneNumber = 'Invalid phone number';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.whatsappNumber.trim()) {
      newErrors.whatsappNumber = 'WhatsApp number is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.whatsappNumber.replace(/\D/g, ''))) {
      newErrors.whatsappNumber = 'Invalid WhatsApp number';
    }

    if (!formData.deliveryCountry) {
      newErrors.deliveryCountry = 'Delivery country is required';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const checkPasswordRequirements = (password) => {
    const updatedRequirements = passwordRequirements.map(req => {
      switch (req.id) {
        case 1:
          return { ...req, met: password.length >= 8 };
        case 2:
          return { ...req, met: /[A-Z]/.test(password) };
        case 3:
          return { ...req, met: /[a-z]/.test(password) };
        case 4:
          return { ...req, met: /[0-9]/.test(password) };
        case 5:
          return { ...req, met: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) };
        default:
          return req;
      }
    });
    setRequirements(updatedRequirements);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'password') {
      checkPasswordRequirements(value);
    }

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const nextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (step === 2 && validateStep2()) {
      setIsSubmitting(true);

      try {
        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log('SignUp data:', formData);

        setSuccess(true);

        setFormData({
          fullName: '',
          email: '',
          password: '',
          confirmPassword: '',
          whatsappNumber: '',
          deliveryCountry: '',
          phoneNumber: '',
          companyName: '',
          address: ''
        });
        setRequirements(passwordRequirements);

      } catch (error) {
        console.error('Error signing up:', error);
        setErrors({ submit: 'Error creating account. Please try again.' });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  if (success) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center py-12 px-4">
          <div className="max-w-md w-full">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl p-8 text-center border border-white/10 animate-fade-in">
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                  <FaCheck className="text-white text-4xl" />
                </div>
                <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-xl"></div>
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Account <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Created!</span>
              </h2>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                Welcome to TradeFlow! Your account has been successfully created.
                Check your email for verification to start sourcing products globally.
              </p>
              <div className="space-y-4">
                <Link
                    to="/signin"
                    className="block w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1"
                >
                  Go to Sign In
                </Link>
                <Link
                    to="/"
                    className="block w-full py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
    );
  }

  return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <FaStar className="text-yellow-400" />
              Join Global Trade Community
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Create Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Trading Account
            </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Connect with global suppliers and streamline your import/export operations
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-gradient-to-r from-cyan-500 to-blue-600' : 'bg-white/10'}`}>
                  <span className="font-bold">1</span>
                </div>
                <span className={`font-medium ${step >= 1 ? 'text-white' : 'text-gray-400'}`}>Account Info</span>
              </div>

              <div className="flex-1 h-1 mx-4 bg-white/10">
                <div className={`h-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300 ${step >= 2 ? 'w-full' : 'w-0'}`}></div>
              </div>

              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-gradient-to-r from-cyan-500 to-blue-600' : 'bg-white/10'}`}>
                  <span className="font-bold">2</span>
                </div>
                <span className={`font-medium ${step >= 2 ? 'text-white' : 'text-gray-400'}`}>Security & Contact</span>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl shadow-2xl p-6 md:p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center">
                <FaUser className="text-white text-2xl" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">Sign Up</h2>
                <p className="text-gray-400">Step {step} of 2</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Step 1: Account Information */}
              {step === 1 && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                          <FaUser className="mr-2 text-cyan-400" />
                          Full Name *
                        </label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border ${errors.fullName ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300`}
                            placeholder="John Smith"
                        />
                        {errors.fullName && (
                            <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                          <FaEnvelope className="mr-2 text-blue-400" />
                          Email Address *
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border ${errors.email ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300`}
                            placeholder="john@company.com"
                        />
                        {errors.email && (
                            <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                          <FaPhone className="mr-2 text-green-400" />
                          Phone Number *
                        </label>
                        <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border ${errors.phoneNumber ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300`}
                            placeholder="+1 234 567 8900"
                        />
                        {errors.phoneNumber && (
                            <p className="text-red-400 text-sm mt-1">{errors.phoneNumber}</p>
                        )}
                      </div>

                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                          Company Name *
                        </label>
                        <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border ${errors.companyName ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300`}
                            placeholder="Your Company Inc."
                        />
                        {errors.companyName && (
                            <p className="text-red-400 text-sm mt-1">{errors.companyName}</p>
                        )}
                      </div>
                    </div>
                  </div>
              )}

              {/* Step 2: Security & Contact */}
              {step === 2 && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                          <FaLock className="mr-2 text-purple-400" />
                          Password *
                        </label>
                        <div className="relative">
                          <input
                              type={showPassword ? "text" : "password"}
                              name="password"
                              value={formData.password}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border ${errors.password ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 pr-12`}
                              placeholder="••••••••"
                          />
                          <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-200"
                          >
                            {showPassword ? <FaEyeSlash className="text-lg" /> : <FaEye className="text-lg" />}
                          </button>
                        </div>
                        {errors.password && (
                            <p className="text-red-400 text-sm mt-1">{errors.password}</p>
                        )}

                        {/* Password Requirements */}
                        {formData.password && (
                            <div className="mt-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                              <p className="text-sm font-semibold text-gray-300 mb-3">Password Requirements:</p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {requirements.map((req) => (
                                    <div key={req.id} className="flex items-center">
                                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mr-3 transition-all duration-300 ${
                                          req.met ? 'bg-green-500 shadow-sm' : 'bg-gray-700'
                                      }`}>
                                        {req.met && <FaCheck className="text-white text-xs" />}
                                      </div>
                                      <span className={`text-sm transition-all duration-300 ${
                                          req.met ? 'text-green-400 font-medium' : 'text-gray-400'
                                      }`}>
                                {req.text}
                              </span>
                                    </div>
                                ))}
                              </div>
                            </div>
                        )}
                      </div>

                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                          <FaLock className="mr-2 text-orange-400" />
                          Confirm Password *
                        </label>
                        <div className="relative">
                          <input
                              type={showConfirmPassword ? "text" : "password"}
                              name="confirmPassword"
                              value={formData.confirmPassword}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border ${errors.confirmPassword ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 pr-12`}
                              placeholder="••••••••"
                          />
                          <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-200"
                          >
                            {showConfirmPassword ? <FaEyeSlash className="text-lg" /> : <FaEye className="text-lg" />}
                          </button>
                        </div>
                        {errors.confirmPassword && (
                            <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                          <FaWhatsapp className="mr-2 text-green-400" />
                          WhatsApp Number *
                        </label>
                        <input
                            type="tel"
                            name="whatsappNumber"
                            value={formData.whatsappNumber}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border ${errors.whatsappNumber ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300`}
                            placeholder="+1 234 567 8900"
                        />
                        {errors.whatsappNumber && (
                            <p className="text-red-400 text-sm mt-1">{errors.whatsappNumber}</p>
                        )}
                      </div>

                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                          <FaGlobe className="mr-2 text-cyan-400" />
                          Delivery Country *
                        </label>
                        <select
                            name="deliveryCountry"
                            value={formData.deliveryCountry}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border ${errors.deliveryCountry ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300`}
                        >
                          <option value="" className="bg-gray-800">Select a country</option>
                          {countries.map((country) => (
                              <option key={country} value={country} className="bg-gray-800">
                                {country}
                              </option>
                          ))}
                        </select>
                        {errors.deliveryCountry && (
                            <p className="text-red-400 text-sm mt-1">{errors.deliveryCountry}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                        <FaMapMarkerAlt className="mr-2 text-purple-400" />
                        Address *
                      </label>
                      <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          rows={3}
                          className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border ${errors.address ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300`}
                          placeholder="Street address, city, state, postal code"
                      />
                      {errors.address && (
                          <p className="text-red-400 text-sm mt-1">{errors.address}</p>
                      )}
                    </div>
                  </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t border-white/10">
                <div>
                  {step > 1 && (
                      <button
                          type="button"
                          onClick={prevStep}
                          className="px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300"
                      >
                        ← Back
                      </button>
                  )}
                </div>

                <div>
                  {step < 2 ? (
                      <button
                          type="button"
                          onClick={nextStep}
                          className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
                      >
                        Continue <FaArrowRight />
                      </button>
                  ) : (
                      <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2 ${
                              isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                      >
                        {isSubmitting ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              Creating Account...
                            </>
                        ) : (
                            <>
                              <FaCheck />
                              Create Account
                            </>
                        )}
                      </button>
                  )}
                </div>
              </div>

              {errors.submit && (
                  <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-center">
                    {errors.submit}
                  </div>
              )}

              {/* Sign In Link */}
              <div className="text-center pt-6 border-t border-white/10">
                <p className="text-gray-400">
                  Already have an account?{' '}
                  <Link
                      to="/signin"
                      className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-200 hover:underline"
                  >
                    Sign In Now
                  </Link>
                </p>
              </div>
            </form>
          </div>

          {/* Security Note */}
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center gap-3 text-gray-400 text-sm">
              <FaShieldAlt className="text-green-400" />
              Your information is secure and encrypted
            </div>
            <p className="text-gray-500 text-sm mt-4">
              By creating an account, you agree to our{' '}
              <a href="/terms" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-200">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="/privacy" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-200">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>

        {/* Custom Animations */}
        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }

          .animate-fade-in {
            animation: fade-in 0.5s ease-out;
          }
        `}</style>
      </div>
  );
};

export default SignUp;