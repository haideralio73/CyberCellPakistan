import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Lock, DollarSign, FileText, AlertTriangle, Clock, CheckCircle } from 'lucide-react';

export default function TermsPage() {
  const sections = [
    {
      icon: Users,
      title: '1. Who We Are',
      content: [
        'CyberCell Pakistan is a student-led initiative by Software Engineering students aiming to assist cybercrime victims by:',
        '• Providing legal awareness',
        '• Helping file anonymous complaints',
        '• Offering 1-on-1 private sessions',
        '• Sharing digital safety tools and best practices',
        '',
        'We are not affiliated with the FIA or any government agency.'
      ]
    },
    {
      icon: Shield,
      title: '2. Scope of Services',
      content: [
        'We offer:',
        '• Guidance for cybercrime reporting',
        '• Awareness and security advice',
        '• Educational content and tools',
        '• Support with preparing complaints to be filed with relevant authorities',
        '• Help you create your case file anonymously',
        '',
        'We do not:',
        '• Represent clients in court',
        '• Guarantee case outcomes',
        '• Act as a substitute for legal professionals or law enforcement'
      ]
    },
    {
      icon: CheckCircle,
      title: '3. Eligibility',
      content: [
        'Our services are open to:',
        '• Individuals aged 13 and above',
        '• Residents of Pakistan (preferably, but we offer general advice globally)',
        '',
        'We reserve the right to refuse service to anyone found misusing the platform.'
      ]
    },
    {
      icon: Lock,
      title: '4. Confidentiality',
      content: [
        'We respect your privacy:',
        '• No personal data is stored without consent',
        '• Anonymous sessions are encouraged',
        '• Data shared during private sessions is kept strictly confidential',
        '',
        'Refer to our Privacy Policy for full details.'
      ]
    },
    {
      icon: DollarSign,
      title: '5. Services and Support',
      content: [
        'We provide free guidance and support:',
        '• Free general guidance and consultation',
        '• Anonymous case file preparation assistance',
        '• Emotional support and counseling referrals',
        '• No charges for any basic or initial services',
        '',
        'If your case requires specialized or extended services, any discussion of costs or fees will only happen after we have fully understood your situation and you have agreed to proceed. We never charge or discuss fees before talking to you about your case.'
      ]
    },
    {
      icon: FileText,
      title: '6. Use of External Tools',
      content: [
        'We provide links to tools for:',
        '• Cybersecurity',
        '• Device safety',
        '• Reporting assistance',
        '',
        'These tools are offered "as-is" and we are not responsible for third-party websites, downloads, or usage outcomes. Always scan files before using.'
      ]
    },
    {
      icon: AlertTriangle,
      title: '7. Limitation of Liability',
      content: [
        'We are not liable for:',
        '• Any loss, damage, or harm caused by reliance on our guidance',
        '• Misuse of information or tools provided',
        '• Delays or errors caused by third-party services (e.g., FIA or legal bodies)',
        '',
        'Use of our platform is at your own risk.'
      ]
    },
    {
      icon: Clock,
      title: '8. Changes to Terms',
      content: [
        'We may update these Terms at any time. Continued use of the website after changes implies your acceptance of the new terms.'
      ]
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Terms & Conditions
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-4">
            CyberCell Pakistan - Student-Led Cybersecurity Initiative
          </p>
          <p className="text-sm text-gray-500">
            Last Updated: July 24, 2025
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 p-6 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl border border-blue-500/20"
        >
          <p className="text-gray-300 leading-relaxed">
            Welcome to CyberCell Pakistan. By accessing or using our website and services, you agree to the following terms and conditions. Please read them carefully.
          </p>
        </motion.div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6 hover:border-cyan-500/40 transition-all duration-300"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative">
                  <section.icon className="h-8 w-8 text-cyan-400" />
                  <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-lg"></div>
                </div>
                <h2 className="text-xl font-bold text-white">{section.title}</h2>
              </div>

              <div className="space-y-2">
                {section.content.map((line, lineIndex) => (
                  <p key={lineIndex} className={`text-gray-300 ${line === '' ? 'mb-2' : ''} ${line.startsWith('•') ? 'ml-4' : ''}`}>
                    {line}
                  </p>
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
          className="mt-16 p-8 bg-gradient-to-r from-green-900/20 to-cyan-900/20 rounded-xl border border-green-500/20 text-center"
        >
          <Shield className="h-16 w-16 text-green-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-green-400 mb-4">Need Help Understanding These Terms?</h3>
          <p className="text-gray-300 mb-6">
            Our team is here to clarify any questions about our terms and services. Contact us through WhatsApp for immediate assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
            >
              WhatsApp Support
            </a>
            <a
              href="/contact"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition-colors"
            >
              Contact Form
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}