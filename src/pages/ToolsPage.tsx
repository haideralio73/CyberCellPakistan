import React from 'react';
import { motion } from 'framer-motion';
import { Download, Shield, Key, Globe, Search, Lock, Smartphone, Trash2 } from 'lucide-react';

export default function ToolsPage() {
  const toolCategories = [
    {
      icon: Shield,
      title: '🔐 Antivirus & Malware Removal',
      tools: [
        { name: 'Avast Free Antivirus', description: 'Comprehensive free antivirus protection', link: 'https://www.avast.com/free-antivirus-download' },
        { name: 'Bitdefender Free Edition', description: 'Lightweight, powerful antivirus', link: 'https://www.bitdefender.com/solutions/free.html' },
        { name: 'Malwarebytes Free', description: 'Anti-malware and ransomware protection', link: 'https://www.malwarebytes.com/mwb-download' },
        { name: 'Kaspersky Virus Removal Tool', description: 'Free virus scanner and removal', link: 'https://www.kaspersky.com/downloads/free-virus-removal-tool' }
      ]
    },
    {
      icon: Key,
      title: '🧠 Password Managers',
      tools: [
        { name: 'Bitwarden (Free)', description: 'Open-source password manager', link: 'https://bitwarden.com/download/' },
        { name: 'LastPass', description: 'Popular password management solution', link: 'https://www.lastpass.com/download' },
        { name: 'KeePassXC', description: 'Offline password manager', link: 'https://keepassxc.org/download/' }
      ]
    },
    {
      icon: Globe,
      title: '🌐 VPN Services',
      tools: [
        { name: 'ProtonVPN (Free Plan)', description: 'Privacy-focused VPN service', link: 'https://protonvpn.com/download' },
        { name: 'Windscribe (10GB Free)', description: 'Generous free VPN allowance', link: 'https://windscribe.com/download' },
        { name: 'TunnelBear (Free 500MB)', description: 'User-friendly VPN service', link: 'https://www.tunnelbear.com/download' }
      ]
    },
    {
      icon: Search,
      title: '🕵️‍♂️ Network Tools',
      tools: [
        { name: 'Nmap', description: 'Network discovery and security auditing', link: 'https://nmap.org/download.html' },
        { name: 'Wireshark', description: 'Network protocol analyzer', link: 'https://www.wireshark.org/download.html' },
        { name: 'Angry IP Scanner', description: 'Fast and friendly network scanner', link: 'https://angryip.org/download/' }
      ]
    },
    {
      icon: Search,
      title: '🔍 File & Website Scanners',
      tools: [
        { name: 'VirusTotal', description: 'Analyze suspicious files and URLs', link: 'https://www.virustotal.com/' },
        { name: 'URLVoid', description: 'Website reputation checker', link: 'https://www.urlvoid.com/' },
        { name: 'Hybrid Analysis', description: 'Free malware analysis service', link: 'https://www.hybrid-analysis.com/' }
      ]
    },
    {
      icon: Lock,
      title: '🔏 Encryption Tools',
      tools: [
        { name: 'VeraCrypt', description: 'Disk encryption software', link: 'https://www.veracrypt.fr/en/Downloads.html' },
        { name: 'GnuPG', description: 'Email and file encryption', link: 'https://gnupg.org/download/' },
        { name: '7-Zip', description: 'File archiver with strong encryption', link: 'https://www.7-zip.org/download.html' }
      ]
    },
    {
      icon: Smartphone,
      title: '📱 Mobile Protection',
      tools: [
        { name: 'Avira Mobile (Android)', description: 'Mobile security for Android', link: 'https://play.google.com/store/apps/details?id=com.avira.android' },
        { name: 'Sophos Intercept X', description: 'Enterprise-grade mobile security', link: 'https://play.google.com/store/apps/details?id=com.sophos.smsec' },
        { name: 'Lookout Security', description: 'Mobile threat protection', link: 'https://play.google.com/store/apps/details?id=com.lookout' }
      ]
    },
    {
      icon: Trash2,
      title: '🧹 Secure File Shredders',
      tools: [
        { name: 'BleachBit', description: 'Clean your system and free disk space', link: 'https://www.bleachbit.org/download' },
        { name: 'Eraser', description: 'Secure file and drive wiping', link: 'https://eraser.heidi.ie/download/' },
        { name: 'DBAN', description: 'Darik\'s Boot and Nuke for drive wiping', link: 'https://dban.org/download' }
      ]
    }
  ];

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
            🔐 Free Security Tools Download Center
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Essential cybersecurity tools curated by our Software Engineering team. All tools are free, verified, and recommended by security experts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {toolCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-4 sm:p-6"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <category.icon className="h-8 w-8 text-cyan-400" />
                  <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-lg"></div>
                </div>
                <h2 className="text-xl font-bold text-white">{category.title}</h2>
              </div>

              <div className="space-y-4">
                {category.tools.map((tool, toolIndex) => (
                  <motion.div
                    key={toolIndex}
                    whileHover={{ scale: 1.02 }}
                    className="group p-4 bg-gray-700/50 rounded-lg border border-gray-600/50 hover:border-cyan-500/50 transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                      <div className="flex-1">
                        <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                          {tool.name}
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm mt-1">{tool.description}</p>
                      </div>
                      <a
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-end sm:self-auto sm:ml-4 p-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-lg transition-colors group-hover:scale-110 transform duration-200 w-fit"
                      >
                        <Download className="h-5 w-5" />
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
          className="mt-16 p-8 bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-xl border border-yellow-500/20"
        >
          <h3 className="text-2xl font-bold text-yellow-400 mb-4">⚠️ Important Security Reminder</h3>
          <p className="text-gray-300">
            Always download software from official websites only. Verify digital signatures when possible. 
            If you're unsure about any tool, contact our WhatsApp support for guidance before downloading.
          </p>
        </motion.div>
      </div>
    </div>
  );
}