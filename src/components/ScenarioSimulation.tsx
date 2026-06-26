import React, { useState } from "react";

const advancedPhishingEmail = {
  subject: "URGENT: Your account has been suspended - Action Required",
  sender: "security@paypal-secure.com",
  body: `Dear Valued Customer,

We have detected unusual activity on your PayPal account. Your account has been temporarily suspended for security reasons.

To restore access to your account immediately, please verify your identity by clicking the link below:

https://paypal-secure-verify.com/account/verify

If you do not complete this verification within 24 hours, your account will be permanently suspended and all funds will be frozen.

For your security, please also update your password and enable two-factor authentication.

Thank you for your prompt attention to this matter.

Best regards,
PayPal Security Team
PayPal, Inc.
2211 North First Street
San Jose, CA 95131

This is an automated message. Please do not reply to this email.`,
  suspicious: [
    { 
      text: "paypal-secure.com", 
      reason: "Suspicious domain - PayPal's official domain is paypal.com, not paypal-secure.com" 
    },
    { 
      text: "URGENT: Your account has been suspended", 
      reason: "Creates urgency and fear - common phishing tactic to pressure victims" 
    },
    { 
      text: "within 24 hours", 
      reason: "Artificial deadline creates pressure to act quickly without thinking" 
    },
    { 
      text: "all funds will be frozen", 
      reason: "Threatens financial loss to increase urgency" 
    },
    { 
      text: "paypal-secure-verify.com", 
      reason: "Fake verification URL designed to steal credentials" 
    },
    { 
      text: "Please do not reply to this email", 
      reason: "Prevents victims from contacting real PayPal support" 
    }
  ]
};

const ScenarioSimulation: React.FC = () => {
  const [found, setFound] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleClick = (text: string) => {
    if (found.includes(text)) {
      setFeedback("You've already identified this element!");
      setTimeout(() => setFeedback(null), 2000);
      return;
    }
    
    const item = advancedPhishingEmail.suspicious.find(s => s.text === text);
    if (item) {
      setFound([...found, text]);
      setFeedback(`Correct! ${item.reason}`);
      setTimeout(() => setFeedback(null), 3000);
    } else {
      setFeedback("This element appears legitimate. Look for other suspicious indicators.");
      setTimeout(() => setFeedback(null), 2000);
    }
  };

  const getAnalysis = () => {
    const percentage = (found.length / advancedPhishingEmail.suspicious.length) * 100;
    if (percentage >= 80) return "Excellent! You've identified most phishing indicators. This email is clearly fraudulent.";
    if (percentage >= 60) return "Good job! You've spotted several red flags. This email is suspicious and should be avoided.";
    if (percentage >= 40) return "You've found some issues, but there are more red flags. This email is likely a phishing attempt.";
    return "You may have missed some key indicators. This email contains multiple phishing red flags and should be deleted.";
  };

  const resetSimulation = () => {
    setFound([]);
    setFeedback(null);
    setShowAnalysis(false);
    setCurrentHint("Click on suspicious elements in the email to identify phishing indicators.");
  };

  return (
    <div className="max-w-4xl mx-auto bg-dark-card rounded-lg shadow p-8 mt-8 text-white">
      <h2 className="text-2xl font-bold mb-4 text-center">Advanced Phishing Detection</h2>
      <p className="mb-6 text-center text-gray-300">This email appears to be from PayPal. Click on suspicious elements to identify phishing indicators.</p>
      
      <div className="mb-6 p-4 bg-gray-800 rounded">
        <div className="mb-4">
          <div className="mb-2">
            <span className="font-semibold text-blue-400">Subject:</span> 
            <button 
              className="ml-2 underline hover:text-blue-300 cursor-pointer" 
              onClick={() => handleClick("URGENT: Your account has been suspended")}
            >
              {advancedPhishingEmail.subject}
            </button>
          </div>
          <div className="mb-2">
            <span className="font-semibold text-blue-400">From:</span> 
            <button 
              className="ml-2 underline hover:text-blue-300 cursor-pointer" 
              onClick={() => handleClick("paypal-secure.com")}
            >
              {advancedPhishingEmail.sender}
            </button>
          </div>
        </div>
        
        <div className="whitespace-pre-line text-sm leading-relaxed">
          {advancedPhishingEmail.body.split(/(paypal-secure-verify\.com|within 24 hours|all funds will be frozen|Please do not reply to this email)/g).map((part, idx) => {
            if (part === 'paypal-secure-verify.com') {
              return (
                <button 
                  key={idx} 
                  className="underline hover:text-blue-300 cursor-pointer text-blue-400" 
                  onClick={() => handleClick(part)}
                >
                  {part}
                </button>
              );
            }
            if (part === 'within 24 hours') {
              return (
                <button 
                  key={idx} 
                  className="underline hover:text-blue-300 cursor-pointer text-blue-400" 
                  onClick={() => handleClick(part)}
                >
                  {part}
                </button>
              );
            }
            if (part === 'all funds will be frozen') {
              return (
                <button 
                  key={idx} 
                  className="underline hover:text-blue-300 cursor-pointer text-blue-400" 
                  onClick={() => handleClick(part)}
                >
                  {part}
                </button>
              );
            }
            if (part === 'Please do not reply to this email') {
              return (
                <button 
                  key={idx} 
                  className="underline hover:text-blue-300 cursor-pointer text-blue-400" 
                  onClick={() => handleClick(part)}
                >
                  {part}
                </button>
              );
            }
            return <span key={idx}>{part}</span>;
          })}
        </div>
      </div>

      <div className="mb-4 text-center">
        <span className="font-semibold">Suspicious elements found: {found.length} / {advancedPhishingEmail.suspicious.length}</span>
      </div>

      {feedback && (
        <div className="mb-4 p-4 bg-blue-900 text-blue-200 rounded text-center animate-pulse">
          {feedback}
        </div>
      )}

      {found.length > 0 && (
        <div className="mb-4 flex gap-2 justify-center">
          <button
            onClick={() => setShowAnalysis(!showAnalysis)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            {showAnalysis ? 'Hide' : 'Show'} Detailed Analysis
          </button>
          <button
            onClick={resetSimulation}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
          >
            Reset Simulation
          </button>
        </div>
      )}

      {showAnalysis && (
        <div className="mb-4 p-4 bg-gray-800 rounded">
          <h3 className="font-bold mb-2">Detailed Analysis:</h3>
          <p className="mb-2">{getAnalysis()}</p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><strong>Domain Analysis:</strong> paypal-secure.com is not PayPal's official domain</li>
            <li><strong>Urgency Tactics:</strong> "URGENT" and "24 hours" create artificial pressure</li>
            <li><strong>Threat Language:</strong> "suspended" and "frozen" threaten account access</li>
            <li><strong>Fake URL:</strong> paypal-secure-verify.com is designed to steal credentials</li>
            <li><strong>Isolation:</strong> "Do not reply" prevents contacting real support</li>
          </ul>
        </div>
      )}

      {found.length === advancedPhishingEmail.suspicious.length && (
        <div className="mt-4 p-4 bg-green-900 text-green-200 rounded text-center font-semibold animate-bounce">
          🎉 Excellent! You've identified all phishing indicators. This email should be deleted and reported.
        </div>
      )}
    </div>
  );
};

export default ScenarioSimulation; 