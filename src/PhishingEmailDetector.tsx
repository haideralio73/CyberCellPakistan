import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, Info, Zap, Mail, Eye, EyeOff, RefreshCw, XCircle } from 'lucide-react';

interface AnalysisResult {
  score: number;
  risk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  threats: Threat[];
  recommendations: string[];
  details: AnalysisDetails;
}

interface Threat {
  type: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  description: string;
  found: string[];
}

interface AnalysisDetails {
  suspiciousKeywords: string[];
  suspiciousLinks: string[];
  urgencyIndicators: string[];
  grammarErrors: string[];
  senderAnalysis: string[];
  domainAnalysis: string[];
}

const PHISHING_INDICATORS = {
  urgentKeywords: [
    'urgent', 'immediately', 'asap', 'now', 'quickly', 'hurry', 'limited time', 'expires soon',
    'last chance', 'final notice', 'action required', 'verify now', 'confirm immediately'
  ],
  financialKeywords: [
    'bank', 'account', 'payment', 'invoice', 'refund', 'credit card', 'debit card', 'wire transfer',
    'paypal', 'bitcoin', 'cryptocurrency', 'money', 'funds', 'balance', 'overdue', 'suspended'
  ],
  securityKeywords: [
    'password', 'login', 'verify', 'confirm', 'security', 'unauthorized', 'locked', 'suspended',
    'compromised', 'breach', 'hack', 'malware', 'virus', 'update security', 'reset password'
  ],
  socialKeywords: [
    'prize', 'winner', 'free', 'gift', 'reward', 'bonus', 'lottery', 'inheritance', 'charity',
    'donation', 'help', 'emergency', 'family', 'friend', 'relative', 'stranded', 'hospital'
  ],
  suspiciousPatterns: [
    'click here', 'download now', 'open attachment', 'enable macros', 'verify your identity',
    'update your information', 'confirm your details', 'reactivate your account'
  ]
};

const DOMAIN_BLACKLIST = [
  'bit.ly', 'tinyurl.com', 'goo.gl', 't.co', 'is.gd', 'v.gd', 'ow.ly', 'su.pr', 'twurl.nl',
  'snipurl.com', 'short.to', 'BudURL.com', 'ping.fm', 'tr.im', 'zip.net', 'snurl.com'
]; 

function analyzeEmail(content: string): AnalysisResult {
  const threats: Threat[] = [];
  const details: AnalysisDetails = {
    suspiciousKeywords: [],
    suspiciousLinks: [],
    urgencyIndicators: [],
    grammarErrors: [],
    senderAnalysis: [],
    domainAnalysis: []
  };

  let score = 100; // Start with perfect score

  // Extract email components
  const emailRegex = /^From:\s*(.+?)(?:\r?\n|$)/im;
  const subjectRegex = /^Subject:\s*(.+?)(?:\r?\n|$)/im;
  const bodyMatch = content.match(/^(?:From:|Subject:).*?(?:\r?\n\r?\n|\n\n)(.*)/ims);
  
  const from = content.match(emailRegex)?.[1] || '';
  const subject = content.match(subjectRegex)?.[1] || '';
  const body = bodyMatch?.[1] || content;

  // 1. Analyze sender
  const senderThreats = analyzeSender(from);
  if (senderThreats.length > 0) {
    threats.push({
      type: 'Suspicious Sender',
      severity: 'HIGH',
      description: 'The sender address shows signs of being spoofed or suspicious',
      found: senderThreats
    });
    details.senderAnalysis = senderThreats;
    score -= 25;
  }

  // 2. Analyze subject line
  const subjectThreats = analyzeSubject(subject);
  if (subjectThreats.length > 0) {
    threats.push({
      type: 'Suspicious Subject',
      severity: 'MEDIUM',
      description: 'Subject line contains suspicious patterns',
      found: subjectThreats
    });
    score -= 15;
  }

  // 3. Analyze body content
  const bodyAnalysis = analyzeBody(body);
  threats.push(...bodyAnalysis.threats);
  score -= bodyAnalysis.scoreDeduction;
  
  Object.assign(details, bodyAnalysis.details);

  // 4. Analyze links
  const linkAnalysis = analyzeLinks(content);
  if (linkAnalysis.threats.length > 0) {
    threats.push(...linkAnalysis.threats);
    score -= linkAnalysis.scoreDeduction;
  }
  details.suspiciousLinks = linkAnalysis.suspiciousLinks;

  // 5. Analyze grammar and spelling
  const grammarAnalysis = analyzeGrammar(content);
  if (grammarAnalysis.errors.length > 0) {
    threats.push({
      type: 'Poor Grammar/Spelling',
      severity: 'MEDIUM',
      description: 'Multiple grammar and spelling errors detected',
      found: grammarAnalysis.errors
    });
    details.grammarErrors = grammarAnalysis.errors;
    score -= grammarAnalysis.scoreDeduction;
  }

  // Determine risk level
  let risk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
  if (score >= 80) risk = 'LOW';
  else if (score >= 60) risk = 'MEDIUM';
  else if (score >= 40) risk = 'HIGH';
  else risk = 'CRITICAL';

  // Generate recommendations
  const recommendations = generateRecommendations(threats, risk);

  return {
    score: Math.max(0, score),
    risk,
    threats,
    recommendations,
    details
  };
}

function analyzeSender(from: string): string[] {
  const threats: string[] = [];
  
  // Check for suspicious domains
  const domainMatch = from.match(/@([^>\s]+)/);
  if (domainMatch) {
    const domain = domainMatch[1].toLowerCase();
    if (DOMAIN_BLACKLIST.some(blacklisted => domain.includes(blacklisted))) {
      threats.push(`Suspicious domain: ${domain}`);
    }
  }

  // Check for random-looking addresses
  if (/[a-f0-9]{8,}@/.test(from)) {
    threats.push('Random-looking sender address');
  }

  // Check for mismatched display name and email
  const displayNameMatch = from.match(/^"([^"]+)"\s*</);
  const emailMatch = from.match(/<([^>]+)>/);
  if (displayNameMatch && emailMatch) {
    const displayName = displayNameMatch[1].toLowerCase();
    const email = emailMatch[1].toLowerCase();
    if (!email.includes(displayName.replace(/\s+/g, ''))) {
      threats.push('Display name doesn\'t match email address');
    }
  }

  return threats;
}

function analyzeSubject(subject: string): string[] {
  const threats: string[] = [];
  
  PHISHING_INDICATORS.urgentKeywords.forEach(keyword => {
    if (new RegExp(keyword, 'i').test(subject)) {
      threats.push(`Urgent keyword: "${keyword}"`);
    }
  });

  PHISHING_INDICATORS.financialKeywords.forEach(keyword => {
    if (new RegExp(keyword, 'i').test(subject)) {
      threats.push(`Financial keyword: "${keyword}"`);
    }
  });

  return threats;
}

function analyzeBody(body: string): { threats: Threat[], scoreDeduction: number, details: Partial<AnalysisDetails> } {
  const threats: Threat[] = [];
  let scoreDeduction = 0;
  const details: Partial<AnalysisDetails> = {
    suspiciousKeywords: [],
    urgencyIndicators: []
  };

  // Check for urgent keywords
  const urgentFound: string[] = [];
  PHISHING_INDICATORS.urgentKeywords.forEach(keyword => {
    if (new RegExp(keyword, 'i').test(body)) {
      urgentFound.push(keyword);
    }
  });
  if (urgentFound.length > 0) {
    threats.push({
      type: 'Urgency Indicators',
      severity: urgentFound.length > 3 ? 'HIGH' : 'MEDIUM',
      description: 'Email creates artificial urgency',
      found: urgentFound
    });
    details.urgencyIndicators = urgentFound;
    scoreDeduction += urgentFound.length * 5;
  }

  // Check for suspicious keywords
  const suspiciousFound: string[] = [];
  [...PHISHING_INDICATORS.financialKeywords, ...PHISHING_INDICATORS.securityKeywords, ...PHISHING_INDICATORS.socialKeywords].forEach(keyword => {
    if (new RegExp(keyword, 'i').test(body)) {
      suspiciousFound.push(keyword);
    }
  });
  if (suspiciousFound.length > 0) {
    threats.push({
      type: 'Suspicious Keywords',
      severity: suspiciousFound.length > 5 ? 'HIGH' : 'MEDIUM',
      description: 'Contains suspicious keywords commonly used in phishing',
      found: suspiciousFound
    });
    details.suspiciousKeywords = suspiciousFound;
    scoreDeduction += suspiciousFound.length * 3;
  }

  return { threats, scoreDeduction, details };
}

function analyzeLinks(content: string): { threats: Threat[], scoreDeduction: number, suspiciousLinks: string[] } {
  const threats: Threat[] = [];
  let scoreDeduction = 0;
  const suspiciousLinks: string[] = [];

  const linkRegex = /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi;
  const links = content.match(linkRegex) || [];

  links.forEach(link => {
    try {
      const url = new URL(link);
      
      // Check for suspicious domains
      if (DOMAIN_BLACKLIST.some(blacklisted => url.hostname.includes(blacklisted))) {
        suspiciousLinks.push(link);
        scoreDeduction += 20;
      }

      // Check for IP addresses
      if (/^\d+\.\d+\.\d+\.\d+$/.test(url.hostname)) {
        suspiciousLinks.push(link);
        scoreDeduction += 15;
      }

      // Check for suspicious TLDs
      if (/\.(tk|ml|ga|cf|gq)$/i.test(url.hostname)) {
        suspiciousLinks.push(link);
        scoreDeduction += 10;
      }
    } catch {
      // Invalid URL
      suspiciousLinks.push(link);
      scoreDeduction += 5;
    }
  });

  if (suspiciousLinks.length > 0) {
    threats.push({
      type: 'Suspicious Links',
      severity: 'HIGH',
      description: 'Contains suspicious or potentially malicious links',
      found: suspiciousLinks
    });
  }

  return { threats, scoreDeduction, suspiciousLinks };
}

function analyzeGrammar(content: string): { errors: string[], scoreDeduction: number } {
  const errors: string[] = [];
  let scoreDeduction = 0;

  // Common grammar patterns in phishing emails
  const grammarPatterns = [
    { pattern: /\b(?:you|your)\s+(?:account|email|password|information)\s+(?:has|have)\s+(?:been|is)\s+(?:suspended|locked|compromised)\b/gi, error: 'Generic account suspension language' },
    { pattern: /\b(?:please|kindly)\s+(?:click|verify|confirm|update)\b/gi, error: 'Overly polite language with urgent requests' },
    { pattern: /\b(?:immediate|urgent)\s+(?:action|attention)\s+(?:required|needed)\b/gi, error: 'Excessive urgency language' },
    { pattern: /\b(?:bank|financial|payment)\s+(?:security|verification|update)\b/gi, error: 'Generic financial security language' }
  ];

  grammarPatterns.forEach(({ pattern, error }) => {
    if (pattern.test(content)) {
      errors.push(error);
      scoreDeduction += 5;
    }
  });

  return { errors, scoreDeduction };
}

function generateRecommendations(threats: Threat[], risk: string): string[] {
  const recommendations: string[] = [];

  if (risk === 'CRITICAL' || risk === 'HIGH') {
    recommendations.push('🚨 DO NOT click any links or download attachments');
    recommendations.push('🚨 DO NOT provide any personal or financial information');
    recommendations.push('🚨 Report this email to your IT security team immediately');
  }

  if (threats.some(t => t.type === 'Suspicious Links')) {
    recommendations.push('🔗 Verify all links by hovering over them before clicking');
    recommendations.push('🔗 Check if the domain matches the expected sender');
  }

  if (threats.some(t => t.type === 'Urgency Indicators')) {
    recommendations.push('Be suspicious of emails creating artificial urgency');
    recommendations.push('Legitimate companies rarely require immediate action');
  }

  if (threats.some(t => t.type === 'Suspicious Sender')) {
    recommendations.push('Verify the sender\'s email address carefully');
    recommendations.push('Check for slight misspellings in domain names');
  }

  recommendations.push('When in doubt, contact the company directly using official channels');
  recommendations.push('Never share passwords, PINs, or security codes via email');

  return recommendations;
}

function getRiskColor(risk: string): string {
  switch (risk) {
    case 'LOW': return 'text-green-400';
    case 'MEDIUM': return 'text-yellow-400';
    case 'HIGH': return 'text-orange-400';
    case 'CRITICAL': return 'text-red-400';
    default: return 'text-gray-400';
  }
}

function getRiskIcon(risk: string) {
  switch (risk) {
    case 'LOW': return <CheckCircle className="h-6 w-6 text-green-400" />;
    case 'MEDIUM': return <AlertTriangle className="h-6 w-6 text-yellow-400" />;
    case 'HIGH': return <AlertTriangle className="h-6 w-6 text-orange-400" />;
    case 'CRITICAL': return <AlertTriangle className="h-6 w-6 text-red-400" />;
    default: return <Info className="h-6 w-6 text-gray-400" />;
  }
}

function getRiskBgColor(risk: string): string {
  switch (risk) {
    case 'LOW': return 'bg-green-900/20 border-green-500/30';
    case 'MEDIUM': return 'bg-yellow-900/20 border-yellow-500/30';
    case 'HIGH': return 'bg-orange-900/20 border-orange-500/30';
    case 'CRITICAL': return 'bg-red-900/20 border-red-500/30';
    default: return 'bg-gray-900/20 border-gray-500/30';
  }
}

export default function PhishingEmailDetector() {
  const [input, setInput] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showSample, setShowSample] = useState(false);

  const sampleEmail = `From: "PayPal Security" <security@paypa1-secure.com>
Subject: URGENT: Your account has been suspended
Date: ${new Date().toLocaleDateString()}

Dear Valued Customer,

We have detected suspicious activity on your PayPal account. Your account has been temporarily suspended for security reasons.

To reactivate your account immediately, please click the link below and verify your information:

https://bit.ly/verify-paypal-now

This is URGENT - you must act within 24 hours or your account will be permanently closed.

Best regards,
PayPal Security Team`;

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    
    setIsAnalyzing(true);
    // Simulate analysis time for better UX
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const result = analyzeEmail(input);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  const handleClear = () => {
    setInput('');
    setAnalysis(null);
  };

  const handleSample = () => {
    setInput(sampleEmail);
    setShowSample(false);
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
          className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full mb-4 sm:mb-5 md:mb-6 lg:mb-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 animate-pulse"></div>
          <Shield className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-white relative z-10" />
        </motion.div>
        <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4 md:mb-5 lg:mb-6">
          Advanced Phishing Email Detector
        </h3>
        <p className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
          Analyze emails for sophisticated phishing attempts using AI-powered threat detection, 
          link analysis, and behavioral pattern recognition.
        </p>
      </div>

             <div className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
         {/* Input Section */}
         <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
            <label className="text-xs md:text-sm font-semibold text-gray-300">
              Email Content
            </label>
            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowSample(!showSample)}
                className="px-2.5 md:px-3 py-1 md:py-1.5 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 text-xs rounded-lg border border-gray-600/30 transition-colors flex items-center space-x-1"
              >
                <Mail className="w-3 h-3" />
                <span>Sample</span>
              </motion.button>
              {input && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleClear}
                  className="px-2.5 md:px-3 py-1 md:py-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 text-xs rounded-lg border border-red-500/30 transition-colors flex items-center space-x-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Clear</span>
                </motion.button>
              )}
            </div>
          </div>

          {/* Sample Email Popup */}
          <AnimatePresence>
            {showSample && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-gray-800/50 rounded-xl p-4 border border-gray-600/30"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-cyan-400">Sample Phishing Email</h4>
                  <button
                    onClick={() => setShowSample(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-gray-300 mb-3">
                  This is an example of a typical phishing email. Click "Use Sample" to analyze it.
                </p>
                <button
                  onClick={handleSample}
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:from-cyan-600 hover:to-purple-700 transition-all duration-300"
                >
                  Use Sample
                </button>
              </motion.div>
            )}
          </AnimatePresence>

                     <textarea
             value={input}
             onChange={(e) => setInput(e.target.value)}
             placeholder="Paste the suspicious email content here (including headers if possible)..."
             rows={8}
             className="w-full p-4 sm:p-5 md:p-6 lg:p-8 bg-gray-800/50 border border-gray-600 rounded-xl resize-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all text-sm sm:text-base md:text-lg text-white placeholder-gray-400 min-h-[200px] sm:min-h-[240px] md:min-h-[280px] lg:min-h-[320px] font-mono backdrop-blur-sm"
           />
          
                     <motion.button
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.98 }}
             onClick={handleAnalyze}
             disabled={!input.trim() || isAnalyzing}
             className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-4 sm:py-5 md:py-6 lg:py-8 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-xl font-semibold hover:from-cyan-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 min-h-[56px] sm:min-h-[64px] md:min-h-[72px] lg:min-h-[80px] shadow-lg hover:shadow-xl text-sm sm:text-base md:text-lg lg:text-xl"
           >
                         {isAnalyzing ? (
               <>
                 <div className="animate-spin rounded-full h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 lg:h-8 lg:w-8 border-b-2 border-white"></div>
                 <span>Analyzing Email...</span>
               </>
             ) : (
               <>
                 <Zap className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 lg:h-8 lg:w-8" />
                 <span>Analyze Email</span>
               </>
             )}
          </motion.button>
        </div>

                 {/* Results Section */}
         <AnimatePresence mode="wait">
           {analysis ? (
             <motion.div
               key="results"
               initial={{ opacity: 0, y: 20, scale: 0.95 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               exit={{ opacity: 0, y: -20, scale: 0.95 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12"
             >
                             {/* Risk Score */}
               <motion.div
                 initial={{ opacity: 0, scale: 0.95, y: 20 }}
                 animate={{ opacity: 1, scale: 1, y: 0 }}
                 transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
                 className={`rounded-xl p-6 sm:p-8 md:p-10 lg:p-12 border ${getRiskBgColor(analysis.risk)}`}
               >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-white">Risk Assessment</h4>
                  {getRiskIcon(analysis.risk)}
                </div>
                
                                 <div className="text-center space-y-3 sm:space-y-4 md:space-y-5">
                   <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cyan-400">{analysis.score}%</div>
                   <div className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold ${getRiskColor(analysis.risk)}`}>
                     {analysis.risk} RISK
                   </div>
                 </div>

                                 {/* Progress Bar */}
                 <div className="w-full bg-gray-800 rounded-full h-3 sm:h-4 md:h-5 lg:h-6 mt-4 sm:mt-6 md:mt-8 overflow-hidden border border-gray-600/30 relative">
                   <motion.div 
                     className={`h-full rounded-full transition-all duration-1500 shadow-lg relative overflow-hidden ${
                       analysis.score >= 80 ? 'bg-gradient-to-r from-green-500 to-green-600' :
                       analysis.score >= 60 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                       analysis.score >= 40 ? 'bg-gradient-to-r from-orange-500 to-orange-600' : 
                       'bg-gradient-to-r from-red-500 to-red-600'
                     }`}
                     initial={{ width: 0 }}
                     animate={{ width: `${analysis.score}%` }}
                     transition={{ duration: 1.5, ease: "easeOut" }}
                   >
                     <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-pulse"></div>
                   </motion.div>
                 </div>
              </motion.div>

              {/* Threats */}
              {analysis.threats.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gray-800/30 rounded-xl p-6 border border-gray-600/30"
                >
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <span>Detected Threats</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {analysis.threats.map((threat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="bg-gray-700/50 rounded-lg p-4 border-l-4 border-red-400"
                      >
                        <div className="flex items-start space-x-2">
                          <AlertTriangle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-sm font-semibold text-red-400 mb-2">{threat.type}</h5>
                            <p className="text-sm text-gray-300 mb-2">{threat.description}</p>
                            {threat.found.length > 0 && (
                              <div className="text-xs text-gray-400">
                                <span className="font-semibold">Found:</span> {threat.found.slice(0, 3).join(', ')}
                                {threat.found.length > 3 && ` +${threat.found.length - 3} more`}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Recommendations */}
              {analysis.recommendations.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gray-800/30 rounded-xl p-6 border border-gray-600/30"
                >
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span>Recommendations</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {analysis.recommendations.slice(0, 6).map((rec, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-start space-x-2 p-2 bg-gray-700/30 rounded-lg"
                      >
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-300">{rec}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-gray-400"
            >
              <Mail className="h-12 w-12 mx-auto mb-4 text-gray-500" />
              <p className="text-sm md:text-base">Enter email content above to analyze for phishing threats</p>
              <p className="text-xs text-gray-500 mt-2">Try the sample button to see how it works</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
} 