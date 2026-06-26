import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Shield, 
  AlertTriangle, 
  Download, 
  GraduationCap, 
  CheckCircle, 
  Heart, 
  Users, 
  Clock,
  MessageCircle,
  Star,
  BookOpen,
  Lock
} from 'lucide-react';

export default function HomePage() {
  const features = [
    { icon: Users, title: '1-on-1 Guidance', description: 'Personal support for your unique situation' },
    { icon: Clock, title: 'Fast Response', description: 'We reply faster than traditional channels' },
    { icon: Shield, title: 'Expert Assistance', description: 'FIA/NCCIA procedures explained clearly' },
    { icon: CheckCircle, title: 'Case Preparation', description: 'Help you build strong evidence' },
    { icon: Heart, title: 'Anonymous Support', description: 'Your privacy and confidentiality protected' },
    { icon: Users, title: 'Free WhatsApp Support', description: '24/7 confidential help via WhatsApp' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-8 md:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="flex justify-center mb-6 md:mb-8">
              <div className="relative">
                <Shield className="h-12 w-12 md:h-16 md:w-16 text-cyan-400" />
                <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl animate-pulse"></div>
              </div>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 px-2">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
                Pakistan's Digital Defense Force
              </span>
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 md:mb-8 max-w-3xl mx-auto px-4">
              CyberCellPakistan
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center mt-6 md:mt-8 px-4">
              <Link
                to="/emergency"
                className="group w-full sm:w-auto px-4 sm:px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25 text-center min-h-[44px] flex items-center justify-center text-sm md:text-base"
              >
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 md:h-5 md:w-5" />
                  <span>Report a Cybercrime</span>
                </div>
              </Link>
              
              <Link
                to="/tools"
                className="group w-full sm:w-auto px-4 sm:px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25 text-center min-h-[44px] flex items-center justify-center text-sm md:text-base"
              >
                <div className="flex items-center space-x-2">
                  <Download className="h-4 w-4 md:h-5 md:w-5" />
                  <span>Download Free Security Tools</span>
                </div>
              </Link>
              
              <Link
                to="/awareness"
                className="group w-full sm:w-auto px-4 sm:px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 text-center min-h-[44px] flex items-center justify-center text-sm md:text-base"
              >
                <div className="flex items-center space-x-2">
                  <GraduationCap className="h-4 w-4 md:h-5 md:w-5" />
                  <span>Cyber Awareness Hub</span>
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-cyan-400">Our Mission</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              CyberCellPakistan is a <strong className="text-cyan-400">student-led initiative</strong> by Software Engineering students 
              dedicated to supporting Pakistani citizens facing cybercrime. We provide <strong className="text-green-400">anonymous case preparation</strong>, 
              legal awareness, and 1-on-1 guidance. Our mission is to bridge the gap between victims and law enforcement, 
              offering immediate assistance and clear guidance in both Urdu and English.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-900/10 to-purple-900/10 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-20"></div>
        
        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full mb-6"
            >
              <Shield className="h-8 w-8 text-white" />
            </motion.div>
            
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              Our Services
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left px-2">
              {/* Emotional Support Service */}
                              <motion.div 
                className="group bg-gray-800/60 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-4 md:p-6 shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:border-cyan-500/40"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-lg flex items-center justify-center">
                    <Heart className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-pink-400">Emotional Support Service</h3>
                </div>
                <ul className="list-disc list-inside text-gray-400 text-sm space-y-2 mb-4">
                  <li>One-on-one confidential counseling for victims of cybercrime</li>
                  <li>Emotional resilience coaching and stress management</li>
                  <li>Guidance on coping strategies and mental well-being</li>
                  <li>Support provided by trained peer counselors</li>
                </ul>
                <Link
                  to="/contact"
                  className="flex items-center space-x-2 text-pink-400 hover:text-pink-300 transition-colors text-sm font-medium group-hover:underline w-fit"
                >
                  <MessageCircle className="h-4 w-4 flex-shrink-0" />
                  <span>Contact Us for Service</span>
                </Link>
              </motion.div>
              
              {/* Help in Case Preparation Service */}
              <motion.div 
                className="group bg-gray-800/60 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-4 md:p-6 shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:border-cyan-500/40"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-cyan-400">Help in Case Preparation Service</h3>
                </div>
                <ul className="list-disc list-inside text-gray-400 text-sm space-y-2 mb-4">
                  <li>Comprehensive assistance in preparing your cybercrime case file</li>
                  <li>Expert help in collecting, organizing, and presenting digital evidence</li>
                  <li>Drafting formal complaints for FIA/NCCIA submission</li>
                  <li>Guidance on follow-up steps and legal process navigation</li>
                </ul>
                <Link
                  to="/contact"
                  className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium group-hover:underline w-fit"
                >
                  <MessageCircle className="h-4 w-4 flex-shrink-0" />
                  <span>Contact Us for Service</span>
                </Link>
              </motion.div>
              
              {/* Private Cyber Security Consultation Service */}
              <motion.div 
                className="group bg-gray-800/60 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-4 md:p-6 shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:border-cyan-500/40"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
                    <Lock className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-purple-400">Private Cyber Security Consultation</h3>
                </div>
                <ul className="list-disc list-inside text-gray-400 text-sm space-y-2 mb-4">
                  <li>1-on-1 private session with a cybersecurity expert</li>
                  <li>Personalized advice for your digital safety</li>
                  <li>Device and account security checkup</li>
                  <li>Guidance on preventing future attacks</li>
                </ul>
                <Link
                  to="/contact"
                  className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors text-sm font-medium group-hover:underline w-fit"
                >
                  <MessageCircle className="h-4 w-4 flex-shrink-0" />
                  <span>Contact Us for Service</span>
                </Link>
              </motion.div>
              
              {/* General Cyber Awareness Session */}
              <motion.div 
                className="group bg-gray-800/60 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-4 md:p-6 shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:border-cyan-500/40"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-300 to-blue-300 rounded-lg flex items-center justify-center">
                    <GraduationCap className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-cyan-300">General Cyber Awareness Session</h3>
                </div>
                <ul className="list-disc list-inside text-gray-400 text-sm space-y-2 mb-4">
                  <li>Interactive session on digital safety basics</li>
                  <li>Awareness about common online threats</li>
                  <li>Best practices for social media and device security</li>
                  <li>Q&A with cybersecurity students</li>
                </ul>
                <Link
                  to="/contact"
                  className="flex items-center space-x-2 text-cyan-300 hover:text-cyan-200 transition-colors text-sm font-medium group-hover:underline w-fit"
                >
                  <MessageCircle className="h-4 w-4 flex-shrink-0" />
                  <span>Contact Us for Service</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20 px-2 sm:px-4 md:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16 px-2"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-2 md:space-x-3">
                <Star className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 flex-shrink-0" />
                <span className="text-center">Why Choose CyberCellPakistan?</span>
              </div>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-2 sm:px-4 break-words">
              Student-led expertise with confidential, anonymous support that goes beyond traditional channels
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 px-2">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-3 sm:p-4 md:p-6 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
              >
                <div className="relative mb-3 sm:mb-4">
                  <feature.icon className="h-8 w-8 sm:h-10 sm:w-10 text-cyan-400 group-hover:text-cyan-300 transition-colors group-hover:scale-110 transform duration-300" />
                  <div className="absolute inset-0 bg-cyan-400/10 rounded-full blur-xl group-hover:bg-cyan-400/30 transition-all"></div>
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-3 text-white break-words">{feature.title}</h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-400 leading-relaxed break-words">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mental Support Section */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="px-2"
          >
            <Heart className="h-10 w-10 md:h-12 md:w-12 text-pink-400 mx-auto mb-4 md:mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-pink-400">Emotional & Mental Support</h2>
            <p className="text-base md:text-lg text-gray-300 mb-6 md:mb-8 px-4">
              "You are not alone. We care for your digital and mental safety."
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-left mb-6 md:mb-8 px-2">
              <div className="bg-gray-800/50 p-4 md:p-6 rounded-xl border border-pink-500/20">
                <h3 className="font-semibold text-pink-400 mb-2 text-sm md:text-base">Rozan Helpline</h3>
                <p className="text-gray-300 text-sm">0800-22444 / 0303-4442288</p>
              </div>
              <div className="bg-gray-800/50 p-4 md:p-6 rounded-xl border border-pink-500/20">
                <h3 className="font-semibold text-pink-400 mb-2 text-sm md:text-base">Umang Pakistan</h3>
                <a href="https://www.umang.com.pk/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm">
                  www.umang.com.pk
                </a>
              </div>
              <div className="bg-gray-800/50 p-4 md:p-6 rounded-xl border border-pink-500/20">
                <h3 className="font-semibold text-pink-400 mb-2 text-sm md:text-base">Suicide Prevention Hotline</h3>
                <p className="text-gray-300 text-sm">042-35761999</p>
              </div>
              <div className="bg-gray-800/50 p-4 md:p-6 rounded-xl border border-pink-500/20">
                <h3 className="font-semibold text-pink-400 mb-2 text-sm md:text-base">24/7 Support</h3>
                <p className="text-gray-300 text-sm">Emotional support after cyber trauma</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-4 md:p-6 rounded-xl border border-purple-500/30">
              <h3 className="text-lg md:text-xl font-bold text-purple-400 mb-3">Professional Cybersecurity Support</h3>
              <p className="text-gray-300 mb-4 text-sm md:text-base">
                Get personalized guidance from our cybersecurity experts:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-xs md:text-sm mb-6 text-center">
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300">Expert guidance & consultation</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300">Private security sessions</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300">Case preparation assistance</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300">24/7 WhatsApp support</span>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm md:text-base"
              >
                <MessageCircle className="h-4 w-4 md:h-5 md:w-5" />
                <span>Get Professional Support</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}