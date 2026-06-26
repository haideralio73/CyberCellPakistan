import React, { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) {
      const finishTimer = setTimeout(onFinish, 700);
      return () => clearTimeout(finishTimer);
    }
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center min-h-screen bg-[#101624]"
          style={{
            background: 'radial-gradient(ellipse at 50% 40%, rgba(56,189,248,0.10) 0%, rgba(16,22,36,1) 80%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className="flex flex-col items-center justify-center text-center">
            {/* Animated glowing ring around logo */}
            <motion.div
              className="relative mb-8"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            >
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: [0, 0.7, 0.4], scale: [0.7, 1.1, 1] }}
                transition={{ duration: 1.2, delay: 0.15, ease: 'easeInOut' }}
                style={{ pointerEvents: 'none' }}
              >
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                  <circle
                    cx="60" cy="60" r="48"
                    stroke="#22d3ee"
                    strokeWidth="6"
                    strokeDasharray="6 10"
                    opacity="0.7"
                    filter="url(#glow)"
                  />
                  <defs>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                </svg>
              </motion.div>
              <Shield className="w-20 h-20 md:w-24 md:h-24 text-cyan-400 relative z-10" aria-hidden="true" />
            </motion.div>
            {/* Title */}
            <motion.h1
              className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-2"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' }}
            >
              CyberCell <span className="text-cyan-400">Pakistan</span>
            </motion.h1>
            {/* Tagline */}
            <motion.p
              className="text-base md:text-lg text-gray-300 font-medium mb-1 md:mb-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8, ease: 'easeOut' }}
            >
              Pakistan's Digital Defense Force
            </motion.p>
            <motion.p
              className="text-sm text-cyan-400 font-semibold tracking-wide mt-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.05, ease: 'easeOut' }}
            >
              Empowering you to stay safe online
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;