import React, { useState } from "react";
import { Shield, Heart, MessageCircle, UserCheck, Lock, HelpCircle, PhoneCall } from 'lucide-react';

const EmotionalSupportPage: React.FC = () => {
  const [showCrisisHelp, setShowCrisisHelp] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [checklist, setChecklist] = useState([
    { label: "Talk to someone you trust", checked: false },
    { label: "Take a break from social media", checked: false },
    { label: "Practice deep breathing or meditation", checked: false },
    { label: "Eat, hydrate, and rest", checked: false },
    { label: "Contact a professional if needed", checked: false },
  ]);

  const emergencyContacts = [
    {
      name: "National Emergency Helpline",
      number: "1122",
      description: "24/7 emergency response"
    },
    {
      name: "Cybercrime Helpline",
      number: "1991",
      description: "Federal Investigation Agency"
    },
    {
      name: "Mental Health Crisis Line",
      number: "1166",
      description: "24/7 psychological support"
    }
  ];

  const immediateSteps = [
    {
      step: "1",
      title: "Stay Calm",
      description: "Take deep breaths. You're not alone, and help is available."
    },
    {
      step: "2", 
      title: "Document Everything",
      description: "Save screenshots, messages, and any evidence of the incident."
    },
    {
      step: "3",
      title: "Don't Respond to Threats",
      description: "Avoid engaging with blackmailers or cybercriminals."
    },
    {
      step: "4",
      title: "Contact Authorities",
      description: "Report the incident to cybercrime authorities immediately."
    },
    {
      step: "5",
      title: "Seek Support",
      description: "Reach out to trusted friends, family, or professionals."
    }
  ];

  const professionalResources = [
    {
      category: "Therapists & Counselors",
      resources: [
        { name: "Pakistan Mental Health Helpline", link: "tel:1166", desc: "Free, confidential counseling and support (Dial 1166)." },
        { name: "Rozan Counseling Helpline", link: "tel:080022444", desc: "Trauma and emotional support. Call: 0800-22444" },
        { name: "Umang Pakistan", link: "https://www.umang.com.pk/", desc: "Mental health support and resources." },
      ]
    },
    {
      category: "Legal Aid & Cybercrime",
      resources: [
        { name: "FIA Cybercrime Wing", link: "https://www.nr3c.gov.pk/", desc: "Report cybercrime and get legal help." },
        { name: "DRF Cyber Harassment Helpline", link: "https://digitalrightsfoundation.pk/", desc: "Legal and digital safety support." },
        { name: "Aurat Foundation Legal Aid", link: "https://www.af.org.pk/", desc: "Legal support for women and families." },
      ]
    },
    {
      category: "Cybersecurity Experts",
      resources: [
        { name: "CyberCell Pakistan (WhatsApp)", link: "https://wa.me/923219848276", desc: "WhatsApp support: +92 321 9848276" },
        { name: "FIA Cybercrime Reporting", link: "https://www.nr3c.gov.pk/", desc: "Official cybercrime reporting portal." },
      ]
    }
  ];

  const educationalContent = [
    {
      title: "Understanding Trauma Response",
      content: "It's normal to feel shock, fear, anger, or shame after cybercrime. Trauma can affect your mind and body. Give yourself time and seek support."
    },
    {
      title: "Coping Mechanisms",
      content: "Practice self-care: talk to someone, rest, eat well, and avoid isolation. Mindfulness, journaling, and gentle exercise can help."
    },
    {
      title: "Building Resilience",
      content: "Recovery is possible. Focus on small steps, celebrate progress, and remember that setbacks are normal."
    },
    {
      title: "Digital Wellness Tips",
      content: "Limit screen time, curate your online environment, and take breaks from distressing content."
    },
    {
      title: "Tips for Friends & Family",
      content: "If someone you know is struggling, listen without judgment, offer reassurance, and encourage them to seek professional help. Respect their privacy and let them set the pace for sharing."
    },
    {
      title: "Signs of Emotional Distress",
      content: "Watch for changes in mood, withdrawal, sleep issues, loss of interest, or talk of hopelessness. If you notice these signs, reach out and offer support or help them connect with a professional."
    },
    {
      title: "More Support Resources",
      content: "Visit organizations like Befrienders Worldwide, Mind (UK), or the International Association for Suicide Prevention for global support."
    }
  ];

  const faqSupport = [
    {
      q: "Is it normal to feel ashamed or scared after online abuse?",
      a: "Yes, these feelings are very common. Remember, what happened is not your fault. Shame and fear are natural trauma responses, but you deserve support and understanding."
    },
    {
      q: "Can I get help without revealing my identity?",
      a: "Yes. Many helplines and organizations allow you to remain anonymous. You can also use a trusted friend or advocate to reach out on your behalf."
    },
    {
      q: "What if I don't want to talk about what happened yet?",
      a: "That's okay. Healing takes time. You can use self-care tools, read survivor stories, and reach out when you feel ready."
    },
    {
      q: "How do I know if I need professional help?",
      a: "If you feel overwhelmed, unable to cope, or your daily life is affected, reaching out to a counselor or therapist can be very helpful."
    },
    {
      q: "Will my information be kept confidential?",
      a: "Absolutely. CyberCell and all listed support organizations keep your information private and will never share it without your consent."
    },
    {
      q: "How can I help a friend who is struggling?",
      a: "Listen without judgment, offer reassurance, and encourage them to seek professional help. Respect their privacy and let them set the pace for sharing."
    }
  ];

  const handleChecklistToggle = (idx: number) => {
    setChecklist(list => list.map((item, i) => i === idx ? { ...item, checked: !item.checked } : item));
  };

  return (
    <section className="py-8 md:py-12 px-4 text-center bg-dark-bg min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="mb-8 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-white px-2">
            Emotional Support & Recovery
          </h1>
          <p className="text-sm sm:text-base md:text-lg mb-6 text-gray-300 max-w-2xl mx-auto px-2 break-words">
            If you're experiencing emotional distress from cybercrime, blackmail, or online harassment, 
            you're not alone. We're here to help you through this difficult time.
          </p>
          <div className="bg-red-900 border border-red-600 rounded-lg p-4 md:p-6 mb-6 md:mb-8 mx-2">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 text-red-200">
              🚨 In Crisis? Need Immediate Help?
            </h2>
            <p className="text-red-100 mb-4 text-xs sm:text-sm md:text-base break-words">
              If you're feeling overwhelmed, suicidal, or need immediate support, 
              please reach out to these emergency services:
            </p>
            <button
              onClick={() => setShowCrisisHelp(!showCrisisHelp)}
              className="bg-red-600 text-white px-4 md:px-6 py-3 rounded-lg hover:bg-red-700 transition font-semibold min-h-[44px] w-full sm:w-auto text-sm md:text-base"
            >
              {showCrisisHelp ? 'Hide' : 'Show'} Emergency Contacts
            </button>
          </div>

          {showCrisisHelp && (
            <div className="bg-gray-800 rounded-lg p-4 md:p-6 mb-6 md:mb-8 animate-fade-in">
              <h3 className="text-lg md:text-xl font-bold mb-4 text-white">Emergency Contacts</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="bg-dark-card rounded p-4">
                    <h4 className="font-semibold text-white mb-2 text-sm md:text-base">{contact.name}</h4>
                    <p className="text-xl md:text-2xl font-bold text-green-400 mb-1">{contact.number}</p>
                    <p className="text-xs md:text-sm text-gray-400">{contact.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Immediate Action Steps */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white text-center px-2">Immediate Action Steps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {immediateSteps.map((step, index) => (
              <div key={index} className="bg-dark-card rounded-lg p-4 md:p-6 text-left">
                <div className="flex items-start mb-4">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0 mt-1">
                    {step.step}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg lg:text-xl font-semibold text-white break-words leading-tight">{step.title}</h3>
                  </div>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base break-words leading-relaxed ml-11">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Resources */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white text-center px-2">Professional Resources</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {professionalResources.map((group, idx) => (
              <div key={idx} className="bg-dark-card rounded-lg p-4 md:p-6 text-left">
                <h3 className="text-base md:text-lg lg:text-xl font-semibold text-blue-400 mb-4 break-words">{group.category}</h3>
                <ul className="space-y-3">
                  {group.resources.map((res, i) => (
                    <li key={i} className="break-words">
                      <a href={res.link} target="_blank" rel="noopener noreferrer" className="text-green-400 hover:underline font-semibold text-xs sm:text-sm md:text-base block mb-1 break-words">
                        {res.name}
                      </a>
                      <span className="block text-gray-300 text-xs md:text-sm break-words">{res.desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Recovery Tools */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white text-center px-2">Self-Care Checklist</h2>
          <button
            onClick={() => setShowChecklist(!showChecklist)}
            className="bg-blue-600 text-white px-4 py-3 rounded hover:bg-blue-700 transition mb-4 min-h-[44px] w-full sm:w-auto text-sm md:text-base"
          >
            {showChecklist ? 'Hide' : 'Show'} Checklist
          </button>
          {showChecklist && (
            <div className="bg-dark-card rounded-lg p-4 md:p-6 max-w-md mx-auto">
              <ul className="space-y-4">
                {checklist.map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => handleChecklistToggle(idx)}
                      className="form-checkbox h-5 w-5 text-blue-600 rounded mr-3 mt-0.5 flex-shrink-0"
                    />
                    <span className={`text-xs sm:text-sm md:text-base break-words ${item.checked ? "text-green-400 line-through" : "text-white"}`}>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Community Support */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white text-center px-2">Community Support</h2>
          <div className="bg-blue-900 border border-blue-600 rounded-lg p-4 md:p-6 text-center mx-2">
            <h3 className="text-base md:text-lg lg:text-xl font-bold text-blue-200 mb-2 break-words">Join a Support Group</h3>
            <p className="text-blue-100 mb-4 text-xs sm:text-sm md:text-base break-words">Connect with others who understand what you're going through. Sharing your experience can help you heal.</p>
            <div className="flex justify-center">
              <a href="https://digitalrightsfoundation.pk/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:underline font-semibold text-xs sm:text-sm md:text-base inline-block min-h-[44px] flex items-center justify-center px-4 md:px-6 py-3 bg-green-500/10 border border-green-500/30 rounded-lg hover:bg-green-500/20 transition-colors break-words">
                Find Support Groups
              </a>
            </div>
          </div>
        </div>

        {/* Educational Content */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white text-center px-2">Emotional Recovery & Digital Wellness</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {educationalContent.map((item, idx) => (
              <div key={idx} className="bg-dark-card rounded-lg p-4 md:p-6 text-left">
                <h3 className="text-base md:text-lg lg:text-xl font-semibold text-purple-400 mb-2 break-words">{item.title}</h3>
                <p className="text-gray-200 text-xs sm:text-sm md:text-base break-words">{item.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose CyberCell? */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white text-center px-2">Why Choose CyberCell?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            <div className="flex items-start gap-4 bg-dark-card rounded-lg p-4 md:p-6">
              <Lock className="h-6 w-6 md:h-8 md:w-8 text-cyan-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm md:text-base lg:text-lg font-semibold text-cyan-300 mb-1 break-words">Confidential & Judgment-Free</h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base break-words">Your privacy is our top priority. We never judge, and your information stays safe with us.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-dark-card rounded-lg p-4 md:p-6">
              <PhoneCall className="h-6 w-6 md:h-8 md:w-8 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm md:text-base lg:text-lg font-semibold text-green-300 mb-1 break-words">Fast, Friendly Response</h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base break-words">Reach us on WhatsApp, email, or phone. We respond quickly and with real human care.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-dark-card rounded-lg p-4 md:p-6">
              <Shield className="h-6 w-6 md:h-8 md:w-8 text-purple-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm md:text-base lg:text-lg font-semibold text-purple-300 mb-1 break-words">Local Experts</h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base break-words">We understand the unique challenges in Pakistan and offer solutions that work here.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-dark-card rounded-lg p-4 md:p-6">
              <Heart className="h-6 w-6 md:h-8 md:w-8 text-pink-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm md:text-base lg:text-lg font-semibold text-pink-300 mb-1 break-words">Free Initial Guidance</h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base break-words">Get started with free advice—no pressure, no obligation, just support.</p>
              </div>
            </div>
          </div>
        </div>

        {/* How We Can Help */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white text-center px-2">How We Can Help</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-dark-card rounded-lg p-4 md:p-6 flex items-start gap-4">
              <UserCheck className="h-6 w-6 md:h-8 md:w-8 text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm md:text-base lg:text-lg font-semibold text-blue-300 mb-1 break-words">Account Recovery</h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base break-words">Lost access to your social media or email? We guide you step-by-step to recover your accounts.</p>
              </div>
            </div>
            <div className="bg-dark-card rounded-lg p-4 md:p-6 flex items-start gap-4">
              <Shield className="h-6 w-6 md:h-8 md:w-8 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm md:text-base lg:text-lg font-semibold text-red-300 mb-1 break-words">Blackmail & Harassment Help</h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base break-words">Facing threats or online abuse? We help you report, block, and protect yourself.</p>
              </div>
            </div>
            <div className="bg-dark-card rounded-lg p-4 md:p-6 flex items-start gap-4">
              <HelpCircle className="h-6 w-6 md:h-8 md:w-8 text-cyan-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm md:text-base lg:text-lg font-semibold text-cyan-300 mb-1 break-words">Digital Forensics</h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base break-words">Need evidence for a case? We help you collect and preserve digital proof safely.</p>
              </div>
            </div>
            <div className="bg-dark-card rounded-lg p-4 md:p-6 flex items-start gap-4">
              <Heart className="h-6 w-6 md:h-8 md:w-8 text-pink-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm md:text-base lg:text-lg font-semibold text-pink-300 mb-1 break-words">Emotional Support</h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base break-words">We provide compassionate support and connect you with mental health professionals.</p>
              </div>
            </div>
          </div>
        </div>



        {/* How to Help Yourself Right Now */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">How to Help Yourself Right Now</h2>
          <div className="bg-dark-card rounded-lg p-6 text-left max-w-2xl mx-auto">
            <ul className="list-disc list-inside space-y-3 text-gray-200">
              <li>Step away from the screen for a few minutes and breathe deeply.</li>
              <li>Remind yourself: <span className="text-green-400 font-semibold">You are not alone and you are not to blame.</span></li>
              <li>Reach out to a trusted friend, family member, or support line—even a short message can help.</li>
              <li>Write down your feelings or what happened (even if you never share it).</li>
              <li>Drink water, eat something nourishing, and try to rest.</li>
              <li>Remember: <span className="text-blue-400 font-semibold">You have the right to feel safe and supported.</span></li>
            </ul>
          </div>
        </div>

        {/* What to Do If You Feel Unsafe */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-white text-center px-2">What to Do If You Feel Unsafe</h2>
          <div className="bg-red-900 border border-red-600 rounded-lg p-4 md:p-6 text-left max-w-2xl mx-auto mx-2">
            <ul className="list-disc list-inside space-y-3 text-red-100 text-sm md:text-base break-words">
              <li>If you are in immediate danger, call <span className="font-bold">1122</span> or your local emergency number.</li>
              <li>Block and report the abuser on all platforms.</li>
              <li>Change your passwords and enable two-factor authentication.</li>
              <li>Save all evidence (screenshots, messages, emails).</li>
              <li>Contact a trusted person or support organization for help.</li>
              <li>Consider moving to a safe location if you feel physically threatened.</li>
            </ul>
          </div>
        </div>

        {/* How to Report Online Abuse Anonymously */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-white text-center px-2">How to Report Online Abuse Anonymously</h2>
          <div className="bg-dark-card rounded-lg p-4 md:p-6 text-left max-w-2xl mx-auto mx-2">
            <ul className="list-disc list-inside space-y-3 text-gray-200 text-sm md:text-base break-words">
              <li>Use the <a href="https://digitalrightsfoundation.pk/" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">DRF Cyber Harassment Helpline</a> for anonymous reporting.</li>
              <li>Contact <a href="tel:080022444" className="text-blue-400 underline">Rozan Counseling Helpline</a> for confidential support.</li>
              <li>Ask a trusted friend or advocate to report on your behalf if you are not comfortable.</li>
              <li>Use a new email address or phone number if you want to remain anonymous.</li>
              <li>Remember: You do not have to share your identity to get help.</li>
            </ul>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-white text-center px-2">Frequently Asked Questions</h2>
          <div className="bg-dark-card rounded-lg p-4 md:p-6 text-left max-w-2xl mx-auto mx-2">
            {faqSupport.map((item, idx) => (
              <div key={idx} className="mb-6">
                <h3 className="text-base md:text-lg font-semibold text-blue-400 mb-2 break-words">{item.q}</h3>
                <p className="text-gray-200 text-sm md:text-base break-words">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Confidentiality Section */}
        <div className="mb-12">
          <div className="bg-green-900 border border-green-600 rounded-lg p-4 md:p-8 text-center">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-green-200">Feel Free to Contact Us</h2>
            <p className="text-green-100 text-sm md:text-lg mb-2 px-2 break-words">
              If you need help, advice, or just someone to listen, our team is here for you. You can reach out anytime via WhatsApp, email, or our contact form.
            </p>
            <p className="text-green-200 font-semibold text-sm md:text-base px-2">
              Your information will always remain <span className="underline">confidential</span> and will never be shared without your consent.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4 md:gap-6 px-2">
              <a 
                href="https://wa.me/923219848276" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-green-600 hover:bg-green-700 text-white px-4 md:px-6 py-3 rounded-lg font-semibold transition text-sm md:text-base break-words min-h-[44px] flex items-center justify-center"
              >
                <span className="text-center">
                  <span className="block">WhatsApp:</span>
                  <span className="block">+92 321 9848276</span>
                </span>
              </a>
              <a 
                href="mailto:help.cybercellpakistan@gmail.com" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-6 py-3 rounded-lg font-semibold transition text-sm md:text-base break-words min-h-[44px] flex items-center justify-center"
              >
                <span className="text-center">
                  <span className="block">Email:</span>
                  <span className="block">help.cybercellpakistan@gmail.com</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Support Message */}
        <div className="bg-blue-900 border border-blue-600 rounded-lg p-4 md:p-8 mb-8">
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-blue-200 text-center">
            💙 You Are Not Alone
          </h2>
          <p className="text-blue-100 text-sm md:text-lg leading-relaxed text-center px-2 break-words">
            Experiencing cybercrime, blackmail, or online harassment can be incredibly traumatic. 
            It's normal to feel scared, angry, ashamed, or overwhelmed. Remember that what happened 
            to you is not your fault, and there are people who want to help you through this.
          </p>
        </div>

        {/* Next Steps Preview */}
        <div className="text-center px-2">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 text-white">What's Next?</h2>
          <p className="text-gray-300 mb-6 text-sm md:text-base break-words">
            We're building comprehensive support resources including professional counseling, 
            legal assistance, recovery tools, and community support. This page will be updated 
            with more resources soon.
          </p>
          <div className="bg-green-900 border border-green-600 rounded-lg p-4 md:p-6">
            <h3 className="text-lg sm:text-xl font-bold mb-2 text-green-200">
              🌱 Recovery is Possible
            </h3>
            <p className="text-green-100 text-sm md:text-base break-words">
              Many people have successfully recovered from similar experiences. 
              With the right support and resources, you can rebuild your life and 
              emerge stronger than before.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmotionalSupportPage; 