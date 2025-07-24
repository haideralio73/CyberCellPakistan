import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, MapPin, Send, Facebook, Instagram, Twitter } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            📞 Contact Our Team
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Get in touch with our student-led cybersecurity team. We're here to help you with any cybersecurity concerns or questions at affordable rates.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6 sm:p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-none"
                  placeholder="Describe your cybersecurity concern or question..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                <Send className="h-5 w-5" />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Methods */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
              
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="relative">
                    <MessageSquare className="h-8 w-8 text-green-400" />
                    <div className="absolute inset-0 bg-green-400/20 rounded-full blur-lg"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">WhatsApp Support</h3>
                    <p className="text-gray-400">+92-XXX-XXXXXXX</p>
                    <p className="text-sm text-green-400">24/7 Confidential Support</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="relative">
                    <Phone className="h-8 w-8 text-cyan-400" />
                    <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-lg"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Phone Support</h3>
                    <p className="text-gray-400">+92-XXX-XXXXXXX</p>
                    <p className="text-sm text-cyan-400">Mon-Fri, 9 AM - 6 PM</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="relative">
                    <Mail className="h-8 w-8 text-purple-400" />
                    <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-lg"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Email Support</h3>
                    <p className="text-gray-400">help@cybercellpakistan.org</p>
                    <p className="text-sm text-purple-400">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="relative">
                    <MapPin className="h-8 w-8 text-red-400" />
                    <div className="absolute inset-0 bg-red-400/20 rounded-full blur-lg"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Office Location</h3>
                    <p className="text-gray-400">Islamabad, Pakistan</p>
                    <p className="text-sm text-red-400">Serving all of Pakistan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Follow Us</h2>
              
              <div className="flex space-x-6">
                <a
                  href="#"
                  className="group p-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-all duration-300"
                >
                  <Facebook className="h-6 w-6 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="#"
                  className="group p-3 bg-pink-500/20 hover:bg-pink-500/30 text-pink-400 rounded-lg transition-all duration-300"
                >
                  <Instagram className="h-6 w-6 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="#"
                  className="group p-3 bg-blue-400/20 hover:bg-blue-400/30 text-blue-400 rounded-lg transition-all duration-300"
                >
                  <Twitter className="h-6 w-6 group-hover:scale-110 transition-transform" />
                </a>
              </div>
              
              <p className="text-gray-400 mt-4 text-sm">
                Stay updated with the latest cybersecurity news and alerts
              </p>
            </div>

            {/* Emergency Notice */}
            <div className="bg-gradient-to-r from-red-900/20 to-orange-900/20 rounded-xl border border-red-500/20 p-6">
              <h3 className="text-lg font-bold text-red-400 mb-2">🚨 Emergency Support</h3>
              <p className="text-gray-300 text-sm">
                If you're experiencing an active cyber attack or immediate threat, use our WhatsApp emergency line 
                for instant assistance. We respond to emergency situations within minutes.
              </p>
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-400 mb-8">
            Before contacting us, you might find answers to common questions in our FAQ section.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
            View FAQ
          </button>
        </motion.div>
      </div>
    </div>
  );
}