import React from 'react';
import { Shield, Instagram, Mail, Phone, Heart, Users, BookOpen, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function DesktopFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 border-t border-cyan-500/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Logo and Mission */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="col-span-1 sm:col-span-2 lg:col-span-2"
          >
            <div className="flex items-center space-x-4 mb-6 md:mb-8">
              <div className="relative">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/25">
                  <Shield className="h-7 w-7 md:h-9 md:w-9 text-white" />
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-xl opacity-20 animate-pulse"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  CyberCellPakistan
                </span>
                <span className="text-sm text-cyan-300 font-medium tracking-wide">Digital Defense Force</span>
              </div>
            </div>
            <p className="text-gray-300 mb-6 md:mb-8 max-w-lg leading-relaxed text-base md:text-lg">
              Pakistan's premier cybersecurity organization dedicated to protecting citizens from digital threats through comprehensive education, advanced tools, and 24/7 support services.
            </p>
            <div className="flex items-center space-x-4 mt-6 md:mt-8">
              <a 
                href="https://instagram.com/cybercell_pakistan" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 text-white px-6 py-3 rounded-xl transition-all duration-300 text-sm font-semibold shadow-xl hover:shadow-2xl hover:shadow-pink-500/25 transform hover:scale-105"
              >
                <Instagram className="h-5 w-5" />
                <span>Follow @cybercell_pakistan</span>
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 sm:mt-0"
          >
            <h3 className="text-white font-bold mb-6 md:mb-8 flex items-center space-x-3 text-lg md:text-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span>Quick Navigation</span>
            </h3>
            <div className="space-y-3 md:space-y-4">
              {[
                { to: '/tools', label: 'Security Tools', icon: Shield, color: 'from-blue-500 to-cyan-500', desc: 'Advanced protection tools' },
                { to: '/emergency', label: 'Emergency Help', icon: AlertTriangle, color: 'from-red-500 to-pink-500', desc: '24/7 crisis support' },
                { to: '/guides', label: 'Safety Guides', icon: BookOpen, color: 'from-green-500 to-emerald-500', desc: 'Step-by-step protection' },
                { to: '/awareness', label: 'Awareness Center', icon: Users, color: 'from-purple-500 to-violet-500', desc: 'Educational resources' },
                { to: '/terms', label: 'Terms & Conditions', icon: Shield, color: 'from-cyan-500 to-blue-500', desc: 'Legal information' },
                { to: '/about', label: 'About Us', icon: Users, color: 'from-pink-500 to-rose-500', desc: 'Our mission & team' },
              ].map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link 
                    to={link.to} 
                    className="group block p-4 rounded-xl bg-gray-800/40 hover:bg-gray-700/60 border border-transparent hover:border-gray-600/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 bg-gradient-to-r ${link.color} rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                        <link.icon className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-white group-hover:text-cyan-300 transition-colors">{link.label}</div>
                        <div className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">{link.desc}</div>
                      </div>
                      <div className="text-gray-500 group-hover:text-cyan-400 transition-colors opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                        →
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-6 sm:mt-0"
          >
            <h3 className="text-white font-bold mb-6 md:mb-8 flex items-center space-x-3 text-lg md:text-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <span>Contact & Support</span>
            </h3>
            <div className="space-y-4">
              {/* WhatsApp */}
              <a 
                href="https://wa.me/923219848276" 
                className="group block p-4 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 hover:border-green-400/50 hover:from-green-500/20 hover:to-emerald-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/20"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 flex-shrink-0">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-white group-hover:text-green-300 transition-colors text-sm">+92 321 9848276</div>
                    <div className="text-xs text-green-400 group-hover:text-green-300 transition-colors">WhatsApp 24/7 Support</div>
                  </div>
                  <div className="text-green-400 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-sm font-medium">
                    Chat
                  </div>
                </div>
              </a>

              {/* Instagram */}
              <a 
                href="https://instagram.com/cybercell_pakistan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group block p-4 rounded-xl bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/30 hover:border-pink-400/50 hover:from-pink-500/20 hover:to-purple-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/20"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 flex-shrink-0">
                    <Instagram className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-white group-hover:text-pink-300 transition-colors text-sm">@cybercell_pakistan</div>
                    <div className="text-xs text-pink-400 group-hover:text-pink-300 transition-colors">Follow for updates</div>
                  </div>
                  <div className="text-pink-400 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-sm font-medium">
                    Follow
                  </div>
                </div>
              </a>

              {/* Response Time Info */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-400 mb-1">Fast</div>
                  <div className="text-xs font-semibold text-white mb-1">Response Time</div>
                  <div className="text-xs text-blue-300">Under 24 hours</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 md:mt-20 border-t border-gray-700/50 pt-8 md:pt-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-3 mb-3">
                <div className="w-4 h-4 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex-shrink-0 shadow-lg"></div>
                <span className="text-sm font-semibold text-white">&copy; {currentYear} CyberCell Pakistan</span>
              </div>
              <p className="text-xs text-gray-400">Empowering Pakistan's digital safety</p>
            </div>

            {/* Quick Stats */}
            <div className="text-center">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-cyan-400">24/7</div>
                  <div className="text-xs text-gray-400">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-400">&lt;24h</div>
                  <div className="text-xs text-gray-400">Response</div>
                </div>
              </div>
            </div>

            {/* Additional Links */}
            <div className="text-center md:text-right">
              <div className="flex flex-col space-y-2">
                <a href="/privacy" className="text-xs text-gray-400 hover:text-cyan-400 transition-colors">Privacy Policy</a>
                <a href="/terms" className="text-xs text-gray-400 hover:text-cyan-400 transition-colors">Terms of Service</a>
                <a href="/cookies" className="text-xs text-gray-400 hover:text-cyan-400 transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
