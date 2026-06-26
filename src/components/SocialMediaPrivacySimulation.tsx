import React, { useState } from "react";

interface PrivacyIssue {
  id: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  category: string;
  solution: string;
  fixed: boolean;
}

const initialPrivacyIssues: PrivacyIssue[] = [
  {
    id: "public_profile",
    title: "Profile Set to Public",
    description: "Your profile is visible to everyone on the internet - anyone can see your posts and information",
    severity: "high",
    category: "Privacy Settings",
    solution: "Change profile visibility to 'Friends Only' or 'Private'",
    fixed: false
  },
  {
    id: "personal_info",
    title: "Personal Information Exposed",
    description: "Your phone number, email, and home address are visible to all followers",
    severity: "high",
    category: "Personal Data",
    solution: "Remove or hide personal contact information from profile",
    fixed: false
  },
  {
    id: "location_sharing",
    title: "Location Sharing Enabled",
    description: "Posts are automatically tagged with your exact location - reveals your daily routine",
    severity: "medium",
    category: "Location Privacy",
    solution: "Disable location sharing and remove existing location tags",
    fixed: false
  },
  {
    id: "data_sharing",
    title: "Third-Party Data Sharing",
    description: "Your data is being shared with advertisers and third-party apps for targeted ads",
    severity: "medium",
    category: "Data Protection",
    solution: "Review and disable third-party data sharing in privacy settings",
    fixed: false
  },
  {
    id: "weak_password",
    title: "Weak Account Password",
    description: "Using a simple password that's easily guessable - account vulnerable to hacking",
    severity: "high",
    category: "Account Security",
    solution: "Create a strong, unique password and enable two-factor authentication",
    fixed: false
  },
  {
    id: "sensitive_posts",
    title: "Sensitive Posts Public",
    description: "Posts about work, travel plans, and personal details are visible to everyone",
    severity: "medium",
    category: "Content Privacy",
    solution: "Delete or make sensitive posts private, avoid sharing personal details",
    fixed: false
  },
  {
    id: "friend_requests",
    title: "Accepting Unknown Friends",
    description: "Accepting friend requests from strangers - they can see your private posts",
    severity: "medium",
    category: "Social Connections",
    solution: "Only accept requests from people you know personally",
    fixed: false
  },
  {
    id: "app_permissions",
    title: "Excessive App Permissions",
    description: "Social media app has access to contacts, camera, microphone, and location",
    severity: "medium",
    category: "App Security",
    solution: "Review and revoke unnecessary app permissions",
    fixed: false
  }
];

const SocialMediaPrivacySimulation: React.FC = () => {
  const [issues, setIssues] = useState<PrivacyIssue[]>(initialPrivacyIssues);
  const [showTips, setShowTips] = useState(false);

  const handleFixIssue = (issueId: string) => {
    setIssues(issues.map(issue => 
      issue.id === issueId ? { ...issue, fixed: true } : issue
    ));
    
    const fixedIssue = issues.find(issue => issue.id === issueId);
    if (fixedIssue) {
      setShowTips(true);
      setTimeout(() => setShowTips(false), 3000);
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
      <h2 className="text-2xl font-bold mb-4 text-center">Social Media Privacy Audit</h2>
      <p className="mb-6 text-center text-gray-300">
        Your social media privacy scan has revealed several risks. Review and fix each issue to protect your personal information.
      </p>

      <div className="mb-6 p-4 bg-dark-bg rounded">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Privacy Issues Found</h3>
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

      {fixedCount > 0 && (
        <div className="mb-4 flex gap-2 justify-center">
          <button
            onClick={() => setShowTips(!showTips)}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
          >
            {showTips ? 'Hide' : 'Show'} Privacy Tips
          </button>
          <button
            onClick={() => {
              setIssues(initialPrivacyIssues);
              setShowTips(false);
            }}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Reset Simulation
          </button>
        </div>
      )}

      {showTips && (
        <div className="mb-4 p-4 bg-purple-900 text-purple-200 rounded">
          <h3 className="font-bold mb-2">Privacy Protection Tips:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Think before you post - once online, it's hard to remove completely</li>
            <li>Use strong, unique passwords for each social media account</li>
            <li>Enable two-factor authentication on all accounts</li>
            <li>Regularly review your privacy settings and friend lists</li>
            <li>Be cautious about sharing personal information and location</li>
            <li>Consider what you share about work, travel, or family</li>
          </ul>
        </div>
      )}

      {fixedCount === totalIssues && (
        <div className="mt-6 p-6 bg-green-900 text-green-200 rounded text-center">
          <h3 className="text-xl font-bold mb-2">Privacy Protected!</h3>
          <p className="mb-4">All privacy vulnerabilities have been addressed. Your social media accounts are now secure.</p>
          <div className="text-sm">
            <p><strong>Ongoing Privacy Practices:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Regularly review privacy settings</li>
              <li>Be mindful of what you share online</li>
              <li>Monitor account activity for suspicious behavior</li>
              <li>Keep apps and security features updated</li>
            </ul>
          </div>
        </div>
      )}

      {fixedCount > 0 && fixedCount < totalIssues && (
        <div className="mt-4 p-4 bg-yellow-900 text-yellow-200 rounded">
          <h3 className="font-bold mb-2">Progress Update</h3>
          <p>You've fixed {fixedCount} out of {totalIssues} privacy issues. Continue addressing the remaining risks to fully protect your privacy.</p>
        </div>
      )}
    </div>
  );
};

export default SocialMediaPrivacySimulation; 