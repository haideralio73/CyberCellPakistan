import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppFloat() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <a
        href="https://wa.me/923001234567"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center space-x-2 sm:space-x-3 bg-green-500 hover:bg-green-600 text-white px-3 sm:px-4 py-2 sm:py-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-green-500/25"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="hidden sm:block font-medium text-sm sm:text-base">WhatsApp Help 24/7</span>
        <span className="block sm:hidden font-medium text-sm">Help</span>
        <div className="absolute inset-0 rounded-full bg-green-400/20 blur-lg group-hover:bg-green-400/30 transition-all"></div>
      </a>
    </motion.div>
  );
}