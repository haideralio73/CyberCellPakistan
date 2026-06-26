import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wifi, 
  Shield, 
  Router, 
  Network, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  BarChart3
} from 'lucide-react';

interface NetworkAssessment {
  score: number;
  risk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  recommendations: Recommendation[];
  details: NetworkDetails;
  threats: Threat[];
}

interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  category: string;
  steps: string[];
  resources?: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

interface NetworkDetails {
  wifiSecurity: WifiSecurityInfo;
  routerSecurity: RouterSecurityInfo;
  networkConfig: NetworkConfigInfo;
  deviceInventory: DeviceInfo[];
}

interface WifiSecurityInfo {
  networkType: string;
  encryption: string;
  signalStrength: number;
  isHidden: boolean;
  securityScore: number;
  vulnerabilities: string[];
}

interface RouterSecurityInfo {
  model: string;
  firmware: string;
  adminAccess: boolean;
  defaultCredentials: boolean;
  firewallEnabled: boolean;
  securityScore: number;
  vulnerabilities: string[];
}

interface NetworkConfigInfo {
  ipAddress: string;
  subnet: string;
  gateway: string;
  dns: string[];
  dhcpEnabled: boolean;
  securityScore: number;
  vulnerabilities: string[];
}

interface DeviceInfo {
  name: string;
  type: string;
  ip: string;
  mac: string;
  lastSeen: string;
  isTrusted: boolean;
}

interface Threat {
  type: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  description: string;
  impact: string;
  mitigation: string[];
}

const NETWORK_TYPES = {
  'WPA3': { security: 95, description: 'Latest and most secure WiFi protocol' },
  'WPA2': { security: 85, description: 'Current standard, generally secure' },
  'WPA': { security: 60, description: 'Older protocol, should be upgraded' },
  'WEP': { security: 20, description: 'Very outdated and insecure' },
  'Open': { security: 0, description: 'No encryption, extremely vulnerable' }
};

const COMMON_PORTS = {
  '21': { service: 'FTP', risk: 'HIGH', description: 'File Transfer Protocol - often unsecured' },
  '22': { service: 'SSH', risk: 'MEDIUM', description: 'Secure Shell - should be properly configured' },
  '23': { service: 'Telnet', risk: 'CRITICAL', description: 'Unencrypted remote access - very dangerous' },
  '25': { service: 'SMTP', risk: 'MEDIUM', description: 'Email sending - can be exploited for spam' },
  '53': { service: 'DNS', risk: 'LOW', description: 'Domain Name System - essential service' },
  '80': { service: 'HTTP', risk: 'MEDIUM', description: 'Web traffic - should use HTTPS' },
  '110': { service: 'POP3', risk: 'MEDIUM', description: 'Email receiving - unencrypted' },
  '143': { service: 'IMAP', risk: 'MEDIUM', description: 'Email receiving - unencrypted' },
  '443': { service: 'HTTPS', risk: 'LOW', description: 'Secure web traffic' },
  '3389': { service: 'RDP', risk: 'HIGH', description: 'Remote Desktop - should be secured' },
  '8080': { service: 'HTTP Alt', risk: 'MEDIUM', description: 'Alternative web port' }
};

const ROUTER_VULNERABILITIES = [
  {
    id: 'default-credentials',
    title: 'Default Admin Credentials',
    description: 'Router still using factory default username/password',
    severity: 'CRITICAL',
    impact: 'Complete network compromise possible',
    mitigation: [
      'Change default admin username and password',
      'Use strong, unique credentials',
      'Enable admin access restrictions'
    ]
  },
  {
    id: 'outdated-firmware',
    title: 'Outdated Firmware',
    description: 'Router firmware not updated to latest version',
    severity: 'HIGH',
    impact: 'Known vulnerabilities may be exploitable',
    mitigation: [
      'Check for firmware updates regularly',
      'Enable automatic updates if available',
      'Backup settings before updating'
    ]
  },
  {
    id: 'weak-wifi-password',
    title: 'Weak WiFi Password',
    description: 'WiFi password is too simple or common',
    severity: 'HIGH',
    impact: 'Unauthorized network access',
    mitigation: [
      'Use 12+ character password',
      'Include uppercase, lowercase, numbers, symbols',
      'Avoid common words or patterns'
    ]
  },
  {
    id: 'wps-enabled',
    title: 'WPS Enabled',
    description: 'WiFi Protected Setup is enabled',
    severity: 'MEDIUM',
    impact: 'Potential for brute force attacks',
    mitigation: [
      'Disable WPS in router settings',
      'Use manual WiFi configuration',
      'Monitor for unauthorized connections'
    ]
  },
  {
    id: 'remote-admin',
    title: 'Remote Admin Access',
    description: 'Router admin accessible from internet',
    severity: 'HIGH',
    impact: 'Remote attacks possible',
    mitigation: [
      'Disable remote admin access',
      'Use VPN for remote management',
      'Restrict admin access to local network'
    ]
  }
];

const WIFI_SECURITY_RECOMMENDATIONS = [
  {
    id: 'upgrade-wpa3',
    title: 'Upgrade to WPA3',
    description: 'Switch to the latest WiFi security protocol',
    priority: 'High' as const,
    category: 'WiFi Security',
    difficulty: 'Medium' as const,
    steps: [
      'Check if your router supports WPA3',
      'Update router firmware to latest version',
      'Configure WPA3 in router settings',
      'Update all connected devices to support WPA3',
      'Test connectivity after upgrade'
    ],
    resources: ['Router manufacturer website', 'Device compatibility lists']
  },
  {
    id: 'strong-password',
    title: 'Use Strong WiFi Password',
    description: 'Implement a complex, unique WiFi password',
    priority: 'Critical' as const,
    category: 'WiFi Security',
    difficulty: 'Easy' as const,
    steps: [
      'Generate a 12+ character password',
      'Include uppercase, lowercase, numbers, symbols',
      'Avoid personal information or common words',
      'Change password in router settings',
      'Update all connected devices'
    ],
    resources: ['Password generators', 'Password strength checkers']
  },
  {
    id: 'hide-network',
    title: 'Hide WiFi Network',
    description: 'Disable SSID broadcasting to reduce visibility',
    priority: 'Medium' as const,
    category: 'WiFi Security',
    difficulty: 'Easy' as const,
    steps: [
      'Access router admin panel',
      'Find WiFi settings section',
      'Disable SSID broadcasting',
      'Manually connect devices using network name',
      'Document network name for future use'
    ]
  },
  {
    id: 'guest-network',
    title: 'Create Guest Network',
    description: 'Separate network for visitors and IoT devices',
    priority: 'Medium' as const,
    category: 'WiFi Security',
    difficulty: 'Medium' as const,
    steps: [
      'Enable guest network feature in router',
      'Set separate password for guest network',
      'Configure network isolation',
      'Set bandwidth limits if available',
      'Regularly change guest network password'
    ]
  }
];

const ROUTER_SECURITY_RECOMMENDATIONS = [
  {
    id: 'change-credentials',
    title: 'Change Default Credentials',
    description: 'Replace factory default admin credentials',
    priority: 'Critical' as const,
    category: 'Router Security',
    difficulty: 'Easy' as const,
    steps: [
      'Access router admin panel',
      'Navigate to admin settings',
      'Change default username',
      'Set strong, unique password',
      'Save changes and test access'
    ]
  },
  {
    id: 'update-firmware',
    title: 'Update Router Firmware',
    description: 'Install latest security patches and features',
    priority: 'High' as const,
    category: 'Router Security',
    difficulty: 'Medium' as const,
    steps: [
      'Check current firmware version',
      'Visit manufacturer website',
      'Download latest firmware',
      'Backup current settings',
      'Install firmware update',
      'Restore settings if needed'
    ]
  },
  {
    id: 'disable-wps',
    title: 'Disable WPS',
    description: 'Turn off WiFi Protected Setup feature',
    priority: 'Medium' as const,
    category: 'Router Security',
    difficulty: 'Easy' as const,
    steps: [
      'Access router admin panel',
      'Find WiFi settings',
      'Locate WPS settings',
      'Disable WPS feature',
      'Save changes'
    ]
  },
  {
    id: 'configure-firewall',
    title: 'Configure Firewall',
    description: 'Enable and configure built-in firewall',
    priority: 'High' as const,
    category: 'Router Security',
    difficulty: 'Medium' as const,
    steps: [
      'Access router admin panel',
      'Find firewall settings',
      'Enable firewall if disabled',
      'Configure basic rules',
      'Test internet connectivity',
      'Monitor for blocked connections'
    ]
  }
]; 

export default function NetworkSecurityScanner() {
  const [assessment, setAssessment] = useState<NetworkAssessment | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    networkType: '',
    encryption: '',
    signalStrength: 0,
    isHidden: false,
    routerModel: '',
    firmware: '',
    adminAccess: false,
    defaultCredentials: false,
    firewallEnabled: false,
    wpsEnabled: false,
    remoteAdmin: false,
    guestNetwork: false
  });
  const [showDetails, setShowDetails] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'assessment' | 'recommendations' | 'threats' | 'guide'>('assessment');

  const handleInputChange = (field: string, value: string | number | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const analyzeNetwork = async () => {
    setIsScanning(true);
    setCurrentStep(0);
    
    // Simulate scanning process
    const steps = ['Analyzing WiFi Security...', 'Checking Router Configuration...', 'Assessing Network Threats...', 'Generating Recommendations...'];
    
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    const result = performNetworkAssessment(formData);
    setAssessment(result);
    setIsScanning(false);
    setActiveTab('assessment');
  };

  const performNetworkAssessment = (data: typeof formData): NetworkAssessment => {
    let totalScore = 100;
    const threats: Threat[] = [];
    const recommendations: Recommendation[] = [];

    // WiFi Security Analysis
    const wifiScore = analyzeWifiSecurity(data);
    totalScore = (totalScore + wifiScore) / 2;

    // Router Security Analysis
    const routerScore = analyzeRouterSecurity(data);
    totalScore = (totalScore + routerScore) / 2;

    // Generate threats based on vulnerabilities
    if (data.defaultCredentials) {
      threats.push({
        type: 'Default Credentials',
        severity: 'CRITICAL',
        description: 'Router using factory default credentials',
        impact: 'Complete network compromise possible',
        mitigation: [
          'Change default admin username and password immediately',
          'Use strong, unique credentials',
          'Enable admin access restrictions'
        ]
      });
      recommendations.push(...ROUTER_SECURITY_RECOMMENDATIONS.filter(r => r.id === 'change-credentials'));
    }

    if (data.encryption === 'WEP' || data.encryption === 'Open') {
      threats.push({
        type: 'Weak WiFi Encryption',
        severity: 'CRITICAL',
        description: 'WiFi network using outdated or no encryption',
        impact: 'All network traffic can be intercepted',
        mitigation: [
          'Upgrade to WPA2 or WPA3 encryption',
          'Use strong WiFi password',
          'Consider hiding network SSID'
        ]
      });
      recommendations.push(...WIFI_SECURITY_RECOMMENDATIONS.filter(r => r.id === 'upgrade-wpa3'));
    }

    if (data.wpsEnabled) {
      threats.push({
        type: 'WPS Enabled',
        severity: 'MEDIUM',
        description: 'WiFi Protected Setup is enabled',
        impact: 'Potential for brute force attacks',
        mitigation: [
          'Disable WPS in router settings',
          'Use manual WiFi configuration',
          'Monitor for unauthorized connections'
        ]
      });
      recommendations.push(...ROUTER_SECURITY_RECOMMENDATIONS.filter(r => r.id === 'disable-wps'));
    }

    if (data.remoteAdmin) {
      threats.push({
        type: 'Remote Admin Access',
        severity: 'HIGH',
        description: 'Router admin accessible from internet',
        impact: 'Remote attacks possible',
        mitigation: [
          'Disable remote admin access',
          'Use VPN for remote management',
          'Restrict admin access to local network'
        ]
      });
    }

    if (!data.firewallEnabled) {
      threats.push({
        type: 'Firewall Disabled',
        severity: 'HIGH',
        description: 'Router firewall is not enabled',
        impact: 'Network vulnerable to external attacks',
        mitigation: [
          'Enable router firewall',
          'Configure basic firewall rules',
          'Monitor firewall logs'
        ]
      });
      recommendations.push(...ROUTER_SECURITY_RECOMMENDATIONS.filter(r => r.id === 'configure-firewall'));
    }

    // Add general recommendations
    if (!recommendations.some(r => r.id === 'strong-password')) {
      recommendations.push(...WIFI_SECURITY_RECOMMENDATIONS.filter(r => r.id === 'strong-password'));
    }

    if (!recommendations.some(r => r.id === 'update-firmware')) {
      recommendations.push(...ROUTER_SECURITY_RECOMMENDATIONS.filter(r => r.id === 'update-firmware'));
    }

    // Determine risk level
    let risk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
    if (totalScore >= 80) risk = 'LOW';
    else if (totalScore >= 60) risk = 'MEDIUM';
    else if (totalScore >= 40) risk = 'HIGH';
    else risk = 'CRITICAL';

    return {
      score: Math.max(0, Math.round(totalScore)),
      risk,
      recommendations,
      threats,
      details: {
        wifiSecurity: {
          networkType: data.networkType,
          encryption: data.encryption,
          signalStrength: data.signalStrength,
          isHidden: data.isHidden,
          securityScore: wifiScore,
          vulnerabilities: []
        },
        routerSecurity: {
          model: data.routerModel,
          firmware: data.firmware,
          adminAccess: data.adminAccess,
          defaultCredentials: data.defaultCredentials,
          firewallEnabled: data.firewallEnabled,
          securityScore: routerScore,
          vulnerabilities: []
        },
        networkConfig: {
          ipAddress: '192.168.1.100',
          subnet: '255.255.255.0',
          gateway: '192.168.1.1',
          dns: ['8.8.8.8', '8.8.4.4'],
          dhcpEnabled: true,
          securityScore: 75,
          vulnerabilities: []
        },
        deviceInventory: [
          {
            name: 'Your Device',
            type: 'Computer',
            ip: '192.168.1.100',
            mac: 'AA:BB:CC:DD:EE:FF',
            lastSeen: 'Now',
            isTrusted: true
          }
        ]
      }
    };
  };

  const analyzeWifiSecurity = (data: typeof formData): number => {
    let score = 100;

    // Encryption type scoring
    const encryptionScores = {
      'WPA3': 95,
      'WPA2': 85,
      'WPA': 60,
      'WEP': 20,
      'Open': 0
    };

    if (data.encryption in encryptionScores) {
      score = (score + encryptionScores[data.encryption as keyof typeof encryptionScores]) / 2;
    }

    // Signal strength (weaker signal = more secure from outsiders)
    if (data.signalStrength > 80) score -= 10;
    else if (data.signalStrength > 60) score -= 5;

    // Hidden network bonus
    if (data.isHidden) score += 5;

    return Math.max(0, Math.min(100, score));
  };

  const analyzeRouterSecurity = (data: typeof formData): number => {
    let score = 100;

    // Default credentials penalty
    if (data.defaultCredentials) score -= 40;

    // WPS enabled penalty
    if (data.wpsEnabled) score -= 20;

    // Remote admin penalty
    if (data.remoteAdmin) score -= 30;

    // Firewall disabled penalty
    if (!data.firewallEnabled) score -= 25;

    return Math.max(0, Math.min(100, score));
  };

  const getRiskColor = (risk: string): string => {
    switch (risk) {
      case 'LOW': return 'text-green-400 bg-green-400/10';
      case 'MEDIUM': return 'text-yellow-400 bg-yellow-400/10';
      case 'HIGH': return 'text-orange-400 bg-orange-400/10';
      case 'CRITICAL': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'Critical': return 'text-red-400 bg-red-400/10';
      case 'High': return 'text-orange-400 bg-orange-400/10';
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'Low': return 'text-green-400 bg-green-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getDifficultyColor = (difficulty: string): string => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400 bg-green-400/10';
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'Hard': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  }; 

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-dark-bg to-darker-bg rounded-2xl border border-cyan-500/20 p-4 sm:p-5 md:p-6 lg:p-8 shadow-2xl w-full max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
          className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full mb-4 sm:mb-5 md:mb-6 lg:mb-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 animate-pulse"></div>
          <Network className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-white relative z-10" />
        </motion.div>
        <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4 md:mb-5 lg:mb-6">
          Network Security Scanner
        </h3>
        <p className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
          Analyze your WiFi network and router security to identify vulnerabilities and get personalized recommendations.
        </p>
      </div>

             {/* Input Form */}
       <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-8 mb-6 sm:mb-8 md:mb-10 lg:mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs md:text-sm font-semibold text-gray-300 mb-2 md:mb-3">Network Type</label>
                         <select
               value={formData.networkType}
               onChange={(e) => handleInputChange('networkType', e.target.value)}
               className="w-full p-2.5 md:p-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white text-xs md:text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 min-h-[40px] md:min-h-[44px] backdrop-blur-sm transition-all duration-300 hover:border-gray-500"
             >
              <option value="">Select network type</option>
              <option value="WPA3">WPA3 (Most Secure)</option>
              <option value="WPA2">WPA2 (Standard)</option>
              <option value="WPA">WPA (Legacy)</option>
              <option value="WEP">WEP (Insecure)</option>
              <option value="Open">Open (No Security)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm sm:text-sm font-semibold text-gray-300 mb-3">Encryption</label>
            <select
              value={formData.encryption}
              onChange={(e) => handleInputChange('encryption', e.target.value)}
              className="w-full p-3 sm:p-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white text-sm sm:text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 min-h-[44px]"
            >
              <option value="">Select encryption</option>
              <option value="AES">AES (Strong)</option>
              <option value="TKIP">TKIP (Weak)</option>
              <option value="None">None (Insecure)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm sm:text-sm font-semibold text-gray-300 mb-3">Router Model</label>
                           <input
                 type="text"
                 value={formData.routerModel}
                 onChange={(e) => handleInputChange('routerModel', e.target.value)}
                 placeholder="e.g., TP-Link Archer C7"
                 className="w-full p-3 sm:p-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white text-sm sm:text-sm placeholder-gray-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 min-h-[44px] backdrop-blur-sm transition-all duration-300 hover:border-gray-500"
               />
          </div>
          
          <div>
            <label className="block text-sm sm:text-sm font-semibold text-gray-300 mb-3">Firmware Version</label>
            <input
              type="text"
              value={formData.firmware}
              onChange={(e) => handleInputChange('firmware', e.target.value)}
              placeholder="e.g., v1.2.3"
              className="w-full p-3 sm:p-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white text-sm sm:text-sm placeholder-gray-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 min-h-[44px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-4">
            <label className="block text-sm sm:text-sm font-semibold text-gray-300">Security Settings</label>
            <div className="space-y-3">
              <label className="flex items-center space-x-3 min-h-[44px]">
                                 <input
                   type="checkbox"
                   checked={formData.defaultCredentials}
                   onChange={(e) => handleInputChange('defaultCredentials', e.target.checked)}
                   className="rounded border-gray-600 text-cyan-500 focus:ring-cyan-500 h-5 w-5 transition-all duration-300 hover:scale-110"
                 />
                <span className="text-sm sm:text-sm text-gray-300">Using default credentials</span>
              </label>
              <label className="flex items-center space-x-3 min-h-[44px]">
                                 <input
                   type="checkbox"
                   checked={formData.firewallEnabled}
                   onChange={(e) => handleInputChange('firewallEnabled', e.target.checked)}
                   className="rounded border-gray-600 text-cyan-500 focus:ring-cyan-500 h-5 w-5 transition-all duration-300 hover:scale-110"
                 />
                <span className="text-sm sm:text-sm text-gray-300">Firewall enabled</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.wpsEnabled}
                  onChange={(e) => handleInputChange('wpsEnabled', e.target.checked)}
                  className="rounded border-gray-600 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-xs sm:text-sm text-gray-300">WPS enabled</span>
              </label>
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="block text-xs sm:text-sm font-semibold text-gray-300">Network Settings</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.isHidden}
                  onChange={(e) => handleInputChange('isHidden', e.target.checked)}
                  className="rounded border-gray-600 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-xs sm:text-sm text-gray-300">Hidden network</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.remoteAdmin}
                  onChange={(e) => handleInputChange('remoteAdmin', e.target.checked)}
                  className="rounded border-gray-600 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-xs sm:text-sm text-gray-300">Remote admin access</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.guestNetwork}
                  onChange={(e) => handleInputChange('guestNetwork', e.target.checked)}
                  className="rounded border-gray-600 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-xs sm:text-sm text-gray-300">Guest network enabled</span>
              </label>
            </div>
          </div>
        </div>

                 <motion.button
           whileHover={{ scale: 1.02 }}
           whileTap={{ scale: 0.98 }}
           onClick={analyzeNetwork}
           disabled={isScanning}
           className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-4 sm:py-5 md:py-6 lg:py-8 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-xl font-semibold hover:from-cyan-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 min-h-[56px] sm:min-h-[64px] md:min-h-[72px] lg:min-h-[80px] shadow-lg hover:shadow-xl text-sm sm:text-base md:text-lg lg:text-xl"
         >
                     {isScanning ? (
             <>
               <div className="animate-spin rounded-full h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 lg:h-8 lg:w-8 border-b-2 border-white"></div>
               <span className="text-sm sm:text-base md:text-lg lg:text-xl">{['Analyzing WiFi Security...', 'Checking Router Configuration...', 'Assessing Network Threats...', 'Generating Recommendations...'][currentStep]}</span>
             </>
           ) : (
             <>
               <Shield className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 lg:h-8 lg:w-8" />
               <span className="text-sm sm:text-base md:text-lg lg:text-xl">Scan Network</span>
             </>
           )}
        </motion.button>
      </div>

             {/* Results */}
       {assessment && (
         <motion.div
           initial={{ opacity: 0, y: 20, scale: 0.95 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12"
         >
                     {/* Security Score */}
           <motion.div
             initial={{ opacity: 0, scale: 0.95, y: 20 }}
             animate={{ opacity: 1, scale: 1, y: 0 }}
             transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
             className="bg-gray-800/30 rounded-xl p-6 sm:p-8 md:p-10 lg:p-12 border border-gray-600/30"
           >
                         <div className="flex items-center justify-between mb-4 sm:mb-6 md:mb-8">
               <h4 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-white">Network Security Score</h4>
               <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-cyan-400">{assessment.score}%</div>
             </div>
            
                         <div className="w-full bg-gray-700 rounded-full h-3 sm:h-4 md:h-5 lg:h-6 mb-4 sm:mb-6 md:mb-8 overflow-hidden border border-gray-600/30 relative">
               <motion.div
                 className="h-full rounded-full bg-gradient-to-r from-green-500 to-blue-500 shadow-lg relative overflow-hidden"
                 initial={{ width: 0 }}
                 animate={{ width: `${assessment.score}%` }}
                 transition={{ duration: 1.5, ease: "easeOut" }}
               >
                 <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-pulse"></div>
               </motion.div>
             </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
              <span className={`text-sm px-3 py-1 rounded-full ${getRiskColor(assessment.risk)}`}>
                {assessment.risk} RISK
              </span>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setAssessment(null)}
                className="px-4 py-2 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 hover:text-white rounded-lg transition-colors text-sm border border-gray-600/30"
              >
                Scan Again
              </motion.button>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-gray-700 pb-2">
            {[
              { id: 'assessment', label: 'Assessment', icon: BarChart3 },
              { id: 'threats', label: 'Threats', icon: AlertTriangle },
              { id: 'recommendations', label: 'Recommendations', icon: Shield },
              { id: 'guide', label: 'Security Guide', icon: Info }
            ].map((tab) => (
                             <motion.button
                 key={tab.id}
                 whileHover={{ scale: 1.02, y: -2 }}
                 whileTap={{ scale: 0.98 }}
                 onClick={() => setActiveTab(tab.id as 'assessment' | 'recommendations' | 'threats' | 'guide')}
                 className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                   activeTab === tab.id
                     ? 'text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 shadow-lg'
                     : 'text-gray-400 hover:text-white hover:bg-gray-700/50 hover:shadow-md'
                 }`}
               >
                <tab.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'assessment' && (
              <motion.div
                key="assessment"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* WiFi Security */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gray-800/30 rounded-xl p-6 border border-gray-600/30"
                >
                  <h5 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                    <Wifi className="h-5 w-5 text-cyan-400" />
                    <span>WiFi Security Analysis</span>
                  </h5>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-700/30 rounded-lg p-3">
                      <span className="text-sm text-gray-400">Encryption:</span>
                      <div className="text-white font-medium">{assessment.details.wifiSecurity.encryption}</div>
                    </div>
                    <div className="bg-gray-700/30 rounded-lg p-3">
                      <span className="text-sm text-gray-400">Security Score:</span>
                      <div className="text-white font-medium">{assessment.details.wifiSecurity.securityScore}%</div>
                    </div>
                    <div className="bg-gray-700/30 rounded-lg p-3">
                      <span className="text-sm text-gray-400">Signal Strength:</span>
                      <div className="text-white font-medium">{assessment.details.wifiSecurity.signalStrength}%</div>
                    </div>
                    <div className="bg-gray-700/30 rounded-lg p-3">
                      <span className="text-sm text-gray-400">Hidden Network:</span>
                      <div className="text-white font-medium">{assessment.details.wifiSecurity.isHidden ? 'Yes' : 'No'}</div>
                    </div>
                  </div>
                </motion.div>

                {/* Router Security */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gray-800/30 rounded-xl p-6 border border-gray-600/30"
                >
                  <h5 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                    <Router className="h-5 w-5 text-green-400" />
                    <span>Router Security Analysis</span>
                  </h5>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-700/30 rounded-lg p-3">
                      <span className="text-sm text-gray-400">Model:</span>
                      <div className="text-white font-medium">{assessment.details.routerSecurity.model || 'Not specified'}</div>
                    </div>
                    <div className="bg-gray-700/30 rounded-lg p-3">
                      <span className="text-sm text-gray-400">Security Score:</span>
                      <div className="text-white font-medium">{assessment.details.routerSecurity.securityScore}%</div>
                    </div>
                    <div className="bg-gray-700/30 rounded-lg p-3">
                      <span className="text-sm text-gray-400">Firewall:</span>
                      <div className="text-white font-medium">{assessment.details.routerSecurity.firewallEnabled ? 'Enabled' : 'No'}</div>
                    </div>
                    <div className="bg-gray-700/30 rounded-lg p-3">
                      <span className="text-sm text-gray-400">Default Credentials:</span>
                      <div className="text-white font-medium">{assessment.details.routerSecurity.defaultCredentials ? 'Yes (Critical)' : 'No'}</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {activeTab === 'threats' && (
              <motion.div
                key="threats"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                {assessment.threats.length > 0 ? (
                  assessment.threats.map((threat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card p-4 border-l-4 border-red-500"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h6 className="font-semibold text-text-primary">{threat.type}</h6>
                        <span className={`text-xs px-2 py-1 rounded-full ${getRiskColor(threat.severity)}`}>
                          {threat.severity}
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">{threat.description}</p>
                      <p className="text-xs text-red-400 mb-2"><strong>Impact:</strong> {threat.impact}</p>
                      <div>
                        <span className="text-xs text-text-secondary">Mitigation:</span>
                        <ul className="mt-1 space-y-1">
                          {threat.mitigation.map((step, idx) => (
                            <li key={idx} className="text-xs text-text-secondary flex items-start space-x-2">
                              <span className="text-blue-400 mt-1">•</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="card p-6 text-center">
                    <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <h5 className="text-lg font-semibold text-green-400 mb-2">No Critical Threats Found</h5>
                    <p className="text-text-secondary">Your network appears to be well-secured!</p>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'recommendations' && (
              <motion.div
                key="recommendations"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                {assessment.recommendations.map((rec, index) => (
                  <motion.div
                    key={rec.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h6 className="font-semibold text-text-primary">{rec.title}</h6>
                      <div className="flex space-x-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(rec.priority)}`}>
                          {rec.priority}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(rec.difficulty)}`}>
                          {rec.difficulty}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-text-secondary mb-3">{rec.description}</p>
                    
                    <button
                      onClick={() => setShowDetails(showDetails === rec.id ? null : rec.id)}
                      className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      {showDetails === rec.id ? 'Hide Details' : 'Show Implementation Steps'}
                    </button>

                    <AnimatePresence>
                      {showDetails === rec.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg"
                        >
                          <h6 className="text-sm font-semibold text-blue-400 mb-2">Implementation Steps:</h6>
                          <ol className="space-y-1">
                            {rec.steps.map((step, idx) => (
                              <li key={idx} className="text-xs text-text-secondary flex items-start space-x-2">
                                <span className="text-blue-400 mt-1 font-medium">{idx + 1}.</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                          {rec.resources && (
                            <div className="mt-3">
                              <h6 className="text-sm font-semibold text-purple-400 mb-2">Resources:</h6>
                              <div className="flex flex-wrap gap-2">
                                {rec.resources.map((resource, idx) => (
                                  <span key={idx} className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">
                                    {resource}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === 'guide' && (
              <motion.div
                key="guide"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="card p-6">
                  <h5 className="text-lg font-semibold text-text-primary mb-4">Network Security Best Practices</h5>
                  <div className="space-y-4">
                    <div>
                      <h6 className="font-medium text-text-primary mb-2">WiFi Security</h6>
                      <ul className="text-sm text-text-secondary space-y-1">
                        <li>• Use WPA3 or WPA2 encryption</li>
                        <li>• Create strong, unique passwords</li>
                        <li>• Hide your network SSID</li>
                        <li>• Use a guest network for visitors</li>
                      </ul>
                    </div>
                    <div>
                      <h6 className="font-medium text-text-primary mb-2">Router Security</h6>
                      <ul className="text-sm text-text-secondary space-y-1">
                        <li>• Change default admin credentials</li>
                        <li>• Keep firmware updated</li>
                        <li>• Enable firewall protection</li>
                        <li>• Disable WPS and remote admin</li>
                      </ul>
                    </div>
                    <div>
                      <h6 className="font-medium text-text-primary mb-2">Network Monitoring</h6>
                      <ul className="text-sm text-text-secondary space-y-1">
                        <li>• Regularly check connected devices</li>
                        <li>• Monitor network activity</li>
                        <li>• Use network security tools</li>
                        <li>• Keep security software updated</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
} 