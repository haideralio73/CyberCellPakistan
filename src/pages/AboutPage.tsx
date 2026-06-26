import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Heart, Lightbulb, Lock } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#101624] via-[#181f2e] to-[#101624]">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          About CyberCell Pakistan
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Student-led. Empathy-driven. Pakistan’s digital defense force for everyone.
        </p>
      </motion.div>

      {/* Our Story Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="max-w-3xl mx-auto mb-16 p-8 bg-gray-800/60 rounded-xl border border-cyan-500/20 shadow-lg"
      >
        <h2 className="text-2xl font-bold text-cyan-400 mb-4 flex items-center justify-center gap-2">
          <Shield className="h-7 w-7 text-cyan-400" /> Our Story
        </h2>
        <p className="text-gray-200 text-lg leading-relaxed mb-4">
          CyberCell Pakistan was founded by students who saw real people—friends, family, classmates—struggling with cybercrime, blackmail, and online harassment. We realized that most victims felt alone, confused, and afraid to seek help.
        </p>
        <p className="text-gray-300 text-base leading-relaxed">
          We started CyberCell to change that. Our mission: make digital safety, support, and justice accessible to everyone in Pakistan, no matter their background or tech skills. We’re not just a tech group—we’re a movement for empathy, empowerment, and real-world impact.
        </p>
      </motion.div>

      {/* Meet the Founders Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="max-w-3xl mx-auto mb-16 p-8 bg-gray-800/60 rounded-xl border border-cyan-500/20 shadow-lg"
      >
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center justify-center gap-2">
          <Users className="h-7 w-7 text-cyan-400" /> Meet the Founders
        </h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-cyan-900 flex items-center justify-center mb-3">
              <Users className="w-10 h-10 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Haider Ali</h3>
            <p className="text-gray-400 text-sm">Co-Founder<br />Software Engineering Student</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-cyan-900 flex items-center justify-center mb-3">
              <Users className="w-10 h-10 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Nauman Shah</h3>
            <p className="text-gray-400 text-sm">Co-Founder<br />Software Engineering Student</p>
          </div>
        </div>
        <div className="mt-8 text-gray-200 text-base leading-relaxed text-center">
          <p>
            We started CyberCell Pakistan because we see daily life cybercrime cases—blackmailing, harassment, and more—in schools, colleges, and universities. Most people are afraid to take action, and many don’t know how. We’re here to help, guide, and empower anyone facing digital threats. You’re not alone—reach out, and we’ll help you take the right steps.
          </p>
        </div>
      </motion.div>
    </div>
  );
} 