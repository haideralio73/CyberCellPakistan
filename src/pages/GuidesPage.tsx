import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Camera, 
  FileText, 
  ChevronDown, 
  ChevronUp,
  AlertTriangle,
  CreditCard,
  Shield,
  User,
  ShoppingCart,
  Smartphone,
  Monitor,
  Gamepad2,
  Coins,
  Bot,
  Building2,
  Mail,
  Theater,
  Lock
} from 'lucide-react';

export default function GuidesPage() {
  const [openGuide, setOpenGuide] = useState<number | null>(null);

  const guides = [
    {
      title: 'Online Blackmailing',
      icon: AlertTriangle,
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
      title: 'Financial Fraud/Scams',
      icon: CreditCard,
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
      title: 'Sextortion',
      icon: Camera,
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
      title: 'Cyberbullying & Harassment',
      icon: User,
      toDo: [
        'Document all harassment',
        'Report to platform administrators',
        'Block the harasser',
        'Adjust privacy settings',
        'Seek support from trusted people',
        'Report to authorities if severe'
      ],
      notToDo: [
        'Don\'t respond to the harasser',
        'Don\'t share personal information',
        'Don\'t engage in online arguments',
        'Don\'t ignore serious threats',
        'Don\'t delete evidence'
      ],
      evidence: [
        'Screenshots of all messages and posts',
        'Social media profiles of harasser',
        'Witness statements if available',
        'Timeline of harassment events',
        'Impact on mental health (document)'
      ],
      reportTo: 'Platform Support, NCCIA for serious cases, CyberCellPakistan for guidance'
    },
    {
      title: 'Account Hacking & Unauthorized Access',
      icon: Shield,
      toDo: [
        'Immediately change passwords for all accounts',
        'Enable two-factor authentication',
        'Check for suspicious activity',
        'Contact platform support',
        'Review account security settings',
        'Monitor for identity theft'
      ],
      notToDo: [
        'Don\'t ignore unusual account activity',
        'Don\'t use the same password everywhere',
        'Don\'t delay security updates',
        'Don\'t share recovery codes',
        'Don\'t click suspicious recovery links'
      ],
      evidence: [
        'Screenshots of unauthorized access',
        'Login history and IP addresses',
        'Emails about password changes',
        'Suspicious account activities',
        'Recovery attempts made'
      ],
      reportTo: 'Platform Security Teams, NCCIA, CyberCellPakistan for recovery assistance'
    },
    {
      title: 'Social Media Impersonation',
      icon: User,
      toDo: [
        'Report fake profiles to platforms',
        'Warn your friends and family',
        'Document all impersonation attempts',
        'File DMCA takedown requests',
        'Monitor for new fake accounts',
        'Consider legal action if severe'
      ],
      notToDo: [
        'Don\'t engage with impersonators',
        'Don\'t provide personal information',
        'Don\'t ignore the situation',
        'Don\'t delete your own accounts',
        'Don\'t share more personal photos'
      ],
      evidence: [
        'Screenshots of fake profiles',
        'Original photos for comparison',
        'Communication attempts',
        'Platform violation reports',
        'Witness statements'
      ],
      reportTo: 'Platform Support, NCCIA for serious cases, CyberCellPakistan for guidance'
    },
    {
      title: 'Online Shopping Scams',
      icon: ShoppingCart,
      toDo: [
        'Contact the seller immediately',
        'Document all communications',
        'Contact your bank for chargeback',
        'Report to e-commerce platform',
        'File complaint with FIA',
        'Leave honest reviews to warn others'
      ],
      notToDo: [
        'Don\'t pay additional fees',
        'Don\'t share personal documents',
        'Don\'t use unsecured payment methods',
        'Don\'t ignore red flags',
        'Don\'t trust unbelievable deals'
      ],
      evidence: [
        'Order confirmations and receipts',
        'Communication with seller',
        'Payment transaction records',
        'Product photos and descriptions',
        'Platform complaint records'
      ],
      reportTo: 'E-commerce Platform, Your Bank, FIA Cybercrime, CyberCellPakistan'
    },
    {
      title: 'Mobile Phone Scams',
      icon: Smartphone,
      toDo: [
        'Contact your mobile service provider',
        'Block suspicious numbers',
        'Report to PTA (8484)',
        'Change SIM card if compromised',
        'Monitor call and SMS logs',
        'Enable SIM lock features'
      ],
      notToDo: [
        'Don\'t share OTP codes',
        'Don\'t call back unknown numbers',
        'Don\'t click suspicious links',
        'Don\'t ignore unusual charges',
        'Don\'t share personal information'
      ],
      evidence: [
        'SMS and call logs',
        'Screenshots of suspicious messages',
        'Billing statements',
        'Service provider complaints',
        'PTA complaint records'
      ],
      reportTo: 'Mobile Service Provider, PTA (8484), NCCIA, CyberCellPakistan'
    },
    {
      title: 'Data Breach & Information Leak',
      icon: Monitor,
      toDo: [
        'Change passwords immediately',
        'Enable two-factor authentication',
        'Monitor accounts for suspicious activity',
        'Contact affected service providers',
        'Consider credit monitoring services',
        'Report to relevant authorities'
      ],
      notToDo: [
        'Don\'t ignore breach notifications',
        'Don\'t use the same password',
        'Don\'t delay security updates',
        'Don\'t share personal information',
        'Don\'t click suspicious links'
      ],
      evidence: [
        'Breach notification emails',
        'Account security logs',
        'Suspicious activity reports',
        'Service provider communications',
        'Timeline of events'
      ],
      reportTo: 'Affected Service Providers, NCCIA, CyberCellPakistan for guidance'
    },
    {
      title: 'Gaming & Online Entertainment Scams',
      icon: Gamepad2,
      toDo: [
        'Report to gaming platform support',
        'Document all interactions',
        'Change gaming account passwords',
        'Enable account security features',
        'Warn other players',
        'Contact payment providers if money involved'
      ],
      notToDo: [
        'Don\'t share gaming account details',
        'Don\'t trust free game currency offers',
        'Don\'t click suspicious game links',
        'Don\'t share personal information',
        'Don\'t ignore platform warnings'
      ],
      evidence: [
        'Gaming chat logs',
        'Account activity screenshots',
        'Payment transaction records',
        'Platform support tickets',
        'Witness statements from other players'
      ],
      reportTo: 'Gaming Platform Support, Payment Providers, NCCIA, CyberCellPakistan'
    },
    {
      title: 'Cryptocurrency & Investment Scams',
      icon: Coins,
      toDo: [
        'Immediately stop all transactions',
        'Document all communication and transactions',
        'Contact your bank if traditional payment methods were used',
        'Report to SECP (Securities & Exchange Commission)',
        'File complaint with FIA Cybercrime Wing',
        'Contact CyberCellPakistan for guidance'
      ],
      notToDo: [
        'Don\'t invest more money to "recover" losses',
        'Don\'t share private keys or wallet passwords',
        'Don\'t trust guaranteed high returns',
        'Don\'t ignore red flags and pressure tactics',
        'Don\'t invest without proper research'
      ],
      evidence: [
        'Transaction records and wallet addresses',
        'Screenshots of investment platforms',
        'Communication with scammers',
        'Bank transfer receipts',
        'Platform URLs and company information'
      ],
      reportTo: 'SECP, FIA Cybercrime Wing, Your Bank, CyberCellPakistan'
    },
    {
      title: 'Deepfake & AI-Generated Content Scams',
      icon: Bot,
      toDo: [
        'Document the original content and fake versions',
        'Report to platform administrators immediately',
        'Contact law enforcement if content is harmful',
        'Warn friends and family about the fake content',
        'Use reverse image search to find original sources',
        'Contact CyberCellPakistan for technical analysis'
      ],
      notToDo: [
        'Don\'t share or forward the fake content',
        'Don\'t engage with scammers using fake content',
        'Don\'t pay money to remove fake content',
        'Don\'t panic or make hasty decisions',
        'Don\'t ignore the situation'
      ],
      evidence: [
        'Original photos or videos for comparison',
        'Screenshots of fake content and platforms',
        'Communication with scammers',
        'Timeline of when fake content appeared',
        'Witness statements from people who know you'
      ],
      reportTo: 'Platform Support, NCCIA, Local Police, CyberCellPakistan'
    },
    {
      title: 'Business Email Compromise (BEC)',
      icon: Building2,
      toDo: [
        'Immediately contact the supposed sender via phone',
        'Verify the request through official channels',
        'Contact your IT department or security team',
        'Document all suspicious emails and requests',
        'Change passwords and enable 2FA if compromised',
        'Report to FIA Cybercrime Wing'
      ],
      notToDo: [
        'Don\'t click links or download attachments',
        'Don\'t transfer money without verification',
        'Don\'t share company information',
        'Don\'t ignore unusual payment requests',
        'Don\'t use email for sensitive financial decisions'
      ],
      evidence: [
        'Suspicious email headers and content',
        'Fake invoice or payment requests',
        'Communication with scammers',
        'Financial transaction records',
        'IT security logs and alerts'
      ],
      reportTo: 'Your Company IT Security, FIA Cybercrime, CyberCellPakistan'
    },
    {
      title: 'Email Security and Phishing Attacks',
      icon: Mail,
      toDo: [
        'Verify sender email addresses carefully',
        'Check for spelling and grammar errors',
        'Hover over links to see real destinations',
        'Report suspicious emails to your IT department',
        'Use email security tools and filters',
        'Enable two-factor authentication on email accounts'
      ],
      notToDo: [
        'Don\'t click links in suspicious emails',
        'Don\'t download attachments from unknown senders',
        'Don\'t reply to emails asking for personal information',
        'Don\'t trust urgent or threatening language',
        'Don\'t use work email for personal communications'
      ],
      evidence: [
        'Screenshots of suspicious emails',
        'Email headers and sender information',
        'Suspicious links and attachments',
        'Communication with IT security team',
        'Email security logs and alerts'
      ],
      reportTo: 'Your IT Security Team, NCCIA, CyberCellPakistan for guidance'
    },
    {
      title: 'Social Engineering and Manipulation',
      icon: Theater,
      toDo: [
        'Verify caller identities through official channels',
        'Question unusual requests for information',
        'Train employees to recognize manipulation tactics',
        'Implement strict verification procedures',
        'Document all suspicious interactions',
        'Report attempts to your security team'
      ],
      notToDo: [
        'Don\'t share passwords or access codes over the phone',
        'Don\'t trust caller ID information',
        'Don\'t feel pressured to act immediately',
        'Don\'t provide personal or company information',
        'Don\'t bypass security procedures for convenience'
      ],
      evidence: [
        'Phone call recordings if possible',
        'Screenshots of suspicious communications',
        'Caller ID and phone number information',
        'Details of requests made',
        'Witness statements from colleagues'
      ],
      reportTo: 'Your Security Team, NCCIA, CyberCellPakistan for training'
    },
    {
      title: 'Data Privacy Violations and Breaches',
      icon: Lock,
      toDo: [
        'Document the nature and scope of the violation',
        'Contact your organization\'s data protection officer',
        'Notify affected individuals if required by law',
        'Secure compromised systems and accounts',
        'Review and update privacy policies',
        'Report to relevant data protection authorities'
      ],
      notToDo: [
        'Don\'t ignore data breach notifications',
        'Don\'t delete evidence of the violation',
        'Don\'t delay reporting to authorities',
        'Don\'t share breach details publicly',
        'Don\'t attempt to cover up the incident'
      ],
      evidence: [
        'Breach notification emails and alerts',
        'System logs and access records',
        'Communication with data protection authorities',
        'Documentation of affected data',
        'Timeline of events and response actions'
      ],
      reportTo: 'Data Protection Authorities, NCCIA, CyberCellPakistan for compliance guidance'
    }
  ];

  return (
    <div className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            <FileText className="inline-block h-8 w-8 sm:h-12 sm:w-12 mr-2 sm:mr-4 text-green-400" />
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent animated-gradient">
              What To Do in Cases Of...
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto px-2">
            Interactive guides developed by our cybersecurity experts for handling different types of cyber threats. Each guide provides step-by-step instructions.
          </p>
        </motion.div>

        <div className="space-y-2 sm:space-y-3 lg:space-y-4 overflow-hidden">
          {guides.map((guide, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 overflow-hidden max-w-full"
            >
              <button
                onClick={() => setOpenGuide(openGuide === index ? null : index)}
                className="w-full p-3 sm:p-4 lg:p-5 text-left flex items-start sm:items-center justify-between hover:bg-gray-700/30 transition-colors btn overflow-hidden"
              >
                <div className="flex items-start space-x-2 sm:space-x-3 lg:space-x-4 min-w-0 flex-1 pr-4 lg:pr-6 overflow-hidden">
                  <guide.icon className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400 flex-shrink-0 mt-0.5 sm:mt-0" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold text-white break-words leading-tight hyphens-none max-w-full overflow-hidden whitespace-normal" style={{ wordBreak: 'keep-all', overflowWrap: 'break-word', wordSpacing: 'normal' }}>{guide.title}</h2>
                  </div>
                </div>
                {openGuide === index ? (
                  <ChevronUp className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-400 icon-animate flex-shrink-0 ml-2 mt-0.5 sm:mt-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-400 icon-animate flex-shrink-0 ml-2 mt-0.5 sm:mt-0" />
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
                  <div className="p-4 sm:p-6 space-y-6 sm:space-y-8">
                    {/* What to Do */}
                    <div>
                      <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                        <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-400 icon-animate" />
                        <h3 className="text-base sm:text-lg font-semibold text-green-400">What to Do</h3>
                      </div>
                      <ul className="space-y-2">
                        {guide.toDo.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm sm:text-base text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What NOT to Do */}
                    <div>
                      <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                        <XCircle className="h-5 w-5 sm:h-6 sm:w-6 text-red-400 icon-animate" />
                        <h3 className="text-base sm:text-lg font-semibold text-red-400">What NOT to Do</h3>
                      </div>
                      <ul className="space-y-2">
                        {guide.notToDo.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm sm:text-base text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Evidence to Collect */}
                    <div>
                      <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                        <Camera className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400 icon-animate" />
                        <h3 className="text-base sm:text-lg font-semibold text-cyan-400">Evidence to Collect</h3>
                      </div>
                      <ul className="space-y-2">
                        {guide.evidence.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm sm:text-base text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Where to Report */}
                    <div>
                      <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                        <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400 icon-animate" />
                        <h3 className="text-base sm:text-lg font-semibold text-purple-400">Where to Report</h3>
                      </div>
                      <p className="text-sm sm:text-base text-gray-300 bg-gray-700/50 p-3 rounded-lg">{guide.reportTo}</p>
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
          className="mt-12 sm:mt-16 p-6 sm:p-8 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl border border-blue-500/20 text-center"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-blue-400 mb-3 sm:mb-4">Need Personal Guidance?</h3>
          <p className="text-sm sm:text-base text-gray-300 mb-3 sm:mb-4">
            Every situation is unique. For personalized assistance and step-by-step guidance through your specific case,
            contact our WhatsApp support team.
          </p>
          <p className="text-sm sm:text-base text-blue-400 font-semibold">We're here to help you through every step of the process.</p>
        </motion.div>
      </div>
    </div>
  );
}