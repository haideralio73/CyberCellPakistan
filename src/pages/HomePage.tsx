import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, AlertTriangle, Download, GraduationCap, CheckCircle, Heart, Users, Clock } from 'lucide-react';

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
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="flex justify-center mb-8">
              <div className="relative">
                <Shield className="h-24 w-24 text-cyan-400" />
                <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-2xl animate-pulse"></div>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
                Pakistan's Digital Defense Force
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              CyberCellPakistan
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/emergency"
                className="group w-full sm:w-auto px-6 sm:px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25 text-center"
              >
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5" />
                  <span>🚨 Report a Cybercrime</span>
                </div>
              </Link>
              
              <Link
                to="/tools"
                className="group w-full sm:w-auto px-6 sm:px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25 text-center"
              >
                <div className="flex items-center space-x-2">
                  <Download className="h-5 w-5" />
                  <span>🔐 Download Free Security Tools</span>
                </div>
              </Link>
              
              <Link
                to="/awareness"
                className="group w-full sm:w-auto px-6 sm:px-8 py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 text-center"
              >
                <div className="flex items-center space-x-2">
                  <GraduationCap className="h-5 w-5" />
                  <span>🎓 Cyber Awareness Hub</span>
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
            <h2 className="text-3xl font-bold mb-6 text-cyan-400">🎯 Our Mission</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              CyberCellPakistan is a <strong className="text-cyan-400">student-led initiative</strong> by Software Engineering students 
              dedicated to supporting Pakistani citizens facing cybercrime. We provide <strong className="text-green-400">anonymous case preparation</strong>, 
              legal awareness, and affordable 1-on-1 guidance. Our mission is to bridge the gap between victims and law enforcement, 
              offering immediate assistance and clear guidance in both Urdu and English at minimal cost.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              🌟 Why Choose CyberCellPakistan?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Student-led expertise with affordable, anonymous support that goes beyond traditional channels
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
               className="group p-4 sm:p-6 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
              >
                <div className="relative mb-4">
                  <feature.icon className="h-12 w-12 text-cyan-400 group-hover:text-cyan-300 transition-colors group-hover:scale-110 transform duration-300" />
                  <div className="absolute inset-0 bg-cyan-400/10 rounded-full blur-xl group-hover:bg-cyan-400/30 transition-all"></div>
                </div>
               <h3 className="text-lg sm:text-xl font-semibold mb-3 text-white">{feature.title}</h3>
               <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mental Support Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Heart className="h-16 w-16 text-pink-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-6 text-pink-400">💝 Emotional & Mental Support</h2>
            <p className="text-lg text-gray-300 mb-8">
              "You are not alone. We care for your digital and mental safety."
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-8">
              <div className="bg-gray-800/50 p-6 rounded-xl border border-pink-500/20">
                <h3 className="font-semibold text-pink-400 mb-2">🌸 Rozan Helpline</h3>
                <p className="text-gray-300">0800-22444 / 0303-4442288</p>
              </div>
              <div className="bg-gray-800/50 p-6 rounded-xl border border-pink-500/20">
                <h3 className="font-semibold text-pink-400 mb-2">🌺 Umang Pakistan</h3>
                <a href="https://www.umangpakistan.org" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  www.umangpakistan.org
                </a>
              </div>
              <div className="bg-gray-800/50 p-6 rounded-xl border border-pink-500/20">
                <h3 className="font-semibold text-pink-400 mb-2">🆘 Suicide Prevention Hotline</h3>
                <p className="text-gray-300">042-35761999</p>
              </div>
              <div className="bg-gray-800/50 p-6 rounded-xl border border-pink-500/20">
                <h3 className="font-semibold text-pink-400 mb-2">🕐 24/7 Support</h3>
                <p className="text-gray-300">Emotional support after cyber trauma</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-6 rounded-xl border border-purple-500/30">
              <h3 className="text-xl font-bold text-purple-400 mb-3">💰 Affordable Professional Support</h3>
              <p className="text-gray-300 mb-4">
                Get personalized guidance from our cybersecurity experts at student-friendly rates:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300">Free general guidance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300">Rs. 100-500 private sessions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300">Anonymous case preparation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300">No hidden charges</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}