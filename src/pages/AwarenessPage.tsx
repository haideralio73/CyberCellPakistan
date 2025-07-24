import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Download, Users, Shield, AlertTriangle, Heart, Smartphone, ChevronDown, ChevronUp } from 'lucide-react';

export default function AwarenessPage() {
  const [expandedTopic, setExpandedTopic] = useState<number | null>(null);

  const topics = [
    {
      icon: AlertTriangle,
      title: 'How to Report Phishing and Scam Messages',
      description: 'Learn to identify and report phishing attempts, fake messages, and online scams.',
      category: 'Fraud Prevention',
      readTime: '5 min read',
      detailedContent: {
        introduction: 'Phishing attacks are one of the most common cyber threats in Pakistan. Scammers use fake messages, emails, and websites to steal your personal information, passwords, and money.',
        sections: [
          {
            title: 'How to Identify Phishing Messages',
            content: [
              'Check sender details: Look for suspicious email addresses or phone numbers',
              'Grammar and spelling: Phishing messages often contain poor grammar',
              'Urgent language: Messages creating false urgency like "Account will be closed"',
              'Suspicious links: Hover over links to see the real destination',
              'Requests for personal info: Banks never ask for passwords via SMS/email'
            ]
          },
          {
            title: 'Common Phishing Tactics in Pakistan',
            content: [
              'Fake bank SMS asking for OTP or card details',
              'Lottery/prize winning messages asking for fees',
              'Job offer scams requesting advance payments',
              'Fake government notices demanding immediate action',
              'Romance scams on social media platforms'
            ]
          },
          {
            title: 'How to Report Phishing',
            content: [
              'Forward suspicious SMS to 8484 (PTA Spam Reporting)',
              'Report to your bank\'s fraud department immediately',
              'File complaint at FIA Cybercrime Wing (complaint.fia.gov.pk)',
              'Report to NCCIA helpline: 051-9106691',
              'Contact CyberCellPakistan for guidance and support'
            ]
          },
          {
            title: 'What to Do If You\'ve Been Scammed',
            content: [
              'Don\'t panic - act quickly but calmly',
              'Contact your bank to freeze accounts if money is involved',
              'Change all passwords immediately',
              'Document everything: screenshots, transaction details',
              'File FIR at local police station',
              'Seek support from CyberCellPakistan for case preparation'
            ]
          }
        ]
      }
    },
    {
      icon: Heart,
      title: 'Fake Job Ads and Romance Scams Awareness',
      description: 'Protect yourself from employment fraud and online dating scams targeting vulnerable individuals.',
      category: 'Social Engineering',
      readTime: '7 min read',
      detailedContent: {
        introduction: 'Job and romance scams exploit people\'s hopes and emotions. These scams are particularly common in Pakistan, targeting job seekers and people looking for relationships online.',
        sections: [
          {
            title: 'Fake Job Scam Warning Signs',
            content: [
              'Jobs requiring upfront payments for "processing fees"',
              'Unrealistic salaries for simple work',
              'Poor company website or no physical address',
              'Immediate job offers without proper interviews',
              'Requests for personal documents before job confirmation'
            ]
          },
          {
            title: 'Romance Scam Red Flags',
            content: [
              'Professes love very quickly',
              'Refuses video calls or in-person meetings',
              'Claims to be traveling, military, or in emergency',
              'Asks for money, gifts, or personal information',
              'Stories don\'t add up or change over time'
            ]
          },
          {
            title: 'Protection Strategies',
            content: [
              'Research companies thoroughly before applying',
              'Never pay money for job opportunities',
              'Verify person\'s identity through video calls',
              'Don\'t send money or gifts to online relationships',
              'Trust your instincts if something feels wrong'
            ]
          },
          {
            title: 'Recovery Steps',
            content: [
              'Stop all communication with the scammer',
              'Report to FIA Cybercrime Wing',
              'Contact your bank if money was sent',
              'Report fake profiles to social media platforms',
              'Seek emotional support from trusted friends/family'
            ]
          }
        ]
      }
    },
    {
      icon: Smartphone,
      title: 'Social Media Safety (Facebook, Instagram, TikTok)',
      description: 'Privacy settings, safe sharing practices, and avoiding common social media threats.',
      category: 'Social Media',
      readTime: '6 min read',
      detailedContent: {
        introduction: 'Social media platforms are integral to Pakistani digital life, but they also present significant privacy and security risks. Learn how to protect yourself while staying connected.',
        sections: [
          {
            title: 'Essential Privacy Settings',
            content: [
              'Set profile to private/friends only',
              'Disable location tracking and check-ins',
              'Review and limit app permissions',
              'Turn off facial recognition features',
              'Disable public search visibility'
            ]
          },
          {
            title: 'Safe Sharing Practices',
            content: [
              'Never share personal documents or ID cards',
              'Avoid posting real-time location updates',
              'Don\'t share family photos with strangers',
              'Be cautious about sharing financial success',
              'Think before posting - content can be screenshot'
            ]
          },
          {
            title: 'Common Social Media Threats',
            content: [
              'Fake friend requests from scammers',
              'Phishing links in messages and comments',
              'Romance scams through dating features',
              'Identity theft through oversharing',
              'Cyberbullying and harassment'
            ]
          },
          {
            title: 'Platform-Specific Tips',
            content: [
              'Facebook: Use two-factor authentication, review login alerts',
              'Instagram: Be wary of fake verification badges',
              'TikTok: Limit who can message you, report inappropriate content',
              'WhatsApp: Enable disappearing messages for sensitive chats',
              'Twitter: Protect your tweets, limit who can tag you'
            ]
          }
        ]
      }
    },
    {
      icon: Users,
      title: 'Cyber Hygiene Guide for Parents & Teens',
      description: 'Essential digital safety practices for families, including parental controls and teen education.',
      category: 'Family Safety',
      readTime: '8 min read',
      detailedContent: {
        introduction: 'Digital safety is a family responsibility. Parents and teens must work together to create a safe online environment while maintaining trust and open communication.',
        sections: [
          {
            title: 'For Parents: Setting Up Protection',
            content: [
              'Install parental control software on devices',
              'Set up safe search on all browsers',
              'Monitor app downloads and usage',
              'Create family media agreements',
              'Regularly check browser history and social media'
            ]
          },
          {
            title: 'For Teens: Online Safety Rules',
            content: [
              'Never share personal information with strangers',
              'Think before posting - digital footprints are permanent',
              'Report cyberbullying to trusted adults',
              'Don\'t meet online friends in person without parent approval',
              'Use strong, unique passwords for all accounts'
            ]
          },
          {
            title: 'Family Communication Strategies',
            content: [
              'Have regular conversations about online experiences',
              'Create an open environment for reporting problems',
              'Educate about consequences of digital actions',
              'Lead by example with your own digital behavior',
              'Stay updated on latest apps and trends'
            ]
          },
          {
            title: 'Warning Signs to Watch For',
            content: [
              'Secretive behavior about online activities',
              'Unexpected gifts or money',
              'Emotional distress after device use',
              'Withdrawal from family and friends',
              'Changes in sleep or eating patterns'
            ]
          }
        ]
      }
    },
    {
      icon: Shield,
      title: 'Password Security and Two-Factor Authentication',
      description: 'Create strong passwords, use password managers, and secure your accounts with 2FA.',
      category: 'Account Security',
      readTime: '4 min read',
      detailedContent: {
        introduction: 'Weak passwords are the easiest way for hackers to access your accounts. Learn how to create unbreakable passwords and add extra security layers.',
        sections: [
          {
            title: 'Creating Strong Passwords',
            content: [
              'Use at least 12 characters with mix of letters, numbers, symbols',
              'Avoid personal information like names, birthdays, phone numbers',
              'Use unique passwords for each account',
              'Consider passphrases: "Coffee@Lahore2024!" instead of "password123"',
              'Update passwords regularly, especially after data breaches'
            ]
          },
          {
            title: 'Password Manager Benefits',
            content: [
              'Generates strong, unique passwords automatically',
              'Stores passwords securely with encryption',
              'Syncs across all your devices',
              'Alerts you to weak or reused passwords',
              'Saves time with auto-fill features'
            ]
          },
          {
            title: 'Two-Factor Authentication (2FA)',
            content: [
              'Adds extra security layer beyond passwords',
              'Use authenticator apps instead of SMS when possible',
              'Enable 2FA on all important accounts (email, banking, social media)',
              'Keep backup codes in a safe place',
              'Consider hardware security keys for maximum protection'
            ]
          },
          {
            title: 'Account Recovery Planning',
            content: [
              'Set up recovery email and phone number',
              'Keep security questions answers private',
              'Regularly review account access and permissions',
              'Monitor login alerts and suspicious activity',
              'Have a plan for account compromise situations'
            ]
          }
        ]
      }
    },
    {
      icon: AlertTriangle,
      title: 'Recognizing Deepfakes and Manipulated Media',
      description: 'How to identify artificially generated content and protect against misinformation.',
      category: 'Media Literacy',
      readTime: '6 min read',
      detailedContent: {
        introduction: 'Deepfakes and manipulated media are becoming increasingly sophisticated. Learning to identify fake content is crucial for making informed decisions and avoiding manipulation.',
        sections: [
          {
            title: 'What Are Deepfakes?',
            content: [
              'AI-generated videos that swap faces or voices',
              'Can make anyone appear to say or do anything',
              'Often used for misinformation, fraud, or harassment',
              'Technology is becoming more accessible and realistic',
              'Particularly dangerous during elections or crises'
            ]
          },
          {
            title: 'How to Spot Deepfakes',
            content: [
              'Look for unnatural eye movements or blinking patterns',
              'Check for inconsistent lighting or shadows',
              'Notice if lip movements don\'t match speech perfectly',
              'Watch for glitches around hairlines or face edges',
              'Be suspicious of dramatic or controversial content'
            ]
          },
          {
            title: 'Verification Techniques',
            content: [
              'Reverse image search to find original sources',
              'Check multiple reliable news sources',
              'Look for official statements from involved parties',
              'Use fact-checking websites and tools',
              'Consider the source and their motivations'
            ]
          },
          {
            title: 'Protecting Yourself',
            content: [
              'Don\'t share suspicious content without verification',
              'Educate family and friends about deepfakes',
              'Report fake content to platforms',
              'Be extra cautious during sensitive times (elections, etc.)',
              'Support media literacy education in your community'
            ]
          }
        ]
      }
    },
    {
      icon: Smartphone,
      title: 'Mobile Device Security Best Practices',
      description: 'Secure your smartphone and tablet against malware, theft, and unauthorized access.',
      category: 'Mobile Security',
      readTime: '5 min read',
      detailedContent: {
        introduction: 'Mobile devices contain our most personal information and are constant targets for cybercriminals. Proper mobile security is essential for protecting your digital life.',
        sections: [
          {
            title: 'Device Lock and Access Control',
            content: [
              'Use strong PINs, passwords, or biometric locks',
              'Enable automatic lock after short idle time',
              'Set up remote wipe capabilities',
              'Use app-specific locks for sensitive applications',
              'Disable lock screen notifications for private apps'
            ]
          },
          {
            title: 'App Security Practices',
            content: [
              'Download apps only from official stores',
              'Read app permissions carefully before installing',
              'Keep apps updated to latest versions',
              'Uninstall apps you no longer use',
              'Use reputable antivirus software'
            ]
          },
          {
            title: 'Network and Communication Security',
            content: [
              'Avoid public WiFi for sensitive activities',
              'Use VPN when connecting to public networks',
              'Enable encryption for messaging apps',
              'Be cautious with Bluetooth connections',
              'Turn off WiFi and Bluetooth when not needed'
            ]
          },
          {
            title: 'Data Protection and Backup',
            content: [
              'Regularly backup important data',
              'Use cloud storage with strong encryption',
              'Enable automatic OS security updates',
              'Encrypt device storage when possible',
              'Regularly review and clean stored data'
            ]
          }
        ]
      }
    },
    {
      icon: Shield,
      title: 'Safe Online Shopping and Banking',
      description: 'Protect yourself while making online purchases and managing your finances digitally.',
      category: 'Financial Security',
      readTime: '7 min read',
      detailedContent: {
        introduction: 'Online shopping and banking offer convenience but also present significant security risks. Learn how to protect your financial information while enjoying digital services.',
        sections: [
          {
            title: 'Safe Online Shopping Practices',
            content: [
              'Shop only on secure websites (look for HTTPS and padlock icon)',
              'Use reputable e-commerce platforms and verified sellers',
              'Read reviews and check seller ratings',
              'Avoid deals that seem too good to be true',
              'Use secure payment methods like credit cards or PayPal'
            ]
          },
          {
            title: 'Banking Security Measures',
            content: [
              'Always type bank URL directly, never click email links',
              'Use bank\'s official mobile app instead of browser when possible',
              'Enable account alerts for all transactions',
              'Never share OTPs, PINs, or passwords with anyone',
              'Log out completely after each banking session'
            ]
          },
          {
            title: 'Payment Protection Strategies',
            content: [
              'Use virtual credit card numbers when available',
              'Set up transaction limits and alerts',
              'Monitor bank statements regularly',
              'Use separate cards for online and offline purchases',
              'Consider using digital wallets for added security'
            ]
          },
          {
            title: 'Red Flags to Avoid',
            content: [
              'Websites asking for unnecessary personal information',
              'Unsecured payment pages (no HTTPS)',
              'Pressure tactics or limited-time offers',
              'Requests for wire transfers or cryptocurrency payments',
              'Sellers who won\'t provide contact information'
            ]
          }
        ]
      }
    }
  ];

  const videos = [
  ];

  const categoryColors = {
    'Fraud Prevention': 'text-red-400 bg-red-900/20 border-red-500/20',
    'Social Engineering': 'text-orange-400 bg-orange-900/20 border-orange-500/20',
    'Social Media': 'text-blue-400 bg-blue-900/20 border-blue-500/20',
    'Family Safety': 'text-green-400 bg-green-900/20 border-green-500/20',
    'Account Security': 'text-purple-400 bg-purple-900/20 border-purple-500/20',
    'Media Literacy': 'text-pink-400 bg-pink-900/20 border-pink-500/20',
    'Mobile Security': 'text-cyan-400 bg-cyan-900/20 border-cyan-500/20',
    'Financial Security': 'text-yellow-400 bg-yellow-900/20 border-yellow-500/20'
  };

  const handleDownloadPDF = () => {
    // Create a simple PDF content
    const pdfContent = `
CyberCellPakistan - Cyber Safety Checklist

ESSENTIAL CYBERSECURITY PRACTICES FOR PAKISTANI CITIZENS

1. PASSWORD SECURITY
   ✓ Use unique passwords for each account
   ✓ Enable two-factor authentication
   ✓ Use a password manager
   ✓ Update passwords regularly

2. SOCIAL MEDIA SAFETY
   ✓ Set profiles to private
   ✓ Don't share personal information
   ✓ Be cautious with friend requests
   ✓ Report suspicious activity

3. ONLINE SHOPPING & BANKING
   ✓ Shop only on secure websites (HTTPS)
   ✓ Never share OTPs or banking details
   ✓ Monitor bank statements regularly
   ✓ Use official banking apps

4. MOBILE SECURITY
   ✓ Keep devices locked with strong PINs
   ✓ Download apps from official stores only
   ✓ Keep software updated
   ✓ Use antivirus protection

5. EMAIL & MESSAGE SAFETY
   ✓ Don't click suspicious links
   ✓ Verify sender identity
   ✓ Report phishing attempts
   ✓ Don't download unknown attachments

6. EMERGENCY CONTACTS
   ✓ FIA Cybercrime: 051-9106691
   ✓ Police Emergency: 15
   ✓ CyberCellPakistan WhatsApp Support

For more information, visit: www.cybercellpakistan.org
    `;

    const blob = new Blob([pdfContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CyberCellPakistan-Safety-Checklist.txt';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            🎓 Awareness & Education Center
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Stay informed and protected with our comprehensive cybersecurity education resources, researched and compiled by Software Engineering students.
          </p>
        </motion.div>

        {/* Safety Checklist Download */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 p-8 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 rounded-xl border border-cyan-500/20"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h2 className="text-2xl font-bold text-cyan-400 mb-2">📋 Cyber Safety Checklist</h2>
              <p className="text-gray-300">
                Download our comprehensive safety checklist with essential cybersecurity practices for individuals and families.
              </p>
            </div>
            <button 
              onClick={handleDownloadPDF}
              className="flex items-center space-x-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition-colors w-full sm:w-auto justify-center"
            >
              <Download className="h-5 w-5" />
              <span>Download Checklist</span>
            </button>
          </div>
        </motion.div>

        {/* Educational Topics */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Educational Topics</h2>
          <div className="space-y-6">
            {topics.map((topic, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-600/50 hover:border-purple-500/50 transition-all duration-300 overflow-hidden"
              >
                <div className="p-4 sm:p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="relative">
                      <topic.icon className="h-8 w-8 text-purple-400 transition-colors" />
                      <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-lg transition-all"></div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[topic.category as keyof typeof categoryColors]}`}>
                      {topic.category}
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-white mb-3">
                    {topic.title}
                  </h3>
                  
                  <p className="text-gray-400 text-xs sm:text-sm mb-4">{topic.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{topic.readTime}</span>
                    <button 
                      onClick={() => setExpandedTopic(expandedTopic === index ? null : index)}
                      className="flex items-center space-x-1 text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span className="text-sm">
                        {expandedTopic === index ? 'Show Less' : 'Read More'}
                      </span>
                      {expandedTopic === index ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedTopic === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-gray-700 p-4 sm:p-6 bg-gray-900/50"
                  >
                    <div className="prose prose-invert max-w-none">
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {topic.detailedContent.introduction}
                      </p>
                      
                      {topic.detailedContent.sections.map((section, sectionIndex) => (
                        <div key={sectionIndex} className="mb-6">
                          <h4 className="text-lg font-semibold text-purple-400 mb-3">
                            {section.title}
                          </h4>
                          <ul className="space-y-2">
                            {section.content.map((item, itemIndex) => (
                              <li key={itemIndex} className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-gray-300 text-sm leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </section>


        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-xl border border-purple-500/20 text-center"
        >
          <h3 className="text-2xl font-bold text-purple-400 mb-4">Stay Updated with Latest Threats</h3>
          <p className="text-gray-300 mb-6">
            Cybersecurity threats evolve constantly. Subscribe to our updates or follow our WhatsApp channel 
            for the latest security alerts and educational content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors">
              Subscribe to Updates
            </button>
            <button className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors">
              Join WhatsApp Channel
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}