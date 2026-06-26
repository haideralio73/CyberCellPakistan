import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Shield, Clock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import zxcvbn from 'zxcvbn';

const strengthLabels = [
  'Very Weak',
  'Weak',
  'Fair',
  'Good',
  'Strong',
];

const strengthColors = [
  'from-red-500 to-red-600',
  'from-orange-500 to-orange-600',
  'from-yellow-500 to-yellow-600',
  'from-cyan-500 to-cyan-600',
  'from-green-500 to-green-600',
];

const strengthIcons = [
  <XCircle key="very-weak" className="w-5 h-5" />,
  <AlertTriangle key="weak" className="w-5 h-5" />,
  <AlertTriangle key="fair" className="w-5 h-5" />,
  <CheckCircle key="good" className="w-5 h-5" />,
  <Shield key="strong" className="w-5 h-5" />,
];

export default function PasswordStrengthChecker() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const result = zxcvbn(password);
  const score = result.score;
  const feedback = result.feedback;
  const crackTime = result.crack_times_display.offline_slow_hashing_1e4_per_second;

  const getStrengthMessage = (score: number) => {
    switch (score) {
      case 0: return 'This password is extremely vulnerable to attacks';
      case 1: return 'This password can be easily cracked';
      case 2: return 'This password provides minimal protection';
      case 3: return 'This password offers decent security';
      case 4: return 'This password is very secure!';
      default: return 'Enter a password to check strength';
    }
  };

  const getCrackTimeColor = (score: number) => {
    if (score <= 1) return 'text-red-400';
    if (score <= 2) return 'text-orange-400';
    if (score <= 3) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-dark-bg to-darker-bg rounded-2xl border border-cyan-500/20 p-4 sm:p-5 md:p-6 lg:p-8 shadow-2xl w-full max-w-md mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
          className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full mb-4 sm:mb-5 md:mb-6 lg:mb-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 animate-pulse"></div>
          <Shield className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-white relative z-10" />
        </motion.div>
        <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4 md:mb-5 lg:mb-6">
          Password Strength Checker
        </h3>
        <p className="text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl max-w-md mx-auto leading-relaxed">
          Test your password security with advanced analysis
        </p>
      </div>

      {/* Password Input */}
      <div className="relative mb-6">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="w-full px-4 sm:px-5 md:px-6 lg:px-8 py-3 sm:py-4 md:py-5 lg:py-6 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 text-sm sm:text-base md:text-lg lg:text-xl min-h-[48px] sm:min-h-[52px] md:min-h-[56px] lg:min-h-[60px] pr-16 sm:pr-18 md:pr-20 lg:pr-24 backdrop-blur-sm"
        />
        <motion.button
          whileHover={{ scale: 1.05, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 sm:right-5 md:right-6 lg:right-8 inset-y-0 flex items-center justify-center p-2 sm:p-2.5 md:p-3 lg:p-4 text-gray-400 hover:text-cyan-400 transition-all duration-300 rounded-lg hover:bg-gray-700/50 hover:shadow-lg"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? <EyeOff className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" /> : <Eye className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />}
        </motion.button>
      </div>

             {/* Strength Bar */}
       {password && (
         <motion.div
           initial={{ opacity: 0, y: 10, scale: 0.95 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           transition={{ duration: 0.6, ease: "easeOut" }}
           className="mb-6 sm:mb-8 md:mb-10 lg:mb-12"
         >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-400">Strength</span>
            <div className="flex items-center space-x-2">
              {strengthIcons[score]}
              <span className="text-sm font-semibold text-white">
                {strengthLabels[score]}
              </span>
            </div>
          </div>
          
                     <div className="w-full h-3 sm:h-4 md:h-5 lg:h-6 bg-gray-800 rounded-full overflow-hidden border border-gray-600/30 relative">
             <motion.div
               className={`h-full bg-gradient-to-r ${strengthColors[score]} rounded-full shadow-lg relative overflow-hidden`}
               initial={{ width: 0 }}
               animate={{ width: `${((score + 1) / 5) * 100}%` }}
               transition={{ duration: 1.2, ease: "easeOut" }}
             >
               <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-pulse"></div>
             </motion.div>
           </div>
          
                     <motion.p
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.3 }}
             className="text-sm sm:text-base md:text-lg text-gray-300 mt-3 sm:mt-4 md:mt-5 text-center font-medium"
           >
             {getStrengthMessage(score)}
           </motion.p>
        </motion.div>
      )}

             {/* Crack Time */}
       {password && (
         <motion.div
           initial={{ opacity: 0, y: 10, scale: 0.95 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
           className="mb-6 sm:mb-8 md:mb-10 lg:mb-12 p-4 sm:p-5 md:p-6 lg:p-8 bg-gray-800/30 rounded-xl border border-gray-600/20 backdrop-blur-sm relative overflow-hidden"
         >
           <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5"></div>
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-semibold text-cyan-400">Estimated Crack Time</span>
          </div>
                     <div className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold ${getCrackTimeColor(score)} relative z-10`}>
             {crackTime}
           </div>
        </motion.div>
      )}

             {/* Feedback */}
       {password && (
         <AnimatePresence>
           <motion.div
             initial={{ opacity: 0, height: 0, scale: 0.95 }}
             animate={{ opacity: 1, height: 'auto', scale: 1 }}
             exit={{ opacity: 0, height: 0, scale: 0.95 }}
             transition={{ duration: 0.6, ease: "easeOut" }}
             className="mb-6 sm:mb-8 md:mb-10 lg:mb-12 space-y-3 sm:space-y-4 md:space-y-5"
           >
            {feedback.warning && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-start space-x-2 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded-lg"
              >
                <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-yellow-200">{feedback.warning}</span>
              </motion.div>
            )}
            
            {feedback.suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="p-3 bg-green-900/20 border border-green-500/30 rounded-lg"
              >
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm font-semibold text-green-400">Suggestions</span>
                </div>
                <ul className="space-y-1">
                  {feedback.suggestions.map((suggestion: string, i: number) => (
                    <li key={i} className="text-sm text-green-200 flex items-start space-x-2">
                      <span className="text-green-400 mt-1">•</span>
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      )}

             {/* Requirements Checklist */}
       <div className="space-y-4 sm:space-y-5 md:space-y-6">
         <h4 className="text-base sm:text-lg md:text-xl font-semibold text-gray-300 mb-4 sm:mb-5 md:mb-6">Password Requirements</h4>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className={`flex items-center space-x-2 p-2 rounded-lg transition-colors ${
              password.length >= 8 ? 'bg-green-900/20 border border-green-500/30' : 'bg-gray-800/30'
            }`}
          >
            {password.length >= 8 ? (
              <CheckCircle className="w-4 h-4 text-green-400" />
            ) : (
              <XCircle className="w-4 h-4 text-gray-500" />
            )}
            <span className={`text-sm ${password.length >= 8 ? 'text-green-200' : 'text-gray-400'}`}>
              8+ characters
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className={`flex items-center space-x-2 p-2 rounded-lg transition-colors ${
              /[A-Z]/.test(password) ? 'bg-green-900/20 border border-green-500/30' : 'bg-gray-800/30'
            }`}
          >
            {/[A-Z]/.test(password) ? (
              <CheckCircle className="w-4 h-4 text-green-400" />
            ) : (
              <XCircle className="w-4 h-4 text-gray-500" />
            )}
            <span className={`text-sm ${/[A-Z]/.test(password) ? 'text-green-200' : 'text-gray-400'}`}>
              Uppercase
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className={`flex items-center space-x-2 p-2 rounded-lg transition-colors ${
              /[a-z]/.test(password) ? 'bg-green-900/20 border border-green-500/30' : 'bg-gray-800/30'
            }`}
          >
            {/[a-z]/.test(password) ? (
              <CheckCircle className="w-4 h-4 text-green-400" />
            ) : (
              <XCircle className="w-4 h-4 text-gray-500" />
            )}
            <span className={`text-sm ${/[a-z]/.test(password) ? 'text-green-200' : 'text-gray-400'}`}>
              Lowercase
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className={`flex items-center space-x-2 p-2 rounded-lg transition-colors ${
              /[0-9]/.test(password) ? 'bg-green-900/20 border border-green-500/30' : 'bg-gray-800/30'
            }`}
          >
            {/[0-9]/.test(password) ? (
              <CheckCircle className="w-4 h-4 text-green-400" />
            ) : (
              <XCircle className="w-4 h-4 text-gray-500" />
            )}
            <span className={`text-sm ${/[0-9]/.test(password) ? 'text-green-200' : 'text-gray-400'}`}>
              Number
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className={`flex items-center space-x-2 p-2 rounded-lg transition-colors sm:col-span-2 ${
              /[^A-Za-z0-9]/.test(password) ? 'bg-green-900/20 border border-green-500/30' : 'bg-gray-800/30'
            }`}
          >
            {/[^A-Za-z0-9]/.test(password) ? (
              <CheckCircle className="w-4 h-4 text-green-400" />
            ) : (
              <XCircle className="w-4 h-4 text-gray-500" />
            )}
            <span className={`text-sm ${/[^A-Za-z0-9]/.test(password) ? 'text-green-200' : 'text-gray-400'}`}>
              Special character
            </span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
} 