import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, AlertCircle, CheckCircle, Chrome, Microsoft } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [validationState, setValidationState] = useState({});

  const validateField = (name, value) => {
    let error = '';
    let isValid = false;

    switch (name) {
      case 'email':
        if (!value) {
          error = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          error = 'Please enter a valid email address';
        } else {
          isValid = true;
        }
        break;
      case 'password':
        if (!value) {
          error = 'Password is required';
        } else if (value.length < 6) {
          error = 'Password must be at least 6 characters';
        } else {
          isValid = true;
        }
        break;
      default:
        break;
    }

    return { error, isValid };
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    const { error, isValid } = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
    setValidationState(prev => ({ ...prev, [name]: isValid }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      onLogin({
        email: formData.email,
        name: formData.email.split('@')[0],
        avatar: `https://ui-avatars.com/api/?name=${formData.email.split('@')[0]}&background=0ea5e9&color=fff`
      });
      setIsLoading(false);
    }, 1500);
  };

  const handleOAuthLogin = (provider) => {
    setIsLoading(true);
    // Simulate OAuth flow
    setTimeout(() => {
      onLogin({
        email: `user@${provider}.com`,
        name: `${provider} User`,
        avatar: `https://ui-avatars.com/api/?name=${provider}&background=0ea5e9&color=fff`
      });
      setIsLoading(false);
    }, 1000);
  };

  const inputVariants = {
    focus: { scale: 1.02, y: -2 },
    blur: { scale: 1, y: 0 }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-neutral-50 via-blue-50 to-indigo-50">
      <motion.div
        className="w-full max-w-md"
        variants={cardVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo and Title */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Revenue Leakage Detector</h1>
          <p className="text-neutral-600">Powered by GenAI Intelligence</p>
        </motion.div>

        {/* Login Card */}
        <motion.div 
          className="glass-effect rounded-2xl p-8 shadow-2xl"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <motion.div
              variants={inputVariants}
              whileFocus="focus"
              whileBlur="blur"
            >
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-all duration-200 ${
                    errors.email 
                      ? 'border-danger-300 focus:border-danger-500 focus:ring-danger-500' 
                      : validationState.email 
                        ? 'border-success-300 focus:border-success-500 focus:ring-success-500'
                        : 'border-neutral-300 focus:border-primary-500 focus:ring-primary-500'
                  } focus:ring-2 focus:outline-none`}
                  placeholder="Enter your email"
                />
                {validationState.email && (
                  <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-success-500 w-5 h-5" />
                )}
              </div>
              {errors.email && (
                <motion.p 
                  className="text-danger-600 text-sm mt-1 flex items-center"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.email}
                </motion.p>
              )}
            </motion.div>

            {/* Password Input */}
            <motion.div
              variants={inputVariants}
              whileFocus="focus"
              whileBlur="blur"
            >
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-12 py-3 border rounded-lg transition-all duration-200 ${
                    errors.password 
                      ? 'border-danger-300 focus:border-danger-500 focus:ring-danger-500' 
                      : validationState.password 
                        ? 'border-success-300 focus:border-success-500 focus:ring-success-500'
                        : 'border-neutral-300 focus:border-primary-500 focus:ring-primary-500'
                  } focus:ring-2 focus:outline-none`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {validationState.password && (
                  <CheckCircle className="absolute right-12 top-1/2 transform -translate-y-1/2 text-success-500 w-5 h-5" />
                )}
              </div>
              {errors.password && (
                <motion.p 
                  className="text-danger-600 text-sm mt-1 flex items-center"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.password}
                </motion.p>
              )}
            </motion.div>

            {/* Login Button */}
            <motion.button
              type="submit"
              disabled={isLoading || Object.keys(errors).some(key => errors[key]) || !formData.email || !formData.password}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                isLoading || Object.keys(errors).some(key => errors[key]) || !formData.email || !formData.password
                  ? 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
                  : 'btn-primary'
              }`}
              whileHover={!isLoading && Object.keys(errors).every(key => !errors[key]) && formData.email && formData.password ? { scale: 1.02 } : {}}
              whileTap={!isLoading && Object.keys(errors).every(key => !errors[key]) && formData.email && formData.password ? { scale: 0.98 } : {}}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                'Sign In'
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-neutral-500">Or continue with</span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              onClick={() => handleOAuthLogin('google')}
              disabled={isLoading}
              className="flex items-center justify-center px-4 py-3 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors disabled:opacity-50"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Chrome className="w-5 h-5 mr-2 text-red-500" />
              Google
            </motion.button>
            <motion.button
              onClick={() => handleOAuthLogin('microsoft')}
              disabled={isLoading}
              className="flex items-center justify-center px-4 py-3 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors disabled:opacity-50"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Microsoft className="w-5 h-5 mr-2 text-blue-500" />
              Microsoft
            </motion.button>
          </div>

          {/* Demo Login */}
          <div className="mt-6 text-center">
            <button
              onClick={() => handleOAuthLogin('demo')}
              disabled={isLoading}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors disabled:opacity-50"
            >
              Try Demo Mode
            </button>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p 
          className="text-center text-neutral-500 text-sm mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Secure • Enterprise-ready • AI-powered
        </motion.p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
