import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Lock, 
  Users, 
  BookOpen, 
  AlertTriangle, 
  MessageCircle,
  Menu,
  X,
  Shield,
  Heart
} from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/', icon: Zap },
  { name: 'Tools', href: '/tools', icon: Lock },
  { name: 'Awareness', href: '/awareness', icon: Users },
  { name: 'Guides', href: '/guides', icon: BookOpen },
  { name: 'Emotional Support', href: '/emotional-support', icon: Heart },
  { name: 'Emergency', href: '/emergency', icon: AlertTriangle },
  { name: 'Contact', href: '/contact', icon: MessageCircle },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-bg/95 backdrop-blur-xl border-b border-cyan-500/20 shadow-lg' 
          : 'bg-dark-bg/90 backdrop-blur-md border-b border-cyan-500/10'
      }`}
    >
      <div className="container-pro">
        <div className="flex items-center justify-between h-16 md:h-20 px-4 sm:px-6">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-3"
          >
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <Shield className="h-8 w-8 md:h-10 md:w-10 text-cyan-400" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-lg md:text-2xl font-bold text-white leading-tight tracking-wide">
                  CyberCell
                </span>
                <span className="text-xs md:text-sm font-medium text-cyan-400 leading-tight tracking-wider uppercase hidden sm:block">
                  Pakistan
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="relative group"
              >
                <Link
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 xl:px-4 py-2 rounded-lg transition-all duration-200 relative ${
                    location.pathname === item.href
                      ? 'text-cyan-400 bg-gray-800/50 border border-cyan-500/30'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800/30'
                  }`}
                >
                  <item.icon className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span className="font-medium text-sm hidden xl:inline">{item.name}</span>
                </Link>
                
                {/* Active indicator */}
                {location.pathname === item.href && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg bg-gray-800/50 border border-gray-600/30 text-white hover:text-cyan-400 transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle mobile menu"
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden border-t border-gray-600/20"
            >
              <div className="py-4 space-y-1 px-4">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                  >
                    <Link
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 min-h-[48px] ${
                        location.pathname === item.href
                          ? 'text-cyan-400 bg-gray-800/50 border border-cyan-500/30'
                          : 'text-gray-300 hover:text-white hover:bg-gray-800/30'
                      }`}
                    >
                      <item.icon className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                      <span className="font-medium text-sm">{item.name}</span>
                      
                      {/* Active indicator for mobile */}
                      {location.pathname === item.href && (
                        <motion.div
                          layoutId="mobileActiveTab"
                          className="w-1 h-6 bg-cyan-400 rounded-full ml-auto"
                          initial={false}
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}