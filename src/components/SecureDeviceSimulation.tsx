import React, { useState } from "react";

interface SecurityIssue {
  id: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  category: string;
  solution: string;
  fixed: boolean;
}

const initialIssues: SecurityIssue[] = [
  {
    id: "malware",
    title: "Suspicious App Detected",
    description: "App 'System Optimizer Pro' is requesting excessive permissions and showing unusual behavior",
    severity: "high",
    category: "Malware",
    solution: "Uninstall the suspicious app immediately and run a malware scan",
    fixed: false
  },
  {
    id: "permissions",
    title: "Excessive App Permissions",
    description: "15 apps have access to your camera, microphone, and location without clear need",
    severity: "medium",
    category: "Privacy",
    solution: "Review and revoke unnecessary permissions for apps",
    fixed: false
  },
  {
    id: "network",
    title: "Unsecured Wi-Fi Connection",
    description: "Connected to 'Free_Public_WiFi' - no encryption detected",
    severity: "high",
    category: "Network",
    solution: "Disconnect immediately and use a VPN or mobile data",
    fixed: false
  },
  {
    id: "updates",
    title: "System Updates Available",
    description: "Android 12.1 security patch available - 3 months overdue",
    severity: "medium",
    category: "System",
    solution: "Install the latest security updates immediately",
    fixed: false
  },
  {
    id: "encryption",
    title: "Device Not Encrypted",
    description: "Device storage is not encrypted - data is vulnerable if lost",
    severity: "high",
    category: "Data Protection",
    solution: "Enable device encryption in security settings",
    fixed: false
  },
  {
    id: "backup",
    title: "No Backup Configured",
    description: "No automatic backup is set up - risk of data loss",
    severity: "medium",
    category: "Data Protection",
    solution: "Configure automatic backup to secure cloud storage",
    fixed: false
  },
  {
    id: "screenlock",
    title: "Weak Screen Lock",
    description: "Using pattern lock - easily bypassed with smudge analysis",
    severity: "medium",
    category: "Access Control",
    solution: "Switch to PIN or biometric authentication",
    fixed: false
  },
  {
    id: "unknown_sources",
    title: "Unknown Sources Enabled",
    description: "Installation from unknown sources is enabled - security risk",
    severity: "high",
    category: "System",
    solution: "Disable installation from unknown sources",
    fixed: false
  }
];

const SecureDeviceSimulation: React.FC = () => {
  const [issues, setIssues] = useState<SecurityIssue[]>(initialIssues);
  const [selectedIssue, setSelectedIssue] = useState<SecurityIssue | null>(null);
  const [showSolution, setShowSolution] = useState(false);

  const handleFixIssue = (issueId: string) => {
    setIssues(issues.map(issue => 
      issue.id === issueId ? { ...issue, fixed: true } : issue
    ));
    
    const fixedIssue = issues.find(issue => issue.id === issueId);
    if (fixedIssue) {
      setSelectedIssue(fixedIssue);
      setShowSolution(true);
      setTimeout(() => setShowSolution(false), 3000);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const fixedCount = issues.filter(issue => issue.fixed).length;
  const totalIssues = issues.length;

  return (
    <div className="max-w-4xl mx-auto bg-dark-card rounded-lg shadow p-8 mt-8 text-white">
      <h2 className="text-2xl font-bold mb-4 text-center">Advanced Device Security Audit</h2>
      <p className="mb-6 text-center text-gray-300">
        Your device security scan has revealed several vulnerabilities. Review and fix each issue to secure your device.
      </p>

      <div className="mb-6 p-4 bg-dark-bg rounded">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Security Issues Found</h3>
          <div className="text-sm">
            Fixed: <span className="text-green-400">{fixedCount}</span> / <span className="text-red-400">{totalIssues}</span>
          </div>
        </div>

        <div className="space-y-3">
          {issues.map((issue) => (
            <div 
              key={issue.id}
              className={`p-4 rounded border transition-all ${
                issue.fixed 
                  ? 'bg-green-900 border-green-600' 
                  : 'bg-gray-800 border-gray-600 hover:border-gray-500'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{getSeverityIcon(issue.severity)}</span>
                    <h4 className={`font-semibold ${getSeverityColor(issue.severity)}`}>
                      {issue.title}
                    </h4>
                    <span className={`px-2 py-1 rounded text-xs ${getSeverityColor(issue.severity)}`}>
                      {issue.severity.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-400">({issue.category})</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-3">{issue.description}</p>
                  
                  {issue.fixed && (
                    <div className="text-green-400 text-sm font-medium">
                      Fixed: {issue.solution}
                    </div>
                  )}
                </div>
                
                {!issue.fixed && (
                  <button
                    onClick={() => handleFixIssue(issue.id)}
                    className="ml-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm"
                  >
                    Fix Issue
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showSolution && selectedIssue && (
        <div className="mb-4 p-4 bg-blue-900 text-blue-200 rounded text-center animate-pulse">
          <strong>Solution Applied:</strong> {selectedIssue.solution}
        </div>
      )}

      {fixedCount > 0 && (
        <div className="mb-4 flex gap-2 justify-center">
          <button
            onClick={() => setSelectedIssue(null)}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
          >
            Show Security Recommendations
          </button>
          <button
            onClick={() => {
              setIssues(initialIssues);
              setSelectedIssue(null);
              setShowSolution(false);
            }}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Reset Simulation
          </button>
        </div>
      )}

      {fixedCount === totalIssues && (
        <div className="mt-6 p-6 bg-green-900 text-green-200 rounded text-center">
          <h3 className="text-xl font-bold mb-2">Device Secured!</h3>
          <p className="mb-4">All security vulnerabilities have been addressed. Your device is now protected.</p>
          <div className="text-sm">
            <p><strong>Next Steps:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Enable automatic security updates</li>
              <li>Set up regular security scans</li>
              <li>Monitor for new threats</li>
              <li>Keep apps updated regularly</li>
            </ul>
          </div>
        </div>
      )}

      {fixedCount > 0 && fixedCount < totalIssues && (
        <div className="mt-4 p-4 bg-yellow-900 text-yellow-200 rounded">
          <h3 className="font-bold mb-2">Progress Update</h3>
          <p>You've fixed {fixedCount} out of {totalIssues} issues. Continue addressing the remaining vulnerabilities to fully secure your device.</p>
        </div>
      )}
    </div>
  );
};

export default SecureDeviceSimulation; 