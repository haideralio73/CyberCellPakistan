import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Globe, AlertTriangle, Shield, Users, Heart, CreditCard } from 'lucide-react';

export default function EmergencyPage() {
  const emergencyContacts = [
    {
      icon: Shield,
      title: '🚓 FIA Cybercrime Reporting & NCCIA',
      description: 'Federal Investigation Agency & National Center for Cyber Crimes Investigation and Analysis',
      contacts: [
        { type: 'phone', label: 'FIA Headquarters', value: '051-9252401' },
        { type: 'phone', label: 'NCCIA Helpline', value: '051-9106691' },
        { type: 'phone', label: 'FIA Cybercrime Wing', value: '051-9252414' },
        { type: 'phone', label: 'FIA Anti-Corruption', value: '051-9252415' },
        { type: 'email', label: 'Email Support', value: 'helpdesk@nr3c.gov.pk' },
        { type: 'web', label: 'FIA Online Complaint', value: 'https://complaint.fia.gov.pk' },
        { type: 'web', label: 'NCCIA Portal', value: 'https://nr3c.gov.pk' }
      ],
      note: 'NCCIA works under FIA for cybercrime investigation. File complaints online or call directly. Contact CyberCellPakistan for guidance on case preparation and follow-up support.'
    },
    {
      icon: Shield,
      title: '🏛️ FIA Regional Offices',
      description: 'FIA offices across major cities in Pakistan',
      contacts: [
        { type: 'phone', label: 'FIA Karachi', value: '021-99203301' },
        { type: 'phone', label: 'FIA Lahore', value: '042-99203501' },
        { type: 'phone', label: 'FIA Peshawar', value: '091-9213201' },
        { type: 'phone', label: 'FIA Quetta', value: '081-9202801' },
        { type: 'phone', label: 'FIA Multan', value: '061-9203701' },
        { type: 'phone', label: 'FIA Faisalabad', value: '041-9203601' },
        { type: 'phone', label: 'FIA Rawalpindi', value: '051-9252501' },
        { type: 'phone', label: 'FIA Hyderabad', value: '022-9203401' }
      ],
      note: 'Contact your nearest FIA office for in-person assistance. All offices handle cybercrime cases and can guide you to the appropriate department.'
    },
    {
      icon: AlertTriangle,
      title: '🚨 Emergency Police & Rescue',
      description: 'Immediate emergency response services',
      contacts: [
        { type: 'phone', label: 'Police Emergency', value: '15' },
        { type: 'phone', label: 'Punjab Police Emergency', value: '1124' },
        { type: 'phone', label: 'Rescue & Ambulance', value: '1122' },
        { type: 'phone', label: 'Edhi Emergency', value: '115' }
      ]
    },
    {
      icon: Users,
      title: '👩 Women & Children Protection',
      description: 'Specialized support for women and children',
      contacts: [
        { type: 'phone', label: 'Punjab Women Helpline', value: '1043' },
        { type: 'phone', label: 'National Women Helpline (MoHR)', value: '1099' },
        { type: 'phone', label: 'Child Protection Bureau', value: '1121' }
      ]
    },
    {
      icon: CreditCard,
      title: '💳 Bank Scam Hotlines',
      description: 'Report financial fraud and banking scams',
      contacts: [
        { type: 'phone', label: 'HBL Fraud Hotline', value: '021-111-111-425' },
        { type: 'phone', label: 'Meezan Bank', value: '111-331-331' },
        { type: 'phone', label: 'UBL Helpline', value: '111-825-888' },
        { type: 'phone', label: 'Allied Bank', value: '111-225-225' },
        { type: 'phone', label: 'MCB Bank', value: '111-000-622' },
        { type: 'phone', label: 'Standard Chartered', value: '111-478-272' },
        { type: 'phone', label: 'Askari Bank', value: '111-225-275' },
        { type: 'web', label: 'SBP Complaint Portal', value: 'https://www.sbp.org.pk' }
      ]
    },
    {
      icon: Phone,
      title: '📞 Provincial Police Helplines',
      description: 'Provincial police emergency and cybercrime units',
      contacts: [
        { type: 'phone', label: 'Punjab Police Helpline', value: '1124' },
        { type: 'phone', label: 'Sindh Police Helpline', value: '15' },
        { type: 'phone', label: 'KPK Police Helpline', value: '1717' },
        { type: 'phone', label: 'Balochistan Police', value: '15' },
        { type: 'phone', label: 'Islamabad Police', value: '15' },
        { type: 'phone', label: 'AJK Police', value: '15' }
      ]
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'phone': return <Phone className="h-4 w-4" />;
      case 'email': return <Mail className="h-4 w-4" />;
      case 'web': return <Globe className="h-4 w-4" />;
      default: return <Phone className="h-4 w-4" />;
    }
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">
            🚨 Emergency & Legal Helpline Directory
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive directory of emergency services, law enforcement, and specialized support across Pakistan. Compiled by our research team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {emergencyContacts.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-red-500/20 p-4 sm:p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative">
                  <category.icon className="h-8 w-8 text-red-400" />
                  <div className="absolute inset-0 bg-red-400/20 rounded-full blur-lg"></div>
                </div>
                <h2 className="text-xl font-bold text-white">{category.title}</h2>
              </div>

              <p className="text-gray-400 mb-6">{category.description}</p>

              <div className="space-y-3">
                {category.contacts.map((contact, contactIndex) => (
                  <div
                    key={contactIndex}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 bg-gray-700/50 rounded-lg border border-gray-600/50 hover:border-red-500/50 transition-all duration-300 space-y-2 sm:space-y-0"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-red-400">
                        {getIcon(contact.type)}
                      </div>
                      <span className="text-gray-300 font-medium">{contact.label}</span>
                    </div>
                    <div className="text-white font-mono text-sm sm:text-base ml-7 sm:ml-0">
                      {contact.type === 'web' ? (
                        <a 
                          href={contact.value} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:text-cyan-300 transition-colors break-all"
                        >
                          {contact.value}
                        </a>
                      ) : contact.type === 'email' ? (
                        <a 
                          href={`mailto:${contact.value}`}
                          className="text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <a 
                          href={`tel:${contact.value}`}
                          className="text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          {contact.value}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {category.note && (
                <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-500/20 rounded-lg">
                  <p className="text-yellow-400 text-sm">{category.note}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-gradient-to-r from-red-900/20 to-pink-900/20 rounded-xl border border-red-500/20 text-center"
        >
          <AlertTriangle className="h-16 w-16 text-red-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-red-400 mb-4">🚨 In Case of Immediate Danger</h3>
          <p className="text-gray-300 mb-4">
            If you are in immediate physical danger, call <strong className="text-red-400">15 (Police Emergency)</strong> first.
          </p>
          <p className="text-gray-400">
            For cybercrime support and guidance, contact our WhatsApp helpline after ensuring your immediate safety.
          </p>
        </motion.div>
      </div>
    </div>
  );
}