import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Mail, 
  Phone, 
  MapPin, 
  SendHorizontal, 
  Instagram,
  FileText,
  Edit3,
  Check,
  Copy,
  AlertTriangle,
  Shield,
  HelpCircle,
  Fish,
  Lock
} from 'lucide-react';

const NEW_EMAIL = 'help.cybercellpakistan@gmail.com';

// Professional Email Templates
const EMAIL_TEMPLATES = [
  {
    id: 'cybercrime-victim',
    title: 'Cybercrime Victim Report',
    description: 'Report a cybercrime incident and request assistance',
    icon: <AlertTriangle className="h-5 w-5 text-red-400" />,
    template: `Dear CyberCellPakistan Team,

I am writing to report a cybercrime incident that I have experienced. I need your professional assistance and guidance.

INCIDENT DETAILS:
- Type of incident: [Please specify: hacking, fraud, harassment, etc.]
- Date of incident: [Date]
- Platform/Service affected: [Website, app, social media, etc.]
- Financial loss (if any): [Amount]
- Current status: [Ongoing threat, resolved, etc.]

ADDITIONAL INFORMATION:
- I have already contacted: [Police, bank, platform support, etc.]
- Evidence available: [Screenshots, emails, transaction records, etc.]
- Urgency level: [High/Medium/Low]

I would appreciate your guidance on:
1. How to secure my accounts
2. Steps to take for legal action
3. Evidence collection and preservation
4. Prevention measures for the future

Please let me know what information you need from me and how we can proceed.

Thank you for your assistance.

Best regards,
[Your Name]
[Your Contact Number]`
  },
  {
    id: 'account-recovery',
    title: 'Account Recovery Request',
    description: 'Help with recovering hacked or lost accounts',
    icon: <Lock className="h-5 w-5 text-blue-400" />,
    template: `Dear CyberCellPakistan Team,

I am seeking assistance with recovering my compromised/lost account. I need professional guidance to regain access and secure my account.

ACCOUNT DETAILS:
- Platform: [Facebook, Instagram, Gmail, Bank, etc.]
- Username/Email: [Account identifier]
- When compromised: [Date]
- Current status: [Locked, hacked, password changed, etc.]

WHAT HAPPENED:
[Describe the incident - suspicious activity, unauthorized access, password change, etc.]

ATTEMPTS MADE:
- Contacted platform support: [Yes/No]
- Changed passwords: [Yes/No]
- Enabled 2FA: [Yes/No]
- Other security measures taken: [List any]

I need help with:
1. Account recovery process
2. Security verification steps
3. Preventing future compromises
4. Legal options if needed

Please guide me through the recovery process and security measures.

Thank you for your help.

Best regards,
[Your Name]
[Your Contact Number]`
  },
  {
    id: 'security-consultation',
    title: 'Security Consultation Request',
    description: 'Request professional security assessment and advice',
    icon: <Shield className="h-5 w-5 text-green-400" />,
    template: `Dear CyberCellPakistan Team,

I am seeking professional cybersecurity consultation for my personal/business digital security. I want to ensure my online presence is properly protected.

CONSULTATION NEEDS:
- Type: [Personal security, Business security, Device security, etc.]
- Current concerns: [List specific security worries]
- Devices/accounts to secure: [Phone, computer, social media, banking, etc.]
- Budget range: [If applicable]

CURRENT SECURITY STATUS:
- Antivirus software: [Yes/No - which one]
- Two-factor authentication: [Enabled on which accounts]
- Password manager: [Yes/No]
- Regular backups: [Yes/No]
- Security awareness: [Beginner/Intermediate/Advanced]

I would like assistance with:
1. Security assessment of my current setup
2. Recommendations for improvements
3. Implementation guidance
4. Ongoing security monitoring options

Please let me know about your consultation services and pricing.

Thank you.

Best regards,
[Your Name]
[Your Contact Number]`
  },
  {
    id: 'phishing-suspicion',
    title: 'Phishing Email Report',
    description: 'Report suspicious emails and verify if they are phishing',
    icon: <Fish className="h-5 w-5 text-orange-400" />,
    template: `Dear CyberCellPakistan Team,

I received a suspicious email that I believe might be a phishing attempt. I need your expertise to verify this and get guidance on how to handle it.

SUSPICIOUS EMAIL DETAILS:
- Sender email: [Email address]
- Subject line: [Subject]
- Received date: [Date]
- Platform: [Gmail, Outlook, etc.]

WHY I SUSPECT PHISHING:
[Describe what made you suspicious - urgency, requests for personal info, suspicious links, etc.]

WHAT I DID:
- Clicked any links: [Yes/No]
- Provided any information: [Yes/No]
- Downloaded attachments: [Yes/No]
- Forwarded to spam: [Yes/No]

I need help with:
1. Confirming if this is phishing
2. What to do if I provided information
3. How to protect myself
4. Reporting the incident

Please analyze this email and provide guidance.

Thank you.

Best regards,
[Your Name]
[Your Contact Number]`
  },
  {
    id: 'general-inquiry',
    title: 'General Inquiry',
    description: 'General questions about cybersecurity services',
    icon: <HelpCircle className="h-5 w-5 text-purple-400" />,
    template: `Dear CyberCellPakistan Team,

I have some questions about your cybersecurity services and would appreciate your guidance.

INQUIRY DETAILS:
- Service of interest: [Consultation, Training, Emergency support, etc.]
- Specific questions: [List your questions]
- Timeline: [When you need assistance]
- Budget considerations: [If applicable]

ABOUT ME:
- I am a: [Student, Professional, Business owner, etc.]
- My cybersecurity knowledge level: [Beginner/Intermediate/Advanced]
- Previous experience with cyber incidents: [Yes/No - briefly describe]

I would like to know about:
1. Your services and pricing
2. Response times
3. Confidentiality policies
4. How to get started

Please provide information about your services and how we can proceed.

Thank you.

Best regards,
[Your Name]
[Your Contact Number]`
  },
  {
    id: 'social-media-harassment',
    title: 'Social Media Harassment Report',
    description: 'Report online harassment, bullying, or stalking',
    icon: <MessageCircle className="h-5 w-5 text-pink-400" />,
    template: `Dear CyberCellPakistan Team,

I am experiencing online harassment and need your assistance to address this serious issue.

HARASSMENT DETAILS:
- Platform: [Facebook, Instagram, Twitter, etc.]
- Type of harassment: [Bullying, stalking, threats, impersonation, etc.]
- Duration: [How long this has been happening]
- Frequency: [Daily, weekly, etc.]
- Impact on me: [Emotional distress, fear, etc.]

EVIDENCE AVAILABLE:
- Screenshots: [Yes/No - how many]
- Messages: [Yes/No - saved conversations]
- Profile links: [Yes/No - harasser's profile]
- Witnesses: [Yes/No - others who have seen this]

WHAT I'VE DONE:
- Blocked the person: [Yes/No]
- Reported to platform: [Yes/No - when]
- Contacted authorities: [Yes/No - which department]
- Saved evidence: [Yes/No - what type]

I need help with:
1. Documenting the harassment properly
2. Legal options available
3. Platform reporting strategies
4. Personal safety measures
5. Evidence preservation

This situation is causing me significant distress and I need professional guidance.

Thank you for your help.

Best regards,
[Your Name]
[Your Contact Number]`
  },
  {
    id: 'financial-fraud',
    title: 'Financial Fraud Report',
    description: 'Report online financial scams and fraud attempts',
    icon: <Shield className="h-5 w-5 text-yellow-400" />,
    template: `Dear CyberCellPakistan Team,

I have been targeted by a financial fraud/scam and need your expertise to handle this situation.

FRAUD DETAILS:
- Type of fraud: [Investment scam, fake job, romance scam, etc.]
- Platform used: [WhatsApp, Facebook, email, website, etc.]
- Amount involved: [Money lost or requested]
- Date of incident: [When this started]
- Current status: [Ongoing, completed, etc.]

WHAT HAPPENED:
[Describe the scam - how you were contacted, what was promised, etc.]

MONEY INVOLVED:
- Amount sent: [How much you sent]
- Payment method: [Bank transfer, mobile money, etc.]
- Recipient details: [Account numbers, phone numbers, etc.]
- Transaction dates: [When payments were made]

EVIDENCE AVAILABLE:
- Screenshots: [Yes/No]
- Bank statements: [Yes/No]
- Messages: [Yes/No]
- Contact information: [Yes/No]

I need assistance with:
1. Reporting to relevant authorities
2. Documenting the fraud properly
3. Understanding my legal rights
4. Preventing future scams
5. Recovery options

This has caused me significant financial loss and I need professional guidance.

Thank you for your help.

Best regards,
[Your Name]
[Your Contact Number]`
  },
  {
    id: 'data-breach',
    title: 'Data Breach Report',
    description: 'Report personal data leaks and privacy violations',
    icon: <FileText className="h-5 w-5 text-indigo-400" />,
    template: `Dear CyberCellPakistan Team,

I have discovered that my personal information has been compromised in a data breach and need your guidance.

BREACH DETAILS:
- Type of breach: [Account hack, website breach, social media leak, etc.]
- Platform affected: [Website, app, service name]
- Date discovered: [When you found out]
- Date of breach: [If known - when it happened]
- Data compromised: [Passwords, personal info, financial data, etc.]

WHAT I KNOW:
[Describe how you discovered the breach, any notifications received, etc.]

DATA AT RISK:
- Personal information: [Name, address, phone, email, etc.]
- Financial information: [Bank details, credit cards, etc.]
- Account credentials: [Usernames, passwords, etc.]
- Other sensitive data: [Medical records, documents, etc.]

IMMEDIATE ACTIONS TAKEN:
- Changed passwords: [Yes/No - which accounts]
- Contacted service provider: [Yes/No - response received]
- Enabled 2FA: [Yes/No - where]
- Monitored accounts: [Yes/No - what found]

I need help with:
1. Assessing the extent of the breach
2. Securing my accounts and data
3. Understanding my legal rights
4. Reporting to relevant authorities
5. Preventing future breaches
6. Credit monitoring options

This breach has compromised my privacy and security, and I need professional assistance.

Thank you for your help.

Best regards,
[Your Name]
[Your Contact Number]`
  }
];

const FAQS = [
  {
    question: 'What should I do if I am a victim of cybercrime?',
    answer: 'Contact us immediately using the form above or our WhatsApp support. We will guide you through the steps to secure your accounts, collect evidence, and prepare your case for law enforcement.'
  },
  {
    question: 'Is my information kept confidential?',
    answer: 'Absolutely. We are a student-led initiative and prioritize your privacy. All information you share is kept strictly confidential and only used to help you.'
  },
  {
    question: 'How quickly will I get a response?',
    answer: 'We aim to respond within a few hours, and urgent cases (like ongoing attacks) are prioritized for immediate support.'
  },
  {
    question: 'Do you charge for your services?',
    answer: 'Our basic guidance and consultation services are completely free. For specialized services, we may discuss costs after initial consultation if needed.'
  },
  {
    question: 'Can you help with social media account recovery?',
    answer: 'Yes! We can guide you through the process of recovering hacked or lost social media accounts and securing them for the future.'
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [sent, setSent] = useState(false);
  const [mailtoLink, setMailtoLink] = useState('');
  const [showFAQ, setShowFAQ] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  // Template-related state
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [showTemplates, setShowTemplates] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState<string | null>(null);
  const [isCustomMessage, setIsCustomMessage] = useState(false);
  
  // Professional touches
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const validateForm = () => {
    const errors: {[key: string]: string} = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const subject = encodeURIComponent(`CyberCellPakistan Contact: ${formData.name} (${formData.email})`);
      const body = encodeURIComponent(formData.message);
      const mailto = `mailto:${NEW_EMAIL}?subject=${subject}&body=${body}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${NEW_EMAIL}&su=${subject}&body=${body}`;
      const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
      const linkToUse = isMobile ? mailto : gmailUrl;
      
      setMailtoLink(linkToUse);
      setSent(true);
      setShowSuccessMessage(true);
      // Auto-hide success message after 8 seconds
      setTimeout(() => setShowSuccessMessage(false), 8000);

      // Perform navigation synchronously to avoid popup blockers
      if (isMobile) {
        window.location.href = mailto;
      } else {
        const opened = window.open(gmailUrl, '_blank');
        if (!opened) {
          // Fallback if popup was blocked
          window.location.href = gmailUrl;
        }
      }

      // Optional slight delay for UX polish after triggering navigation
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Reset form
      setFormData({ name: '', email: '', message: '' });
      setSelectedTemplate(null);
      setIsCustomMessage(false);
      
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleTemplateSelect = (templateId: string) => {
    const template = EMAIL_TEMPLATES.find(t => t.id === templateId);
    if (template) {
      setSelectedTemplate(templateId);
      setFormData({
        ...formData,
        message: template.template
      });
      setIsCustomMessage(false);
      setShowTemplates(false);
    }
  };

  const handleCustomMessage = () => {
    setIsCustomMessage(true);
    setSelectedTemplate(null);
    setFormData({
      ...formData,
      message: ''
    });
  };

  const copyTemplate = async (templateId: string) => {
    const template = EMAIL_TEMPLATES.find(t => t.id === templateId);
    if (template) {
      try {
        await navigator.clipboard.writeText(template.template);
        setCopiedTemplate(templateId);
        setTimeout(() => setCopiedTemplate(null), 2000);
      } catch (_err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = template.template;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setCopiedTemplate(templateId);
        setTimeout(() => setCopiedTemplate(null), 2000);
      }
    }
  };

  const getSelectedTemplate = () => {
    return EMAIL_TEMPLATES.find(t => t.id === selectedTemplate);
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      {/* Professional Notification System */}
      {showSuccessMessage && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full mx-4"
        >
          <div className="bg-green-500/90 backdrop-blur-sm border border-green-400/50 rounded-xl p-4 shadow-2xl">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <Check className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-white">
                  Message prepared successfully!
                </p>
                <p className="text-xs text-green-100">
                  Your email client should open automatically
                </p>
              </div>
              <button
                onClick={() => setShowSuccessMessage(false)}
                className="flex-shrink-0 text-green-100 hover:text-white transition-colors"
              >
                <span className="sr-only">Close</span>
                <span className="text-lg">×</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
      
      <div className="max-w-7xl mx-auto">
        {/* Professional Header with Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-8">
            <a href="/" className="hover:text-cyan-400 transition-colors">Home</a>
            <span>/</span>
            <span className="text-cyan-400">Contact</span>
          </nav>
          
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <MessageCircle className="h-16 w-16 text-cyan-400" />
                <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl animate-pulse"></div>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Contact Our Team
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-6">
              Get in touch with our student-led cybersecurity team. We're here to help you with any cybersecurity concerns or questions.
            </p>
            
            {/* Professional Stats */}
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">24/7</div>
                <div className="text-sm text-gray-400">Support Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">&lt; 24h</div>
                <div className="text-sm text-gray-400">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">100%</div>
                <div className="text-sm text-gray-400">Confidential</div>
              </div>
            </div>
          </div>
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
            <div className="border-b border-gray-700/50 pb-4 mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Send us a Message</h2>
              <p className="text-gray-400 text-sm">
                Fill out the form below and we'll get back to you within 24 hours. 
                For urgent matters, use our WhatsApp support line.
              </p>
            </div>
            {sent ? (
              <div className="text-center space-y-6">
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                      <Check className="h-8 w-8 text-green-400" />
                    </div>
                    <div className="absolute inset-0 bg-green-400/20 rounded-full blur-xl animate-pulse"></div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-green-400">Message Ready to Send!</h3>
                  <p className="text-gray-300">
                    Your message has been prepared and is ready to send. If your email app didn't open automatically, 
                    <a href={mailtoLink} className="underline text-cyan-400 hover:text-cyan-300 transition-colors" target="_blank" rel="noopener noreferrer"> click here</a> 
                    or copy this email address: <span className="font-mono bg-gray-700/50 px-2 py-1 rounded text-cyan-300">{NEW_EMAIL}</span>
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-semibold transition-all duration-300 hover:from-cyan-600 hover:to-purple-600 transform hover:scale-105"
                    onClick={() => setSent(false)}
                  >
                    Send Another Message
                  </button>
                  <button
                    className="px-6 py-2 bg-gray-600/50 hover:bg-gray-600/70 text-gray-300 rounded-lg font-semibold transition-all duration-300 border border-gray-500/30"
                    onClick={() => setShowSuccessMessage(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 transition-all duration-200 ${
                    formErrors.name 
                      ? 'border-red-500 focus:border-red-400 focus:ring-1 focus:ring-red-400' 
                      : 'border-gray-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                  }`}
                  placeholder="Enter your full name"
                />
                {formErrors.name && (
                  <p className="mt-1 text-sm text-red-400 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-1" />
                    {formErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 transition-all duration-200 ${
                    formErrors.email 
                      ? 'border-red-500 focus:border-red-400 focus:ring-1 focus:ring-red-400' 
                      : 'border-gray-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                  }`}
                  placeholder="Enter your email address"
                />
                {formErrors.email && (
                  <p className="mt-1 text-sm text-red-400 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-1" />
                    {formErrors.email}
                  </p>
                )}
              </div>

              {/* Email Template Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium text-gray-300">
                    Message
                  </label>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={() => setShowTemplates(!showTemplates)}
                      className="flex items-center space-x-1 px-3 py-1 text-xs bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors"
                    >
                      <FileText className="h-3 w-3" />
                      <span>Templates</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCustomMessage}
                      className="flex items-center space-x-1 px-3 py-1 text-xs bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-colors"
                    >
                      <Edit3 className="h-3 w-3" />
                      <span>Custom</span>
                    </button>
                  </div>
                </div>

                {/* Template Selection */}
                {showTemplates && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-gray-900/50 rounded-lg p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-semibold text-gray-300">Choose a Professional Template:</h4>
                      <span className="text-xs text-gray-500">{EMAIL_TEMPLATES.length} templates available</span>
                    </div>
                    
                    <div className="grid gap-3">
                      {EMAIL_TEMPLATES.map((template) => (
                        <div
                          key={template.id}
                          className="group relative p-4 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-all duration-200 cursor-pointer border border-transparent hover:border-cyan-500/30"
                          onClick={() => handleTemplateSelect(template.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="flex items-center justify-center w-8 h-8 bg-gray-700/50 rounded-lg group-hover:bg-gray-600/50 transition-colors">
                                {template.icon}
                              </div>
                              <div>
                                <div className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
                                  {template.title}
                                </div>
                                <div className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                                  {template.description}
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                copyTemplate(template.id);
                              }}
                              className="p-2 text-gray-400 hover:text-white hover:bg-gray-600/50 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                              title="Copy template to clipboard"
                            >
                              {copiedTemplate === template.id ? (
                                <Check className="h-4 w-4 text-green-400" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                          
                          {/* Hover effect indicator */}
                          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"></div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="pt-3 border-t border-gray-700/50">
                      <p className="text-xs text-gray-500 text-center">
                        Click on any template to load it into your message, or use the copy button to copy to clipboard
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Selected Template Info */}
                {selectedTemplate && !showTemplates && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-6 h-6 bg-green-500/20 rounded-full">
                        <Check className="h-4 w-4 text-green-400" />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-green-400">
                          Template loaded: {getSelectedTemplate()?.title}
                        </span>
                        <div className="text-xs text-green-300/70">
                          Customize the message below as needed
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCustomMessage}
                      className="px-3 py-1 text-xs bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-colors hover:text-green-300"
                    >
                      Change Template
                    </button>
                  </motion.div>
                )}

                {/* Custom Message Indicator */}
                {isCustomMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg"
                  >
                    <div className="flex items-center justify-center w-6 h-6 bg-purple-500/20 rounded-full">
                      <Edit3 className="h-4 w-4 text-purple-400" />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-purple-400">Custom Message Mode</span>
                      <div className="text-xs text-purple-300/70">
                        Write your own message from scratch
                      </div>
                    </div>
                  </motion.div>
                )}

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={8}
                    className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 transition-all duration-200 resize-none ${
                      formErrors.message 
                        ? 'border-red-500 focus:border-red-400 focus:ring-1 focus:ring-red-400' 
                        : 'border-gray-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                    }`}
                    placeholder={
                      selectedTemplate 
                        ? "Template loaded - customize as needed..." 
                        : "Describe your cybersecurity concern or question, or choose a template above..."
                    }
                  />
                  <div className="flex justify-between items-center mt-2">
                    {formErrors.message && (
                      <p className="text-sm text-red-400 flex items-center">
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        {formErrors.message}
                      </p>
                    )}
                    <div className="text-xs text-gray-500 ml-auto">
                      {formData.message.length}/1000 characters
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform ${
                  isSubmitting
                    ? 'bg-gray-600 cursor-not-allowed opacity-75'
                    : 'bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 hover:scale-105'
                } text-white`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <SendHorizontal className="h-5 w-5 icon-animate" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
            )}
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
                    <MessageCircle className="h-8 w-8 text-green-400 icon-animate" />
                    <div className="absolute inset-0 bg-green-400/20 rounded-full blur-lg"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">WhatsApp Support</h3>
                    <a href="https://wa.me/923219848276" className="text-gray-400 hover:text-green-400 transition-colors">+92 321 9848276</a>
                    <p className="text-sm text-green-400">24/7 Confidential Support</p>
                  </div>
                </div>



                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="relative">
                    <Mail className="h-8 w-8 text-purple-400 icon-animate" />
                    <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-lg"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Email Support</h3>
                    <p className="text-gray-400">{NEW_EMAIL}</p>
                    <p className="text-sm text-purple-400">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="relative">
                    <MapPin className="h-8 w-8 text-red-400 icon-animate" />
                    <div className="absolute inset-0 bg-red-400/20 rounded-full blur-lg"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Office Location</h3>
                    <p className="text-gray-400">Gujrat</p>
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
                  href="https://instagram.com/cybercell_pakistan"
                  className="group p-3 bg-pink-500/20 hover:bg-pink-500/30 text-pink-400 rounded-lg transition-all duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="h-6 w-6 group-hover:scale-110 transition-transform" />
                </a>
              </div>
              
              <p className="text-gray-400 mt-4 text-sm">
                Stay updated with the latest cybersecurity news and alerts
              </p>
            </div>

            {/* Emergency Notice */}
            <div className="bg-gradient-to-r from-red-900/20 to-orange-900/20 rounded-xl border border-red-500/20 p-6">
              <h3 className="text-lg font-bold text-red-400 mb-2 flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Emergency Support</span>
              </h3>
              <p className="text-gray-300 text-sm">
                If you're experiencing an active cyber attack or immediate threat, use our WhatsApp emergency line 
                for instant assistance. We respond to emergency situations within minutes.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Professional FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Before contacting us, you might find answers to common questions in our FAQ section. 
              We've compiled the most frequently asked questions to help you get quick answers.
            </p>
          </div>
          
          <div className="flex justify-center mb-8">
            <button
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              onClick={() => setShowFAQ((prev) => !prev)}
            >
              {showFAQ ? 'Hide FAQ' : 'View FAQ'}
            </button>
          </div>
          
          {showFAQ && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-5xl mx-auto"
            >
              <div className="grid gap-3 sm:gap-4">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/30 overflow-hidden">
                    <button
                      className="w-full flex justify-between items-start sm:items-center text-lg font-semibold text-cyan-400 bg-gray-800/60 hover:bg-gray-700/60 px-6 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-200"
                      onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    >
                      <span className="text-left text-sm sm:text-base lg:text-lg font-semibold text-cyan-400 break-words leading-tight hyphens-none max-w-full overflow-hidden whitespace-normal flex-1 pr-4" style={{ wordBreak: 'keep-all', overflowWrap: 'break-word', wordSpacing: 'normal' }}>{faq.question}</span>
                      <span className="ml-4 text-purple-400 text-xl font-bold transition-transform duration-200 flex-shrink-0">
                        {openIndex === idx ? '−' : '+'}
                      </span>
                    </button>
                    {openIndex === idx && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 py-4 bg-gray-900/50 border-t border-gray-700/30"
                      >
                        <p className="text-gray-300 text-base leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Professional Call-to-Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-cyan-900/20 to-purple-900/20 rounded-2xl border border-cyan-500/20 p-6 sm:p-8 lg:p-12">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-300 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
              Don't wait until it's too late. Our cybersecurity experts are here to help you 
              protect your digital life and secure your online presence.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <a
                href="https://wa.me/923219848276"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-center flex items-center justify-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Support
              </a>
              <button
                onClick={() => setShowTemplates(true)}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-center flex items-center justify-center"
              >
                Use Email Templates
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}