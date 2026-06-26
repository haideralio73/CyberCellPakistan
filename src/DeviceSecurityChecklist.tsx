import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Smartphone, Monitor, Wifi, Database, Users, Settings, CheckCircle, AlertTriangle, Info, Download, Eye } from 'lucide-react';

interface SecurityItem {
  id: string;
  label: string;
  description: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  category: string;
  tips: string[];
  resources?: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

interface SecurityCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  color: string;
}

const SECURITY_CATEGORIES: SecurityCategory[] = [
  {
    id: 'system',
    name: 'System Security',
    icon: <Monitor className="h-5 w-5" />,
    description: 'Operating system and core security',
    color: 'blue'
  },
  {
    id: 'accounts',
    name: 'Account Security',
    icon: <Users className="h-5 w-5" />,
    description: 'Password and authentication protection',
    color: 'green'
  },
  {
    id: 'network',
    name: 'Network Security',
    icon: <Wifi className="h-5 w-5" />,
    description: 'WiFi and internet connection safety',
    color: 'purple'
  },
  {
    id: 'data',
    name: 'Data Protection',
    icon: <Database className="h-5 w-5" />,
    description: 'Backup and data encryption',
    color: 'orange'
  },
  {
    id: 'privacy',
    name: 'Privacy Settings',
    icon: <Eye className="h-5 w-5" />,
    description: 'Privacy controls and permissions',
    color: 'pink'
  },
  {
    id: 'mobile',
    name: 'Mobile Security',
    icon: <Smartphone className="h-5 w-5" />,
    description: 'Smartphone and app security',
    color: 'cyan'
  }
];

const SECURITY_ITEMS: SecurityItem[] = [
  // System Security
  {
    id: 'os-updates',
    label: 'Operating System Updates',
    description: 'Keep your OS updated with latest security patches',
    priority: 'Critical',
    category: 'system',
    difficulty: 'Easy',
    tips: [
      'Enable automatic updates',
      'Check for updates weekly',
      'Install security patches immediately',
      'Restart device after updates'
    ],
    resources: ['Windows Update', 'macOS Software Update', 'Linux package manager']
  },
  {
    id: 'antivirus',
    label: 'Antivirus Software',
    description: 'Install and maintain reputable antivirus protection',
    priority: 'Critical',
    category: 'system',
    difficulty: 'Easy',
    tips: [
      'Use Windows Defender (Windows) or built-in protection',
      'Keep virus definitions updated',
      'Run regular scans',
      'Enable real-time protection'
    ],
    resources: ['Windows Defender', 'macOS Gatekeeper', 'Avast', 'Bitdefender']
  },
  {
    id: 'firewall',
    label: 'Firewall Protection',
    description: 'Enable and configure firewall settings',
    priority: 'High',
    category: 'system',
    difficulty: 'Medium',
    tips: [
      'Enable Windows Firewall',
      'Configure app permissions',
      'Block suspicious connections',
      'Monitor network activity'
    ]
  },
  {
    id: 'uac',
    label: 'User Account Control',
    description: 'Enable UAC for administrative actions',
    priority: 'High',
    category: 'system',
    difficulty: 'Easy',
    tips: [
      'Keep UAC enabled',
      'Review prompts carefully',
      'Don\'t disable for convenience',
      'Use standard user account daily'
    ]
  },

  // Account Security
  {
    id: 'strong-passwords',
    label: 'Strong Passwords',
    description: 'Use unique, complex passwords for all accounts',
    priority: 'Critical',
    category: 'accounts',
    difficulty: 'Medium',
    tips: [
      'Use 12+ characters minimum',
      'Include uppercase, lowercase, numbers, symbols',
      'Never reuse passwords',
      'Use password manager'
    ],
    resources: ['Bitwarden', '1Password', 'LastPass', 'KeePass']
  },
  {
    id: '2fa',
    label: 'Two-Factor Authentication',
    description: 'Enable 2FA on all important accounts',
    priority: 'Critical',
    category: 'accounts',
    difficulty: 'Easy',
    tips: [
      'Enable on email, banking, social media',
      'Use authenticator apps (not SMS)',
      'Keep backup codes safe',
      'Register multiple devices'
    ],
    resources: ['Google Authenticator', 'Authy', 'Microsoft Authenticator']
  },
  {
    id: 'password-manager',
    label: 'Password Manager',
    description: 'Use a secure password manager',
    priority: 'High',
    category: 'accounts',
    difficulty: 'Medium',
    tips: [
      'Choose reputable manager',
      'Use strong master password',
      'Enable 2FA on manager',
      'Regular backups'
    ]
  },
  {
    id: 'account-monitoring',
    label: 'Account Monitoring',
    description: 'Monitor accounts for suspicious activity',
    priority: 'High',
    category: 'accounts',
    difficulty: 'Easy',
    tips: [
      'Check login history regularly',
      'Enable security alerts',
      'Review account permissions',
      'Remove unused accounts'
    ]
  },

  // Network Security
  {
    id: 'secure-wifi',
    label: 'Secure WiFi Connection',
    description: 'Use secure, encrypted WiFi networks',
    priority: 'High',
    category: 'network',
    difficulty: 'Easy',
    tips: [
      'Use WPA3 or WPA2 encryption',
      'Avoid public WiFi for sensitive tasks',
      'Use VPN on public networks',
      'Change default router password'
    ]
  },
  {
    id: 'vpn',
    label: 'Virtual Private Network',
    description: 'Use VPN for secure internet browsing',
    priority: 'Medium',
    category: 'network',
    difficulty: 'Easy',
    tips: [
      'Choose reputable VPN provider',
      'Enable on public WiFi',
      'Use for sensitive browsing',
      'Keep VPN updated'
    ],
    resources: ['NordVPN', 'ExpressVPN', 'ProtonVPN', 'Surfshark']
  },
  {
    id: 'router-security',
    label: 'Router Security',
    description: 'Secure your home router settings',
    priority: 'High',
    category: 'network',
    difficulty: 'Hard',
    tips: [
      'Change default admin password',
      'Update router firmware',
      'Use strong WiFi password',
      'Disable WPS',
      'Enable firewall'
    ]
  },

  // Data Protection
  {
    id: 'backups',
    label: 'Regular Backups',
    description: 'Create regular backups of important data',
    priority: 'Critical',
    category: 'data',
    difficulty: 'Medium',
    tips: [
      'Use 3-2-1 backup rule',
      'Automate backup process',
      'Test backup restoration',
      'Encrypt backup data'
    ],
    resources: ['Windows Backup', 'Time Machine', 'Google Drive', 'OneDrive']
  },
  {
    id: 'encryption',
    label: 'Data Encryption',
    description: 'Encrypt sensitive data and devices',
    priority: 'High',
    category: 'data',
    difficulty: 'Medium',
    tips: [
      'Enable BitLocker (Windows)',
      'Use FileVault (macOS)',
      'Encrypt external drives',
      'Use encrypted messaging'
    ]
  },
  {
    id: 'secure-deletion',
    label: 'Secure File Deletion',
    description: 'Properly delete sensitive files',
    priority: 'Medium',
    category: 'data',
    difficulty: 'Hard',
    tips: [
      'Use secure deletion tools',
      'Overwrite before deletion',
      'Destroy physical media',
      'Use encryption before deletion'
    ]
  },

  // Privacy Settings
  {
    id: 'browser-privacy',
    label: 'Browser Privacy',
    description: 'Configure browser for maximum privacy',
    priority: 'High',
    category: 'privacy',
    difficulty: 'Medium',
    tips: [
      'Use privacy-focused browser',
      'Enable tracking protection',
      'Clear cookies regularly',
      'Use private browsing mode'
    ],
    resources: ['Firefox', 'Brave', 'Tor Browser', 'DuckDuckGo']
  },
  {
    id: 'app-permissions',
    label: 'App Permissions',
    description: 'Review and limit app permissions',
    priority: 'High',
    category: 'privacy',
    difficulty: 'Easy',
    tips: [
      'Review app permissions regularly',
      'Deny unnecessary permissions',
      'Remove unused apps',
      'Check location services'
    ]
  },
  {
    id: 'social-media-privacy',
    label: 'Social Media Privacy',
    description: 'Configure social media privacy settings',
    priority: 'Medium',
    category: 'privacy',
    difficulty: 'Easy',
    tips: [
      'Review privacy settings',
      'Limit profile visibility',
      'Be careful with personal info',
      'Use strong privacy settings'
    ]
  },

  // Mobile Security
  {
    id: 'mobile-updates',
    label: 'Mobile OS Updates',
    description: 'Keep mobile operating system updated',
    priority: 'Critical',
    category: 'mobile',
    difficulty: 'Easy',
    tips: [
      'Enable automatic updates',
      'Update apps regularly',
      'Install security patches',
      'Restart device monthly'
    ]
  },
  {
    id: 'app-security',
    label: 'App Security',
    description: 'Install apps only from trusted sources',
    priority: 'High',
    category: 'mobile',
    difficulty: 'Easy',
    tips: [
      'Use official app stores',
      'Check app permissions',
      'Read reviews before installing',
      'Remove unused apps'
    ]
  },
  {
    id: 'mobile-backup',
    label: 'Mobile Backup',
    description: 'Backup mobile device data',
    priority: 'High',
    category: 'mobile',
    difficulty: 'Easy',
    tips: [
      'Enable cloud backup',
      'Backup to computer',
      'Sync important data',
      'Test backup restoration'
    ]
  }
];

export default function DeviceSecurityChecklist() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [showTips, setShowTips] = useState<string | null>(null);
  const [showResources, setShowResources] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'category' | 'priority' | 'difficulty'>('category');

  const handleCheck = (itemId: string) => {
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const handleSelectAll = (categoryId: string) => {
    const categoryItems = SECURITY_ITEMS.filter(item => item.category === categoryId);
    const allChecked = categoryItems.every(item => checkedItems.has(item.id));
    
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      categoryItems.forEach(item => {
        if (allChecked) {
          newSet.delete(item.id);
        } else {
          newSet.add(item.id);
        }
      });
      return newSet;
    });
  };

  const getCategoryProgress = (categoryId: string) => {
    const categoryItems = SECURITY_ITEMS.filter(item => item.category === categoryId);
    const completed = categoryItems.filter(item => checkedItems.has(item.id)).length;
    return {
      completed,
      total: categoryItems.length,
      percentage: Math.round((completed / categoryItems.length) * 100)
    };
  };

  const getOverallProgress = () => {
    const completed = checkedItems.size;
    const total = SECURITY_ITEMS.length;
    return {
      completed,
      total,
      percentage: Math.round((completed / total) * 100)
    };
  };

  const getPriorityStats = () => {
    const priorities = ['Critical', 'High', 'Medium', 'Low'] as const;
    return priorities.map(priority => {
      const items = SECURITY_ITEMS.filter(item => item.priority === priority);
      const completed = items.filter(item => checkedItems.has(item.id)).length;
      return {
        priority,
        completed,
        total: items.length,
        percentage: Math.round((completed / items.length) * 100)
      };
    });
  };

  const getDifficultyStats = () => {
    const difficulties = ['Easy', 'Medium', 'Hard'] as const;
    return difficulties.map(difficulty => {
      const items = SECURITY_ITEMS.filter(item => item.difficulty === difficulty);
      const completed = items.filter(item => checkedItems.has(item.id)).length;
      return {
        difficulty,
        completed,
        total: items.length,
        percentage: Math.round((completed / items.length) * 100)
      };
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'text-red-400 bg-red-400/10';
      case 'High': return 'text-orange-400 bg-orange-400/10';
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'Low': return 'text-green-400 bg-green-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400 bg-green-400/10';
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'Hard': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getCategoryColor = (color: string) => {
    switch (color) {
      case 'blue': return 'text-blue-400 bg-blue-400/10';
      case 'green': return 'text-green-400 bg-green-400/10';
      case 'purple': return 'text-purple-400 bg-purple-400/10';
      case 'orange': return 'text-orange-400 bg-orange-400/10';
      case 'pink': return 'text-pink-400 bg-pink-400/10';
      case 'cyan': return 'text-cyan-400 bg-cyan-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-gray-800/60 rounded-xl border border-cyan-500/20 p-4 sm:p-4 lg:p-6 shadow-lg"
    >
      {/* Header */}
      <div className="text-center mb-4 sm:mb-6">
        <div className="flex items-center justify-center space-x-2 mb-3">
          <Shield className="h-6 w-6 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-cyan-400" />
          <h3 className="text-lg sm:text-lg lg:text-xl font-bold text-cyan-400">Advanced Device Security Checklist</h3>
        </div>
        <p className="text-gray-300 text-sm sm:text-sm max-w-2xl mx-auto">
          Comprehensive security assessment for your devices. Complete each section to ensure maximum protection.
        </p>
      </div>

      {/* Overall Progress Dashboard */}
      <div className="bg-gray-700/50 rounded-lg p-4 sm:p-4 border border-gray-600 mb-4 sm:mb-6">
        <div className="flex items-center justify-between mb-4 sm:mb-4">
          <h4 className="text-sm sm:text-base font-semibold text-white">Overall Security Score</h4>
          <div className="text-xl sm:text-2xl font-bold text-cyan-400">
            {getOverallProgress().percentage}%
          </div>
        </div>
        
        <div className="w-full bg-gray-600 rounded-full h-3 sm:h-3 mb-4 sm:mb-4">
          <motion.div
            className="h-3 sm:h-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-1000"
            style={{ width: `${getOverallProgress().percentage}%` }}
            layout
          />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
          <div>
            <div className="text-lg sm:text-xl font-bold text-green-400">{getOverallProgress().completed}</div>
            <div className="text-xs text-gray-400">Completed</div>
          </div>
          <div>
            <div className="text-lg sm:text-xl font-bold text-orange-400">{getOverallProgress().total - getOverallProgress().completed}</div>
            <div className="text-xs text-gray-400">Remaining</div>
          </div>
          <div>
            <div className="text-lg sm:text-xl font-bold text-blue-400">{getOverallProgress().total}</div>
            <div className="text-xs text-gray-400">Total Items</div>
          </div>
          <div>
            <div className="text-lg sm:text-xl font-bold text-purple-400">{SECURITY_CATEGORIES.length}</div>
            <div className="text-xs text-gray-400">Categories</div>
          </div>
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="flex justify-center space-x-2 sm:space-x-2 flex-wrap mb-4 sm:mb-6">
        <button
          onClick={() => setViewMode('category')}
          className={`px-4 sm:px-4 py-3 rounded-lg text-sm sm:text-sm font-medium transition-colors min-h-[44px] ${
            viewMode === 'category' 
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
              : 'bg-gray-700/50 text-gray-400 hover:bg-gray-600/50'
          }`}
        >
          By Category
        </button>
        <button
          onClick={() => setViewMode('priority')}
          className={`px-4 sm:px-4 py-3 rounded-lg text-sm sm:text-sm font-medium transition-colors min-h-[44px] ${
            viewMode === 'priority' 
              ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' 
              : 'bg-gray-700/50 text-gray-400 hover:bg-gray-600/50'
          }`}
        >
          By Priority
        </button>
        <button
          onClick={() => setViewMode('difficulty')}
          className={`px-4 sm:px-4 py-3 rounded-lg text-sm sm:text-sm font-medium transition-colors min-h-[44px] ${
            viewMode === 'difficulty' 
              ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
              : 'bg-gray-700/50 text-gray-400 hover:bg-gray-600/50'
          }`}
        >
          By Difficulty
        </button>
      </div>

      {/* Category View */}
      {viewMode === 'category' && (
        <div className="space-y-6">
          {SECURITY_CATEGORIES.map((category) => {
            const progress = getCategoryProgress(category.id);
            const categoryItems = SECURITY_ITEMS.filter(item => item.category === category.id);
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getCategoryColor(category.color)}`}>
                      {category.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-text-primary">{category.name}</h4>
                      <p className="text-sm text-text-secondary">{category.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gradient-primary">{progress.percentage}%</div>
                    <div className="text-xs text-text-secondary">{progress.completed}/{progress.total}</div>
                  </div>
                </div>

                <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
                  <motion.div
                    className="h-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500"
                    style={{ width: `${progress.percentage}%` }}
                    layout
                  />
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-text-secondary">Security Items</span>
                  <button
                    onClick={() => handleSelectAll(category.id)}
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    {progress.completed === progress.total ? 'Uncheck All' : 'Check All'}
                  </button>
                </div>

                <div className="space-y-3">
                  {categoryItems.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start space-x-3 p-3 glass rounded-lg hover:bg-gray-700/30 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={checkedItems.has(item.id)}
                        onChange={() => handleCheck(item.id)}
                        className="mt-1 accent-cyan-500 h-4 w-4 rounded focus:ring-cyan-500 transition-all"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`font-medium ${checkedItems.has(item.id) ? 'text-green-400 line-through' : 'text-text-primary'}`}>
                            {item.label}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(item.priority)}`}>
                            {item.priority}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(item.difficulty)}`}>
                            {item.difficulty}
                          </span>
                        </div>
                        
                        <p className="text-sm text-text-secondary mb-2">{item.description}</p>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setShowTips(showTips === item.id ? null : item.id)}
                            className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center space-x-1"
                          >
                            <Info className="h-3 w-3" />
                            <span>Tips</span>
                          </button>
                          
                          {item.resources && (
                            <button
                              onClick={() => setShowResources(showResources === item.id ? null : item.id)}
                              className="text-xs text-purple-400 hover:text-purple-300 transition-colors flex items-center space-x-1"
                            >
                              <Download className="h-3 w-3" />
                              <span>Resources</span>
                            </button>
                          )}
                        </div>

                        {/* Tips Panel */}
                        <AnimatePresence>
                          {showTips === item.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg"
                            >
                              <h5 className="text-sm font-semibold text-blue-400 mb-2">Implementation Tips:</h5>
                              <ul className="space-y-1">
                                {item.tips.map((tip, index) => (
                                  <li key={index} className="text-xs text-text-secondary flex items-start space-x-2">
                                    <span className="text-blue-400 mt-1">•</span>
                                    <span>{tip}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Resources Panel */}
                        <AnimatePresence>
                          {showResources === item.id && item.resources && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg"
                            >
                              <h5 className="text-sm font-semibold text-purple-400 mb-2">Recommended Resources:</h5>
                              <div className="flex flex-wrap gap-2">
                                {item.resources.map((resource, index) => (
                                  <span key={index} className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">
                                    {resource}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Priority View */}
      {viewMode === 'priority' && (
        <div className="space-y-6">
          {getPriorityStats().map((stat) => {
            const priorityItems = SECURITY_ITEMS.filter(item => item.priority === stat.priority);
            
            return (
              <motion.div
                key={stat.priority}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getPriorityColor(stat.priority)}`}>
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-text-primary">{stat.priority} Priority</h4>
                      <p className="text-sm text-text-secondary">Most important security measures</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gradient-primary">{stat.percentage}%</div>
                    <div className="text-xs text-text-secondary">{stat.completed}/{stat.total}</div>
                  </div>
                </div>

                <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
                  <motion.div
                    className="h-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500"
                    style={{ width: `${stat.percentage}%` }}
                    layout
                  />
                </div>

                <div className="space-y-3">
                  {priorityItems.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start space-x-3 p-3 glass rounded-lg hover:bg-gray-700/30 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={checkedItems.has(item.id)}
                        onChange={() => handleCheck(item.id)}
                        className="mt-1 accent-cyan-500 h-4 w-4 rounded focus:ring-cyan-500 transition-all"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`font-medium ${checkedItems.has(item.id) ? 'text-green-400 line-through' : 'text-text-primary'}`}>
                            {item.label}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(item.difficulty)}`}>
                            {item.difficulty}
                          </span>
                        </div>
                        
                        <p className="text-sm text-text-secondary mb-2">{item.description}</p>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setShowTips(showTips === item.id ? null : item.id)}
                            className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center space-x-1"
                          >
                            <Info className="h-3 w-3" />
                            <span>Tips</span>
                          </button>
                          
                          {item.resources && (
                            <button
                              onClick={() => setShowResources(showResources === item.id ? null : item.id)}
                              className="text-xs text-purple-400 hover:text-purple-300 transition-colors flex items-center space-x-1"
                            >
                              <Download className="h-3 w-3" />
                              <span>Resources</span>
                            </button>
                          )}
                        </div>

                        {/* Tips and Resources Panels (same as category view) */}
                        <AnimatePresence>
                          {showTips === item.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg"
                            >
                              <h5 className="text-sm font-semibold text-blue-400 mb-2">Implementation Tips:</h5>
                              <ul className="space-y-1">
                                {item.tips.map((tip, index) => (
                                  <li key={index} className="text-xs text-text-secondary flex items-start space-x-2">
                                    <span className="text-blue-400 mt-1">•</span>
                                    <span>{tip}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <AnimatePresence>
                          {showResources === item.id && item.resources && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg"
                            >
                              <h5 className="text-sm font-semibold text-purple-400 mb-2">Recommended Resources:</h5>
                              <div className="flex flex-wrap gap-2">
                                {item.resources.map((resource, index) => (
                                  <span key={index} className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">
                                    {resource}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Difficulty View */}
      {viewMode === 'difficulty' && (
        <div className="space-y-6">
          {getDifficultyStats().map((stat) => {
            const difficultyItems = SECURITY_ITEMS.filter(item => item.difficulty === stat.difficulty);
            
            return (
              <motion.div
                key={stat.difficulty}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getDifficultyColor(stat.difficulty)}`}>
                      <Settings className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-text-primary">{stat.difficulty} Difficulty</h4>
                      <p className="text-sm text-text-secondary">Implementation complexity level</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gradient-primary">{stat.percentage}%</div>
                    <div className="text-xs text-text-secondary">{stat.completed}/{stat.total}</div>
                  </div>
                </div>

                <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
                  <motion.div
                    className="h-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500"
                    style={{ width: `${stat.percentage}%` }}
                    layout
                  />
                </div>

                <div className="space-y-3">
                  {difficultyItems.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start space-x-3 p-3 glass rounded-lg hover:bg-gray-700/30 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={checkedItems.has(item.id)}
                        onChange={() => handleCheck(item.id)}
                        className="mt-1 accent-cyan-500 h-4 w-4 rounded focus:ring-cyan-500 transition-all"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`font-medium ${checkedItems.has(item.id) ? 'text-green-400 line-through' : 'text-text-primary'}`}>
                            {item.label}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(item.priority)}`}>
                            {item.priority}
                          </span>
                        </div>
                        
                        <p className="text-sm text-text-secondary mb-2">{item.description}</p>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setShowTips(showTips === item.id ? null : item.id)}
                            className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center space-x-1"
                          >
                            <Info className="h-3 w-3" />
                            <span>Tips</span>
                          </button>
                          
                          {item.resources && (
                            <button
                              onClick={() => setShowResources(showResources === item.id ? null : item.id)}
                              className="text-xs text-purple-400 hover:text-purple-300 transition-colors flex items-center space-x-1"
                            >
                              <Download className="h-3 w-3" />
                              <span>Resources</span>
                            </button>
                          )}
                        </div>

                        {/* Tips and Resources Panels (same as category view) */}
                        <AnimatePresence>
                          {showTips === item.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg"
                            >
                              <h5 className="text-sm font-semibold text-blue-400 mb-2">Implementation Tips:</h5>
                              <ul className="space-y-1">
                                {item.tips.map((tip, index) => (
                                  <li key={index} className="text-xs text-text-secondary flex items-start space-x-2">
                                    <span className="text-blue-400 mt-1">•</span>
                                    <span>{tip}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <AnimatePresence>
                          {showResources === item.id && item.resources && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg"
                            >
                              <h5 className="text-sm font-semibold text-purple-400 mb-2">Recommended Resources:</h5>
                              <div className="flex flex-wrap gap-2">
                                {item.resources.map((resource, index) => (
                                  <span key={index} className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">
                                    {resource}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Completion Message */}
      {getOverallProgress().percentage === 100 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-8 text-center bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h4 className="text-2xl font-bold text-green-400 mb-2">Excellent Work!</h4>
          <p className="text-text-secondary mb-4">
            Your device is now well-protected with comprehensive security measures in place.
          </p>
          <div className="flex items-center justify-center space-x-2 text-sm text-text-secondary">
            <CheckCircle className="h-4 w-4 text-green-400" />
            <span>All {SECURITY_ITEMS.length} security items completed</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
} 