import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import MatrixBackground from './MatrixBackground';

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

export default function Layout({ children, className = '' }: LayoutProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg relative overflow-x-hidden">
      {/* Animated Background */}
      <MatrixBackground />
      
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className={`pt-16 md:pt-20 lg:pt-24 pb-8 ${className}`}
      >
        <div className="container-pro">
          {children}
        </div>
      </motion.main>
      
      {/* Footer */}
      <Footer />
      
      {/* WhatsApp Float Button */}
      <WhatsAppFloat />
      
      {/* Minimal Floating Elements for Visual Appeal */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden hidden lg:block">
        {/* Single Subtle Floating Orb */}
        <motion.div
          className="absolute top-1/4 right-1/6 w-2 h-2 bg-cyan-400/20 rounded-full"
          animate={{
            y: [0, -10, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-primary origin-left z-50"
        style={{
          scaleX: scrollProgress / 100,
        }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}