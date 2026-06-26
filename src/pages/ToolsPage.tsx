import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Shield, Key, Globe, Search, Lock, Smartphone, Trash2, Network, ChevronDown, ChevronUp, Monitor } from 'lucide-react';
import PasswordStrengthChecker from '../PasswordStrengthChecker';
import PhishingEmailDetector from '../PhishingEmailDetector';
import DeviceSecurityChecklist from '../DeviceSecurityChecklist';
import NetworkSecurityScanner from '../NetworkSecurityScanner';

const interactiveTools = [
  {
    name: 'Password Strength Checker',
    component: <PasswordStrengthChecker />,
    icon: Key,
  },
  {
    name: 'Phishing Email Detector',
    component: <PhishingEmailDetector />,
    icon: Search,
  },
  {
    name: 'Device Security Checklist',
    component: <DeviceSecurityChecklist />,
    icon: Shield,
  },
  {
    name: 'Network Security Scanner',
    component: <NetworkSecurityScanner />,
    icon: Network,
  },
];

export default function ToolsPage() {
  const toolCategories = [
    {
      icon: Shield,
      title: 'Antivirus & Malware Removal',
      tools: [
        { name: 'Avast Free Antivirus', description: 'Comprehensive free antivirus protection', link: 'https://www.avast.com/free-antivirus-download' },
        { name: 'Bitdefender Free Edition', description: 'Lightweight, powerful antivirus', link: 'https://www.bitdefender.com/solutions/free.html' },
        { name: 'Malwarebytes Free', description: 'Anti-malware and ransomware protection', link: 'https://www.malwarebytes.com/mwb-download' },
        { name: 'Kaspersky Virus Removal Tool', description: 'Free virus scanner and removal', link: 'https://www.kaspersky.com/downloads/free-virus-removal-tool' }
      ]
    },
    {
      icon: Key,
      title: 'Password Managers',
      tools: [
        { name: 'Bitwarden (Free)', description: 'Open-source password manager', link: 'https://bitwarden.com/download/' },
        { name: 'LastPass', description: 'Popular password management solution', link: 'https://www.lastpass.com/download' },
        { name: 'KeePassXC', description: 'Offline password manager', link: 'https://keepassxc.org/download/' }
      ]
    },
    {
      icon: Globe,
      title: 'VPN Services',
      tools: [
        { name: 'ProtonVPN (Free Plan)', description: 'Privacy-focused VPN service', link: 'https://protonvpn.com/download' },
        { name: 'Windscribe (10GB Free)', description: 'Generous free VPN allowance', link: 'https://windscribe.com/download' },
        { name: 'TunnelBear (Free 500MB)', description: 'User-friendly VPN service', link: 'https://www.tunnelbear.com/download' }
      ]
    },
    {
      icon: Search,
      title: 'Network Tools',
      tools: [
        { name: 'Nmap', description: 'Network discovery and security auditing', link: 'https://nmap.org/download.html' },
        { name: 'Wireshark', description: 'Network protocol analyzer', link: 'https://www.wireshark.org/download.html' },
        { name: 'Angry IP Scanner', description: 'Fast and friendly network scanner', link: 'https://angryip.org/download/' }
      ]
    },
    {
      icon: Search,
      title: 'File & Website Scanners',
      tools: [
        { name: 'VirusTotal', description: 'Analyze suspicious files and URLs', link: 'https://www.virustotal.com/' },
        { name: 'URLVoid', description: 'Website reputation checker', link: 'https://www.urlvoid.com/' },
        { name: 'Hybrid Analysis', description: 'Free malware analysis service', link: 'https://www.hybrid-analysis.com/' }
      ]
    },
    {
      icon: Lock,
      title: 'Encryption Tools',
      tools: [
        { name: 'VeraCrypt', description: 'Disk encryption software', link: 'https://www.veracrypt.fr/en/Downloads.html' },
        { name: 'GnuPG', description: 'Email and file encryption', link: 'https://gnupg.org/download/' },
        { name: '7-Zip', description: 'File archiver with strong encryption', link: 'https://www.7-zip.org/download.html' }
      ]
    },
    {
      icon: Smartphone,
      title: 'Mobile Protection',
      tools: [
        { name: 'Avira Mobile (Android)', description: 'Mobile security for Android', link: 'https://play.google.com/store/apps/details?id=com.avira.android' },
        { name: 'Sophos Intercept X', description: 'Enterprise-grade mobile security', link: 'https://play.google.com/store/apps/details?id=com.sophos.smsec' },
        { name: 'Lookout Security', description: 'Mobile threat protection', link: 'https://play.google.com/store/apps/details?id=com.lookout' }
      ]
    },
    {
      icon: Trash2,
      title: 'Secure File Shredders',
      tools: [
        { name: 'BleachBit', description: 'Clean your system and free disk space', link: 'https://www.bleachbit.org/download' },
        { name: 'Eraser', description: 'Secure file and drive wiping', link: 'https://eraser.heidi.ie/download/' },
        { name: 'DBAN', description: 'Darik\'s Boot and Nuke for drive wiping', link: 'https://dban.org/download' }
      ]
    }
  ];

  const [openTool, setOpenTool] = useState<number | null>(null);

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Shield className="h-16 w-16 text-cyan-400" />
              <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 px-2">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Security Tools & Resources
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 mb-8 max-w-3xl mx-auto px-2 break-words">
            Free cybersecurity tools, interactive scanners, and trusted software to protect your digital life.
          </p>
        </motion.div>

        {/* Interactive Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 md:mb-8 text-center text-cyan-400 px-2">Interactive Security Tools</h2>
          
          {/* Mobile Compatibility Note */}
          <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-3 md:p-4 mb-6 md:mb-8 mx-2">
            <div className="flex items-center space-x-3 mb-2">
              <Monitor className="h-5 w-5 text-yellow-400 flex-shrink-0" />
              <h3 className="text-base md:text-lg font-semibold text-yellow-300">Desktop Recommended</h3>
            </div>
            <p className="text-gray-300 text-xs sm:text-sm break-words">
              For the best experience with interactive tools, we recommend using a desktop computer or laptop. 
              Some features may be limited on mobile devices.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {interactiveTools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenTool(openTool === index ? null : index)}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between hover:bg-gray-700/30 transition-colors rounded-t-xl"
                >
                  <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                    <tool.icon className="h-6 w-6 sm:h-8 sm:w-8 text-cyan-400 flex-shrink-0" />
                    <h3 className="text-lg sm:text-xl font-semibold text-white break-words">{tool.name}</h3>
                  </div>
                  <div className="flex-shrink-0 ml-3">
                    {openTool === index ? (
                      <ChevronUp className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400" />
                    )}
                  </div>
                </button>
                
                <AnimatePresence>
                  {openTool === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 sm:p-6 pt-0">
                        {tool.component}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {toolCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-3 sm:p-4 lg:p-6"
            >
              <div className="flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6">
                <div className="relative">
                  <category.icon className="h-6 w-6 sm:h-8 sm:w-8 text-cyan-400" />
                  <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-lg"></div>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white">{category.title}</h2>
              </div>

              <div className="space-y-4">
                {category.tools.map((tool, toolIndex) => (
                  <motion.div
                    key={toolIndex}
                    whileHover={{ scale: 1.02 }}
                    className="group p-4 bg-gray-700/50 rounded-lg border border-gray-600/50 hover:border-cyan-500/50 transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors text-sm sm:text-base">
                          {tool.name}
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm mt-1">{tool.description}</p>
                      </div>
                      <a
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-end sm:self-auto sm:ml-4 p-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-lg transition-colors group-hover:scale-110 transform duration-200 w-fit flex-shrink-0"
                      >
                        <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 p-4 sm:p-6 lg:p-8 bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-xl border border-yellow-500/20 mx-2"
        >
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-400 mb-3 sm:mb-4 text-center">Important Security Reminder</h3>
          <p className="text-gray-300 text-sm sm:text-base text-center break-words">
            Always download software from official websites only. Verify digital signatures when possible. 
            If you're unsure about any tool, contact our WhatsApp support for guidance before downloading.
          </p>
        </motion.div>
      </div>
    </div>
  );
}