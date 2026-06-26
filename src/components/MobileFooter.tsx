import React from 'react';
import { Shield, Instagram, Phone, Home, BookOpen, AlertTriangle, Users, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useResponsive } from '../contexts/ResponsiveContext';

export default function MobileFooter() {
  const { isSmallMobile } = useResponsive();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/tools', label: 'Tools', icon: Shield },
    { to: '/emergency', label: 'Emergency', icon: AlertTriangle },
    { to: '/guides', label: 'Guides', icon: BookOpen },
    { to: '/awareness', label: 'Awareness', icon: Users },
    { to: '/contact', label: 'Contact', icon: MessageCircle },
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-700">
      <div className="px-4 py-6">
        {/* Quick Links - Simple Grid */}
        <div className="mb-6">
          <div className={`grid ${isSmallMobile ? 'grid-cols-2 gap-3' : 'grid-cols-3 gap-4'}`}>
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex flex-col items-center p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <link.icon className="w-5 h-5 text-cyan-400 mb-2" />
                <span className="text-xs text-gray-300 text-center font-medium">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Contact Section - Better Layout */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-300 mb-3 text-center">Contact & Support</h4>
          <div className={`grid ${isSmallMobile ? 'grid-cols-1 gap-3' : 'grid-cols-2 gap-3'}`}>
            {/* WhatsApp */}
            <a 
              href="https://wa.me/923219848276" 
              className="flex flex-col items-center p-4 bg-green-600/10 border border-green-500/20 rounded-lg hover:bg-green-600/20 transition-colors text-center"
            >
              <div className="w-10 h-10 bg-green-600/20 rounded-full flex items-center justify-center mb-2">
                <Phone className="w-5 h-5 text-green-400" />
              </div>
              <div className="text-sm font-medium text-white mb-1">+92 321 9848276</div>
              <div className="text-xs text-green-400">WhatsApp 24/7</div>
            </a>

            {/* Instagram */}
            <a 
              href="https://instagram.com/cybercell_pakistan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center p-4 bg-pink-600/10 border border-pink-500/20 rounded-lg hover:bg-pink-600/20 transition-colors text-center"
            >
              <div className="w-10 h-10 bg-pink-600/20 rounded-full flex items-center justify-center mb-2">
                <Instagram className="w-5 h-5 text-pink-400" />
              </div>
              <div className="text-sm font-medium text-white mb-1">@cybercell_pakistan</div>
              <div className="text-xs text-pink-400">Follow Us</div>
            </a>
          </div>
        </div>

        {/* Simple Copyright */}
        <div className="text-center pt-4 border-t border-gray-700">
          <div className="text-xs text-gray-400 mb-1">
            &copy; {currentYear} CyberCell Pakistan
          </div>
          <div className="text-xs text-gray-500">
            Digital Defense Force
          </div>
        </div>
      </div>
    </footer>
  );
}
