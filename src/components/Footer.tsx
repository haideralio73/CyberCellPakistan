import React from 'react';
import { Shield, Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-gray-950 border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Mission */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-cyan-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                CyberCellPakistan
              </span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Pakistan's Digital Defense Force - Protecting citizens from cyber threats through education, tools, and support.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/tools" className="text-gray-400 hover:text-cyan-400 transition-colors">Security Tools</Link></li>
              <li><Link to="/emergency" className="text-gray-400 hover:text-cyan-400 transition-colors">Emergency Help</Link></li>
              <li><Link to="/guides" className="text-gray-400 hover:text-cyan-400 transition-colors">Safety Guides</Link></li>
              <li><Link to="/awareness" className="text-gray-400 hover:text-cyan-400 transition-colors">Awareness Center</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-cyan-400 transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Support</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-4 w-4" />
                <span>+92-XXX-XXXXXXX</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-4 w-4" />
                <span>help@cybercellpakistan.org</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 CyberCellPakistan. All rights reserved. | Protecting Digital Pakistan</p>
        </div>
      </div>
    </footer>
  );
}