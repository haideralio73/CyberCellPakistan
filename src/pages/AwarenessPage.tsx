import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Download, Users, Shield, AlertTriangle, Heart, Smartphone, ChevronDown, ChevronUp } from 'lucide-react';

export default function AwarenessPage() {
  const [expandedTopic, setExpandedTopic] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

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
      icon: Shield,
      title: 'Advanced Password Security and Two-Factor Authentication',
      description: 'Master the art of creating unbreakable passwords and implementing robust account security.',
      category: 'Account Security',
      readTime: '8 min read',
      detailedContent: {
        introduction: 'Weak passwords are the leading cause of account breaches. Learn how to create strong passwords and implement additional security layers to protect your digital accounts.',
        sections: [
          {
            title: 'Creating Strong Passwords',
            content: [
              'Use at least 12 characters with mixed case, numbers, and symbols',
              'Create unique passwords for each account - never reuse passwords',
              'Use passphrases: combine 4-6 random words with numbers/symbols',
              'Avoid personal information like names, birthdays, or addresses',
              'Consider using a password manager for secure generation and storage'
            ]
          },
          {
            title: 'Two-Factor Authentication (2FA) Setup',
            content: [
              'Enable 2FA on all banking, email, and social media accounts',
              'Use authenticator apps like Google Authenticator or Authy',
              'Avoid SMS-based 2FA when possible (SIM swapping attacks)',
              'Keep backup codes in a secure location',
              'Regularly review and update your 2FA settings'
            ]
          },
          {
            title: 'Password Manager Benefits',
            content: [
              'Automatically generates strong, unique passwords',
              'Securely stores all your passwords in one encrypted location',
              'Auto-fills login forms to prevent phishing attacks',
              'Provides security audit of weak or reused passwords',
              'Works across all your devices with cloud sync'
            ]
          },
          {
            title: 'Security Best Practices',
            content: [
              'Change passwords immediately after any security breach',
              'Never share passwords via email, SMS, or phone calls',
              'Use different passwords for personal and work accounts',
              'Regularly review account activity for suspicious login attempts',
              'Enable login notifications for all important accounts'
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
          }
        ]
      }
    },
    {
      icon: Users,
      title: 'Social Media Safety and Privacy Protection',
      description: 'Learn how to protect your privacy and stay safe on social media platforms.',
      category: 'Digital Privacy',
      readTime: '6 min read',
      detailedContent: {
        introduction: 'Social media platforms are a breeding ground for cyber threats, privacy violations, and social engineering attacks. Understanding how to protect yourself is crucial in today\'s digital world.',
        sections: [
          {
            title: 'Privacy Settings Best Practices',
            content: [
              'Set all profiles to private or friends-only',
              'Review and limit who can see your posts and photos',
              'Disable location sharing and tagging',
              'Control who can send you friend requests',
              'Regularly review and clean your friends list'
            ]
          },
          {
            title: 'Common Social Media Threats',
            content: [
              'Fake profiles and impersonation accounts',
              'Oversharing leading to stalking or harassment',
              'Social engineering through personal information',
              'Malicious links disguised as interesting content',
              'Data mining and targeted advertising'
            ]
          },
          {
            title: 'Content Sharing Guidelines',
            content: [
              'Never share personal information (address, phone, ID numbers)',
              'Be careful with photos that reveal your location',
              'Think twice before sharing financial information',
              'Avoid posting about vacations until you return',
              'Use strong, unique passwords for each platform'
            ]
          },
          {
            title: 'Dealing with Online Harassment',
            content: [
              'Block and report abusive users immediately',
              'Document all harassment with screenshots',
              'Report to platform administrators',
              'Contact law enforcement for serious threats',
              'Seek support from CyberCellPakistan for guidance'
            ]
          }
        ]
      }
    },
    {
      icon: Smartphone,
      title: 'Mobile Device Security and App Safety',
      description: 'Protect your smartphone and tablet from malware, data theft, and privacy breaches.',
      category: 'Device Security',
      readTime: '8 min read',
      detailedContent: {
        introduction: 'Mobile devices contain our most sensitive information - from banking apps to personal photos. Securing your smartphone is essential for protecting your digital life.',
        sections: [
          {
            title: 'Device Security Fundamentals',
            content: [
              'Use strong PINs, passwords, or biometric locks',
              'Enable automatic screen lock after 1-2 minutes',
              'Keep your device\'s operating system updated',
              'Install apps only from official app stores',
              'Enable "Find My Device" features'
            ]
          },
          {
            title: 'App Security Best Practices',
            content: [
              'Review app permissions before installing',
              'Don\'t grant unnecessary permissions to apps',
              'Regularly review and revoke unused permissions',
              'Use app lock for sensitive applications',
              'Be cautious with apps requesting admin access'
            ]
          },
          {
            title: 'Public WiFi and Network Security',
            content: [
              'Avoid using public WiFi for banking or shopping',
              'Use VPN when connecting to public networks',
              'Turn off WiFi and Bluetooth when not in use',
              'Be cautious with free WiFi hotspots',
              'Use mobile data for sensitive transactions'
            ]
          },
          {
            title: 'Data Backup and Recovery',
            content: [
              'Regularly backup important data to cloud or computer',
              'Use encrypted backup solutions',
              'Keep backup of contacts and important documents',
              'Test your backup and recovery process',
              'Have a plan for device loss or theft'
            ]
          }
        ]
      }
    },
    {
      icon: Shield,
      title: 'Online Banking and Financial Security',
      description: 'Secure your financial transactions and protect your banking information online.',
      category: 'Financial Security',
      readTime: '7 min read',
      detailedContent: {
        introduction: 'Online banking and digital payments have become essential, but they also present significant security risks. Understanding how to protect your financial information is crucial.',
        sections: [
          {
            title: 'Secure Banking Practices',
            content: [
              'Use official banking apps from app stores only',
              'Never share OTPs, PINs, or passwords with anyone',
              'Log out from banking apps after each session',
              'Use strong, unique passwords for banking accounts',
              'Enable two-factor authentication wherever possible'
            ]
          },
          {
            title: 'Recognizing Banking Scams',
            content: [
              'Banks never ask for passwords via SMS or email',
              'Be suspicious of urgent account verification requests',
              'Don\'t click links in banking-related messages',
              'Verify sender numbers and email addresses',
              'Contact bank directly using official numbers'
            ]
          },
          {
            title: 'Digital Payment Security',
            content: [
              'Use secure payment gateways for online shopping',
              'Avoid saving payment information on websites',
              'Monitor bank statements regularly for unauthorized transactions',
              'Use virtual cards for online purchases when possible',
              'Be cautious with QR code payments'
            ]
          },
          {
            title: 'What to Do If Compromised',
            content: [
              'Immediately contact your bank\'s fraud department',
              'Change all banking passwords and PINs',
              'Monitor accounts for suspicious activity',
              'File complaint with FIA Cybercrime Wing',
              'Consider freezing affected accounts temporarily'
            ]
          }
        ]
      }
    },
    {
      icon: BookOpen,
      title: 'Digital Privacy and Data Protection',
      description: 'Learn how to protect your personal data and maintain privacy in the digital age.',
      category: 'Privacy Protection',
      readTime: '6 min read',
      detailedContent: {
        introduction: 'In today\'s connected world, your personal data is constantly being collected, shared, and potentially misused. Understanding digital privacy is essential for protecting your identity.',
        sections: [
          {
            title: 'Understanding Data Collection',
            content: [
              'Be aware of what data apps and websites collect',
              'Read privacy policies before using services',
              'Understand how your data might be used',
              'Know your rights regarding personal data',
              'Be cautious with data sharing permissions'
            ]
          },
          {
            title: 'Protecting Personal Information',
            content: [
              'Use strong, unique passwords for all accounts',
              'Enable two-factor authentication everywhere possible',
              'Be careful with personal information on forms',
              'Use privacy-focused browsers and search engines',
              'Regularly review and delete unused accounts'
            ]
          },
          {
            title: 'Browser and Internet Privacy',
            content: [
              'Use incognito/private browsing for sensitive searches',
              'Clear browsing history and cookies regularly',
              'Use ad blockers and privacy extensions',
              'Be cautious with browser extensions',
              'Consider using VPN for enhanced privacy'
            ]
          },
          {
            title: 'Managing Digital Footprint',
            content: [
              'Regularly search for your name online',
              'Request data deletion from unused services',
              'Be mindful of what you post publicly',
              'Use aliases for non-essential accounts',
              'Monitor your digital presence regularly'
            ]
          }
        ]
      }
    },
    {
      icon: Users,
      title: 'Family Safety and Children\'s Online Protection',
      description: 'Comprehensive guide to protecting your family, especially children, from online threats and inappropriate content.',
      category: 'Family Safety',
      readTime: '10 min read',
      detailedContent: {
        introduction: 'Children are particularly vulnerable to online threats. As parents and guardians, understanding how to protect your family in the digital world is crucial for their safety and well-being.',
        sections: [
          {
            title: 'Setting Up Parental Controls',
            content: [
              'Enable built-in parental controls on all devices',
              'Use third-party parental control software for comprehensive protection',
              'Set time limits for device usage and specific apps',
              'Block inappropriate websites and content categories',
              'Monitor online activities without invading privacy'
            ]
          },
          {
            title: 'Teaching Digital Literacy to Children',
            content: [
              'Explain the concept of online strangers and privacy',
              'Teach children to never share personal information online',
              'Show them how to identify fake news and misinformation',
              'Encourage critical thinking about online content',
              'Discuss the permanence of online posts and actions'
            ]
          },
          {
            title: 'Gaming Safety for Children',
            content: [
              'Research games before allowing children to play',
              'Enable chat restrictions and friend request limitations',
              'Monitor in-game purchases and spending',
              'Set up family accounts with spending limits',
              'Teach children about online gaming etiquette'
            ]
          },
          {
            title: 'Social Media Safety for Teens',
            content: [
              'Set age-appropriate social media accounts',
              'Review privacy settings together regularly',
              'Discuss the dangers of oversharing personal information',
              'Teach teens to recognize online grooming and manipulation',
              'Encourage open communication about online experiences'
            ]
          },
          {
            title: 'Emergency Response for Family',
            content: [
              'Create family emergency contact lists',
              'Teach children how to report inappropriate behavior',
              'Establish family rules for online behavior',
              'Have regular family discussions about online safety',
              'Know how to report cyberbullying and harassment'
            ]
          }
        ]
      }
    },
    {
      icon: BookOpen,
      title: 'Media Literacy and Fake News Detection',
      description: 'Learn to identify misinformation, fake news, and develop critical thinking skills for the digital age.',
      category: 'Media Literacy',
      readTime: '9 min read',
      detailedContent: {
        introduction: 'In the age of social media and instant information sharing, distinguishing between fact and fiction has become increasingly challenging. Media literacy is essential for making informed decisions.',
        sections: [
          {
            title: 'Identifying Fake News Characteristics',
            content: [
              'Check for sensationalist headlines with emotional language',
              'Look for spelling and grammatical errors in professional content',
              'Verify if the story appears on multiple reputable sources',
              'Check the publication date and relevance to current events',
              'Examine the author\'s credentials and expertise'
            ]
          },
          {
            title: 'Fact-Checking Techniques',
            content: [
              'Use fact-checking websites like Snopes, FactCheck.org, or AFP Fact Check',
              'Cross-reference information across multiple reliable sources',
              'Check original sources and primary documents when possible',
              'Look for bias in reporting and presentation of facts',
              'Verify statistics and data with official sources'
            ]
          },
          {
            title: 'Social Media Misinformation Tactics',
            content: [
              'Beware of posts that trigger strong emotional reactions',
              'Check if images are being used out of context',
              'Verify if videos are edited or manipulated',
              'Look for coordinated sharing patterns and bot activity',
              'Be cautious of posts claiming "exclusive" or "secret" information'
            ]
          },
          {
            title: 'Developing Critical Thinking Skills',
            content: [
              'Question the source and motivation behind information',
              'Consider multiple perspectives on controversial topics',
              'Recognize your own biases and confirmation bias',
              'Evaluate evidence quality and methodology',
              'Practice healthy skepticism without becoming cynical'
            ]
          },
          {
            title: 'Teaching Media Literacy to Others',
            content: [
              'Share fact-checking resources with friends and family',
              'Model critical thinking in your own social media posts',
              'Encourage others to verify information before sharing',
              'Discuss media literacy concepts with children and students',
              'Report fake news and misinformation when you encounter it'
            ]
          }
        ]
      }
    },
    {
      icon: Shield,
      title: 'Workplace Cybersecurity and Remote Work Safety',
      description: 'Essential security practices for protecting company data and maintaining security while working remotely.',
      category: 'Workplace Security',
      readTime: '11 min read',
      detailedContent: {
        introduction: 'With the rise of remote work and digital transformation, workplace cybersecurity has become more critical than ever. Both employees and employers must understand their roles in protecting sensitive company information.',
        sections: [
          {
            title: 'Employee Security Responsibilities',
            content: [
              'Never share work credentials with family or friends',
              'Use company-provided devices and software when possible',
              'Report suspicious emails or security incidents immediately',
              'Follow company password policies and security guidelines',
              'Lock devices when stepping away from your workspace'
            ]
          },
          {
            title: 'Secure Remote Work Practices',
            content: [
              'Use VPN connections for accessing company resources',
              'Avoid using public WiFi for work-related activities',
              'Keep work and personal devices and accounts separate',
              'Use secure file sharing and collaboration tools',
              'Regularly backup important work files securely'
            ]
          },
          {
            title: 'Data Protection and Privacy',
            content: [
              'Understand what company data you can and cannot share',
              'Use encryption for sensitive files and communications',
              'Be cautious with screen sharing and video calls',
              'Properly dispose of or return company devices',
              'Follow data retention and deletion policies'
            ]
          },
          {
            title: 'Incident Response and Reporting',
            content: [
              'Know your company\'s security incident reporting procedures',
              'Document security incidents with timestamps and details',
              'Preserve evidence without compromising security',
              'Cooperate with IT security investigations',
              'Learn from security incidents to prevent future occurrences'
            ]
          },
          {
            title: 'Security Awareness Training',
            content: [
              'Participate in regular security awareness programs',
              'Stay updated on latest cybersecurity threats and trends',
              'Share security knowledge with colleagues',
              'Practice security drills and simulations',
              'Report security policy violations or concerns'
            ]
          }
        ]
      }
    },
    {
      icon: Smartphone,
      title: 'IoT Security and Smart Home Protection',
      description: 'Secure your smart devices, home automation systems, and connected appliances from cyber threats.',
      category: 'Device Security',
      readTime: '9 min read',
      detailedContent: {
        introduction: 'Smart home devices, security cameras, and IoT appliances are becoming increasingly common in Pakistani households. However, these devices can be vulnerable to hacking and privacy breaches if not properly secured.',
        sections: [
          {
            title: 'Common IoT Security Vulnerabilities',
            content: [
              'Default passwords that are never changed',
              'Unencrypted data transmission between devices',
              'Outdated firmware and security patches',
              'Weak authentication and authorization systems',
              'Lack of network segmentation for IoT devices'
            ]
          },
          {
            title: 'Securing Smart Home Devices',
            content: [
              'Change default passwords immediately after setup',
              'Use strong, unique passwords for each device',
              'Enable two-factor authentication where available',
              'Keep firmware updated on all smart devices',
              'Disable unnecessary features and permissions'
            ]
          },
          {
            title: 'Network Security for IoT',
            content: [
              'Create a separate WiFi network for IoT devices',
              'Use WPA3 encryption for your WiFi network',
              'Implement network segmentation and VLANs',
              'Monitor network traffic for suspicious activity',
              'Use a firewall to control device communications'
            ]
          },
          {
            title: 'Privacy Protection for Smart Devices',
            content: [
              'Review and limit data collection permissions',
              'Disable location tracking when not needed',
              'Use local storage instead of cloud when possible',
              'Regularly review device privacy settings',
              'Be cautious with voice assistants and cameras'
            ]
          },
          {
            title: 'Smart Device Best Practices',
            content: [
              'Research device security before purchasing',
              'Buy from reputable manufacturers with good security track records',
              'Disconnect devices when not in use',
              'Monitor device behavior for unusual activity',
              'Have a plan for device compromise or malfunction'
            ]
          }
        ]
      }
    },
    {
      icon: Shield,
      title: 'Ransomware and Malware Protection',
      description: 'Learn to prevent, detect, and respond to ransomware attacks and malicious software infections.',
      category: 'Threat Protection',
      readTime: '10 min read',
      detailedContent: {
        introduction: 'Ransomware attacks have become increasingly sophisticated and costly, affecting individuals, businesses, and government institutions worldwide. Understanding how to protect against these threats is crucial.',
        sections: [
          {
            title: 'Understanding Ransomware',
            content: [
              'Ransomware encrypts your files and demands payment for decryption',
              'Attackers often target backup systems to prevent recovery',
              'Ransomware can spread through networks and shared drives',
              'Attackers may threaten to leak sensitive data if payment is refused',
              'Ransomware attacks often start with phishing emails or compromised websites'
            ]
          },
          {
            title: 'Prevention Strategies',
            content: [
              'Keep all software and operating systems updated',
              'Use reputable antivirus and anti-malware software',
              'Enable automatic updates for security patches',
              'Be extremely cautious with email attachments and links',
              'Use application whitelisting to prevent unauthorized software execution'
            ]
          },
          {
            title: 'Backup and Recovery Planning',
            content: [
              'Maintain offline backups of critical data',
              'Use the 3-2-1 backup rule: 3 copies, 2 different media, 1 offsite',
              'Test backup and recovery procedures regularly',
              'Keep backup systems disconnected from main networks',
              'Document recovery procedures and contact information'
            ]
          },
          {
            title: 'Detection and Response',
            content: [
              'Monitor for unusual file extensions and encryption activities',
              'Watch for suspicious network traffic and file access patterns',
              'Have an incident response plan ready',
              'Isolate infected systems immediately',
              'Contact cybersecurity professionals for assistance'
            ]
          },
          {
            title: 'What to Do If Infected',
            content: [
              'Disconnect infected devices from the network immediately',
              'Do not pay the ransom without consulting experts',
              'Document the attack with screenshots and timestamps',
              'Contact law enforcement and cybersecurity authorities',
              'Restore systems from clean backups after threat removal'
            ]
          }
        ]
      }
    },
    {
      icon: Shield,
      title: 'Cloud Security and Data Protection',
      description: 'Secure your cloud-based services, storage, and applications while maintaining data privacy and compliance.',
      category: 'Cloud Security',
      readTime: '11 min read',
      detailedContent: {
        introduction: 'Cloud services offer convenience and scalability, but they also introduce new security challenges. Understanding how to protect your data in the cloud is essential for both personal and business use.',
        sections: [
          {
            title: 'Cloud Service Security Fundamentals',
            content: [
              'Choose reputable cloud service providers with strong security track records',
              'Enable multi-factor authentication on all cloud accounts',
              'Use strong, unique passwords for cloud services',
              'Regularly review and audit cloud access permissions',
              'Monitor cloud service usage for unusual activity'
            ]
          },
          {
            title: 'Data Encryption and Privacy',
            content: [
              'Use end-to-end encryption for sensitive data',
              'Enable encryption at rest and in transit',
              'Implement client-side encryption for highly sensitive information',
              'Understand your cloud provider\'s encryption policies',
              'Use encryption keys that you control when possible'
            ]
          },
          {
            title: 'Access Control and Identity Management',
            content: [
              'Implement role-based access control (RBAC)',
              'Use single sign-on (SSO) with enterprise identity providers',
              'Regularly review and revoke unnecessary access permissions',
              'Implement just-in-time access for temporary permissions',
              'Use privileged access management for administrative accounts'
            ]
          },
          {
            title: 'Compliance and Regulatory Requirements',
            content: [
              'Understand data residency and sovereignty requirements',
              'Ensure cloud services meet industry compliance standards',
              'Implement data retention and deletion policies',
              'Monitor for compliance violations and audit requirements',
              'Document cloud security policies and procedures'
            ]
          },
          {
            title: 'Incident Response and Recovery',
            content: [
              'Have a cloud-specific incident response plan',
              'Understand your cloud provider\'s incident response procedures',
              'Implement automated monitoring and alerting',
              'Regularly test backup and recovery procedures',
              'Maintain offline backups of critical cloud data'
            ]
          }
        ]
      }
    }
  ];

  const categoryColors = {
    'Fraud Prevention': 'text-red-400 bg-red-900/20 border-red-500/20',
    'Social Engineering': 'text-orange-400 bg-orange-900/20 border-orange-500/20',
    'Digital Privacy': 'text-blue-400 bg-blue-900/20 border-blue-500/20',
    'Device Security': 'text-cyan-400 bg-cyan-900/20 border-cyan-500/20',
    'Financial Security': 'text-yellow-400 bg-yellow-900/20 border-yellow-500/20',
    'Privacy Protection': 'text-indigo-400 bg-indigo-900/20 border-indigo-500/20',
    'Family Safety': 'text-green-400 bg-green-900/20 border-green-500/20',
    'Account Security': 'text-purple-400 bg-purple-900/20 border-purple-500/20',
    'Media Literacy': 'text-pink-400 bg-pink-900/20 border-pink-500/20',
    'Workplace Security': 'text-emerald-400 bg-emerald-900/20 border-emerald-500/20',
    'Threat Protection': 'text-rose-400 bg-rose-900/20 border-rose-500/20',
    'Cloud Security': 'text-violet-400 bg-violet-900/20 border-violet-500/20'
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
   ✓ CyberCellPakistan WhatsApp: +92 321 9848276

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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <BookOpen className="inline-block h-12 w-12 mr-4 text-purple-400" />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Awareness & Education Center
            </span>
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
              <h2 className="text-2xl font-bold text-cyan-400 mb-2">Cyber Safety Checklist</h2>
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
            Cybersecurity threats evolve constantly. Follow our Instagram page 
            for the latest security alerts and educational content.
          </p>
          <div className="flex justify-center">
            <a 
              href="https://instagram.com/cybercell_pakistan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-pink-500/25"
            >
              Follow on Instagram
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}