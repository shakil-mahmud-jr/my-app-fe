import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaGithub,
  FaArrowRight,
  FaShieldAlt,
  FaUser,
  FaKey,
  FaCheckCircle
} from 'react-icons/fa';

const SignIn = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      console.log('SignIn data:', formData);

      setSuccess(true);

      // Reset form
      setFormData({
        email: '',
        password: ''
      });

    } catch (error) {
      console.error('Error signing in:', error);
      setErrors({ submit: 'Invalid email or password. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Logging in with ${provider}`);
    // Implement social login logic here
  };

  if (success) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center py-12 px-4">
          <div className="max-w-md w-full">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl p-8 text-center border border-white/10 animate-fade-in">
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                  <FaCheckCircle className="text-white text-4xl" />
                </div>
                <div className="absolute -inset-4 bg-green-500/20 rounded-full blur-xl"></div>
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Welcome <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">Back!</span>
              </h2>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                You have successfully signed in. Redirecting you to your dashboard...
              </p>
              <div className="space-y-4">
                <Link
                    to="/dashboard"
                    className="block w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:-translate-y-1"
                >
                  Go to Dashboard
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
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <FaShieldAlt className="text-yellow-400" />
              Secure Login
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Welcome Back
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              to Your Account
            </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Sign in to access your global trade dashboard and continue sourcing products
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl shadow-2xl p-6 md:p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center">
                <FaUser className="text-white text-2xl" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">Sign In</h2>
                <p className="text-gray-400">Access your trading account</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Email */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                  <FaEnvelope className="mr-2 text-cyan-400" />
                  Email Address *
                </label>
                <div className="relative group">
                  <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 pl-12 bg-white/5 backdrop-blur-sm border ${errors.email ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 group-hover:border-white/20`}
                      placeholder="john@company.com"
                  />
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-cyan-400">
                    <FaEnvelope className="text-lg" />
                  </div>
                </div>
                {errors.email && (
                    <p className="text-red-400 text-sm mt-2">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                  <FaLock className="mr-2 text-purple-400" />
                  Password *
                </label>
                <div className="relative group">
                  <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 pl-12 pr-12 bg-white/5 backdrop-blur-sm border ${errors.password ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 group-hover:border-white/20`}
                      placeholder="••••••••"
                  />
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-cyan-400">
                    <FaKey className="text-lg" />
                  </div>
                  <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-200 p-2 hover:bg-white/10 rounded-lg"
                  >
                    {showPassword ? <FaEyeSlash className="text-lg" /> : <FaEye className="text-lg" />}
                  </button>
                </div>
                {errors.password && (
                    <p className="text-red-400 text-sm mt-2">{errors.password}</p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center cursor-pointer group">
                  <div className="relative">
                    <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 ${rememberMe ? 'bg-gradient-to-r from-cyan-500 to-blue-600 border-transparent' : 'border-gray-400 group-hover:border-gray-300'} rounded flex items-center justify-center transition-all duration-200`}>
                      {rememberMe && <FaCheckCircle className="text-white text-xs" />}
                    </div>
                  </div>
                  <span className="ml-3 text-gray-300 group-hover:text-white transition-colors duration-200">Remember me</span>
                </label>

                <Link
                    to="/forgot-password"
                    className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors duration-200 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 ${
                      isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
              >
                {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Signing In...
                    </>
                ) : (
                    <>
                      <span>Sign In</span>
                      <FaArrowRight />
                    </>
                )}
              </button>

              {errors.submit && (
                  <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-center">
                    {errors.submit}
                  </div>
              )}

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-gradient-to-br from-gray-800 to-gray-900 text-gray-400">Or continue with</span>
                </div>
              </div>

              {/* Social Login Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                    type="button"
                    onClick={() => handleSocialLogin('google')}
                    className="w-full inline-flex justify-center items-center py-3 px-4 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm text-white text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                >
                  <FaGoogle className="text-red-400 mr-3 group-hover:scale-110 transition-transform duration-200" />
                  Google
                </button>

                <button
                    type="button"
                    onClick={() => handleSocialLogin('github')}
                    className="w-full inline-flex justify-center items-center py-3 px-4 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm text-white text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                >
                  <FaGithub className="text-gray-300 mr-3 group-hover:scale-110 transition-transform duration-200" />
                  GitHub
                </button>
              </div>

              {/* Sign Up Link */}
              <div className="text-center pt-6 border-t border-white/10">
                <p className="text-gray-400">
                  Don't have an account?{' '}
                  <Link
                      to="/signup"
                      className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-200 hover:underline"
                  >
                    Sign Up Now
                  </Link>
                </p>
              </div>
            </form>
          </div>

          {/* Security Note */}
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center gap-3 text-gray-400 text-sm">
              <FaShieldAlt className="text-green-400" />
              Your login information is encrypted and secure
            </div>
          </div>
        </div>

        {/* Custom Animations */}
        <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
      </div>
  );
};

export default SignIn;