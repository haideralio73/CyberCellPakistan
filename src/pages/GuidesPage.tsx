import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Camera, FileText, ChevronDown, ChevronUp } from 'lucide-react';

export default function GuidesPage() {
  const [openGuide, setOpenGuide] = useState<number | null>(null);

  const guides = [
    {
      title: '⚠️ Online Blackmailing',
      icon: '⚠️',
      toDo: [
        'Stay calm and don\'t panic',
        'Take screenshots of all threatening messages',
        'Block the blackmailer immediately',
        'Report to NCCIA and CyberCellPakistan',
        'Change all your passwords',
        'Enable two-factor authentication'
      ],
      notToDo: [
        'Don\'t pay any money to blackmailers',
        'Don\'t delete evidence before reporting',
        'Don\'t engage with the blackmailer',
        'Don\'t share intimate content online',
        'Don\'t keep the incident secret from authorities'
      ],
      evidence: [
        'Screenshots of threatening messages',
        'Phone numbers or usernames used',
        'Transaction records if money was demanded',
        'Any photos or videos shared',
        'Communication history'
      ],
      reportTo: 'NCCIA Cybercrime Wing, Local Police, CyberCellPakistan WhatsApp Support'
    },
    {
      title: '💳 Financial Fraud/Scams',
      icon: '💳',
      toDo: [
        'Immediately contact your bank',
        'File a complaint with NCCIA',
        'Block compromised cards/accounts',
        'Report to State Bank of Pakistan',
        'Keep all transaction records',
        'Change banking passwords'
      ],
      notToDo: [
        'Don\'t share OTPs or banking credentials',
        'Don\'t click suspicious banking links',
        'Don\'t delay reporting to your bank',
        'Don\'t use public WiFi for banking',
        'Don\'t ignore unusual transactions'
      ],
      evidence: [
        'Bank transaction statements',
        'Screenshots of fraudulent messages',
        'Phone call records',
        'Email communications',
        'ATM/POS receipts'
      ],
      reportTo: 'Your Bank\'s Fraud Department, NCCIA, State Bank Pakistan, CyberCellPakistan'
    },
    {
      title: '📸 Sextortion',
      icon: '📸',
      toDo: [
        'Document all communications',
        'Contact law enforcement immediately',
        'Seek emotional support',
        'Block the perpetrator',
        'Report social media accounts',
        'Consider legal action'
      ],
      notToDo: [
        'Don\'t pay the extortionist',
        'Don\'t meet in person',
        'Don\'t provide more material',
        'Don\'t delete evidence',
        'Don\'t handle it alone'
      ],
      evidence: [
        'All threatening messages',
        'Video call recordings if possible',
        'Social media profiles',
        'Payment demands',
        'Timeline of events'
      ],
      reportTo: 'NCCIA, Women Protection Helpline (1043), CyberCellPakistan, Local Police'
    },
    {
      title: '😠 Cyberbullying & Harassment',
      icon: '😠',
      toDo: [
        'Document all harassment',
        'Report to platform administrators',
        'Block the harasser',
        'Adjust privacy settings',
        'Seek support from trusted people',
        'Report to authorities if severe'
      ],
      notToDo: [
        'Don\'t retaliate or engage',
        'Don\'t share personal information',
        'Don\'t delete evidence',
        'Don\'t suffer in silence',
        'Don\'t blame yourself'
      ],
      evidence: [
        'Screenshots of harassment',
        'Profile information of harasser',
        'Timestamps of incidents',
        'Witness statements',
        'Platform violation reports'
      ],
      reportTo: 'Platform Support, NCCIA, School/Workplace Authorities, CyberCellPakistan'
    },
    {
      title: '🔐 Account Hacking',
      icon: '🔐',
      toDo: [
        'Change passwords immediately',
        'Enable two-factor authentication',
        'Check account activity',
        'Secure other linked accounts',
        'Report to platform support',
        'Scan for malware'
      ],
      notToDo: [
        'Don\'t use the same password again',
        'Don\'t ignore security notifications',
        'Don\'t delay securing accounts',
        'Don\'t click suspicious recovery links',
        'Don\'t share recovery codes'
      ],
      evidence: [
        'Unauthorized login notifications',
        'Changed account information',
        'Suspicious activity logs',
        'Recovery email confirmations',
        'Screenshots of compromised account'
      ],
      reportTo: 'Platform Support Teams, NCCIA if sensitive data involved, CyberCellPakistan'
    },
    {
      title: '📷 Stolen Photos/Impersonation',
      icon: '📷',
      toDo: [
        'Document the impersonation',
        'Report to the platform',
        'Contact the impersonator if safe',
        'Alert your network',
        'File DCMA takedown requests',
        'Consider legal action'
      ],
      notToDo: [
        'Don\'t ignore the situation',
        'Don\'t delete your own accounts',
        'Don\'t engage aggressively',
        'Don\'t provide more photos',
        'Don\'t handle complex cases alone'
      ],
      evidence: [
        'Screenshots of fake profiles',
        'Original photos for comparison',
        'Communication attempts',
        'Platform violation reports',
        'Witness statements'
      ],
      reportTo: 'Platform Support, NCCIA for serious cases, CyberCellPakistan for guidance'
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            📚 What To Do in Cases Of...
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Interactive guides developed by our cybersecurity experts for handling different types of cyber threats. Each guide provides step-by-step instructions.
          </p>
        </motion.div>

        <div className="space-y-6">
          {guides.map((guide, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 overflow-hidden"
            >
              <button
                onClick={() => setOpenGuide(openGuide === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-700/30 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <span className="text-2xl">{guide.icon}</span>
                  <h2 className="text-xl font-bold text-white">{guide.title}</h2>
                </div>
                {openGuide === index ? (
                  <ChevronUp className="h-6 w-6 text-cyan-400" />
                ) : (
                  <ChevronDown className="h-6 w-6 text-cyan-400" />
                )}
              </button>

              {openGuide === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-gray-700"
                >
                  <div className="p-6 space-y-8">
                    {/* What to Do */}
                    <div>
                      <div className="flex items-center space-x-2 mb-4">
                        <CheckCircle className="h-6 w-6 text-green-400" />
                        <h3 className="text-lg font-semibold text-green-400">What to Do ✅</h3>
                      </div>
                      <ul className="space-y-2">
                        {guide.toDo.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What NOT to Do */}
                    <div>
                      <div className="flex items-center space-x-2 mb-4">
                        <XCircle className="h-6 w-6 text-red-400" />
                        <h3 className="text-lg font-semibold text-red-400">What NOT to Do ❌</h3>
                      </div>
                      <ul className="space-y-2">
                        {guide.notToDo.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Evidence to Collect */}
                    <div>
                      <div className="flex items-center space-x-2 mb-4">
                        <Camera className="h-6 w-6 text-cyan-400" />
                        <h3 className="text-lg font-semibold text-cyan-400">Evidence to Collect 📸</h3>
                      </div>
                      <ul className="space-y-2">
                        {guide.evidence.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Where to Report */}
                    <div>
                      <div className="flex items-center space-x-2 mb-4">
                        <FileText className="h-6 w-6 text-purple-400" />
                        <h3 className="text-lg font-semibold text-purple-400">Where to Report 📝</h3>
                      </div>
                      <p className="text-gray-300 bg-gray-700/50 p-3 rounded-lg">{guide.reportTo}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl border border-blue-500/20 text-center"
        >
          <h3 className="text-2xl font-bold text-blue-400 mb-4">Need Personal Guidance?</h3>
          <p className="text-gray-300 mb-4">
            Every situation is unique. For personalized assistance and step-by-step guidance through your specific case,
            contact our WhatsApp support team.
          </p>
          <p className="text-blue-400 font-semibold">We're here to help you through every step of the process.</p>
        </motion.div>
      </div>
    </div>
  );
}