import { ChevronLeft, Shield, Lock, FileText, Users, AlertCircle, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface PrivacyPolicyScreenProps {
  onBack: () => void;
}

export default function PrivacyPolicyScreen({ onBack }: PrivacyPolicyScreenProps) {
  const sections = [
    {
      id: 1,
      icon: FileText,
      title: '1. Information We Collect',
      content: `We may collect the following information to provide and improve our services:

• Personal Information: Name, phone number, age, gender, address
• Health Information: Diagnostic reports, test results, HealthScore data, trends, and family health details
• Usage Data: App interactions, feature usage, device information
• Voice Data: Voice inputs used for report explanation (processed only to provide responses)`,
    },
    {
      id: 2,
      icon: Users,
      title: '2. How We Use Your Information',
      content: `Your information is used to:

• Enable test booking and report storage
• Generate HealthScore and health trend insights
• Provide preventive recommendations and reminders
• Enable doctor or pathologist consultations
• Improve app performance and user experience
• Meet legal and regulatory requirements

We do not sell or misuse your personal or health data.`,
    },
    {
      id: 3,
      icon: Shield,
      title: '3. Data Sharing',
      content: `Data may be shared only with:

• Authorized diagnostic laboratories
• Licensed doctors or pathologists (for consultations)
• Service providers (payments, cloud storage, notifications)

All sharing is strictly limited to service delivery and compliance.`,
    },
    {
      id: 4,
      icon: Lock,
      title: '4. Data Storage & Security',
      content: `• Reports and data are securely stored using industry-standard encryption
• Access is role-based and logged
• We follow reasonable security practices to prevent unauthorized access`,
    },
    {
      id: 5,
      icon: AlertCircle,
      title: '5. Medical Disclaimer',
      content: `PRANAVITA is a technology platform. HealthScore, AI insights, voice explanations, and recommendations are informational and preventive only and are not medical advice. Always consult a qualified healthcare professional for medical decisions.`,
    },
    {
      id: 6,
      icon: FileText,
      title: '6. Your Rights',
      content: `You may:

• Access or update your information
• Request deletion of your data (subject to legal requirements)
• Withdraw consent by discontinuing use of the app`,
    },
    {
      id: 7,
      icon: Users,
      title: "7. Children's Privacy",
      content: `PRANAVITA is not intended for children under 18 without parental or guardian consent.`,
    },
    {
      id: 8,
      icon: FileText,
      title: '8. Policy Updates',
      content: `We may update this Privacy Policy from time to time. Continued use of the app indicates acceptance of the updated policy.`,
    },
    {
      id: 9,
      icon: Mail,
      title: '9. Contact Us',
      content: `For privacy or data-related questions, contact:
📧 support@pranavita.com`,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 pt-6 pb-8 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-2xl mb-1 flex items-center gap-2">
              <Shield className="w-6 h-6" />
              Privacy Policy
            </h1>
            <p className="text-white/90 text-sm">Your data protection rights</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mt-6">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 mb-6 border border-gray-100"
        >
          <p className="text-gray-700 text-sm leading-relaxed">
            <strong>PRANAVITA</strong> ("we", "our", "us") is committed to protecting your privacy
            and personal health information. This Privacy Policy explains how we collect, use,
            store, and protect information when you use the PRANAVITA mobile application.
          </p>
        </motion.div>

        {/* Policy Sections */}
        <div className="space-y-4">
          {sections.map((section, index) => {
            const IconComponent = section.icon;
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-5 border border-gray-100"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] rounded-xl flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-gray-900 flex-1 pt-2">{section.title}</h3>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line pl-13">
                  {section.content}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-[#2F80ED]/10 to-[#00BFA6]/10 rounded-2xl p-5 mt-6 border border-[#2F80ED]/20">
          <div className="text-center">
            <p className="text-sm text-gray-700 mb-3">
              By using Pranavita, you agree to this Privacy Policy
            </p>
            <p className="text-xs text-gray-600">
              Last Updated: December 25, 2024
            </p>
          </div>
        </div>

        {/* Contact Support Button */}
        <Button
          className="w-full mt-6 rounded-2xl h-14 bg-gradient-to-r from-[#2F80ED] to-[#00BFA6]"
          onClick={() => window.location.href = 'mailto:support@pranavita.com'}
        >
          <Mail className="w-5 h-5 mr-2" />
          Contact Support
        </Button>

        {/* Brand Footer */}
        <div className="text-center mt-6 pb-4">
          <p className="text-sm text-gray-600 mb-1">Pranavita - Test Smart. Live Better.</p>
          <p className="text-xs text-gray-500">
            Your health, your data, your control
          </p>
        </div>
      </div>
    </div>
  );
}
