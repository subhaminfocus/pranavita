import { User, FileText, Users, HelpCircle, Shield, LogOut, ChevronRight, Bell, Gift, Mic } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import VoiceBot from './VoiceBot';

interface ProfileScreenProps {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export default function ProfileScreen({ onNavigate, onLogout }: ProfileScreenProps) {
  const [showVoiceBot, setShowVoiceBot] = useState(false);

  const menuItems = [
    {
      icon: User,
      label: 'Edit Profile',
      description: 'Update your personal information',
      action: () => alert('Edit Profile'),
    },
    {
      icon: FileText,
      label: 'My Reports',
      description: 'View and download all reports',
      action: () => onNavigate('reportupload'),
      badge: '3 new',
    },
    {
      icon: Users,
      label: 'Family Members',
      description: 'Manage family health profiles',
      action: () => alert('Family Members'),
    },
    {
      icon: Gift,
      label: 'Offers & Coupons',
      description: 'Your exclusive discounts',
      action: () => alert('Offers'),
      badge: '2 active',
    },
    {
      icon: Bell,
      label: 'Notifications',
      description: 'Manage your alerts',
      action: () => alert('Notifications'),
    },
    {
      icon: HelpCircle,
      label: 'Support',
      description: 'Contact us for help',
      action: () => alert('Support - Call: 1800-123-4567'),
    },
    {
      icon: Shield,
      label: 'Privacy Policy',
      description: 'Your data protection rights',
      action: () => onNavigate('privacy'),
    },
  ];

  return (
    <div className="min-h-screen pb-4">
      {/* Voice Bot Button (Floating above) */}
      <button
        onClick={() => setShowVoiceBot(true)}
        className="fixed top-6 right-6 w-14 h-14 bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] rounded-2xl shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition-transform"
      >
        <Mic className="w-7 h-7 text-white" />
      </button>

      {/* Header with Profile Card */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 pt-6 pb-16 rounded-b-[3rem] shadow-lg">
        <h1 className="text-white text-2xl mb-6">Profile & Settings</h1>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl">
              👤
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-1">Avinash Sharma</h2>
              <p className="text-white/90 text-sm">+91 98765 43210</p>
              <p className="text-white/80 text-sm">avinash.sharma@email.com</p>
            </div>
            <button className="text-white">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/20">
            <div className="text-center">
              <div className="text-white text-xl mb-1">812</div>
              <div className="text-white/80 text-xs">HealthScore</div>
            </div>
            <div className="text-center border-x border-white/20">
              <div className="text-white text-xl mb-1">8</div>
              <div className="text-white/80 text-xs">Tests Done</div>
            </div>
            <div className="text-center">
              <div className="text-white text-xl mb-1">3</div>
              <div className="text-white/80 text-xs">Family Members</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-8">
        {/* HealthScore Premium CTA */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-5 mb-6 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              ⭐
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-1">Go Premium</h3>
              <p className="text-white/90 text-sm mb-3">
                Get detailed health analytics and AI insights for just ₹99/month
              </p>
              <Button className="bg-white text-purple-600 hover:bg-white/90 rounded-xl h-10">
                Upgrade Now
              </Button>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={item.action}
                className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${
                  index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="w-10 h-10 bg-[#2F80ED]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#2F80ED]" />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-gray-900">{item.label}</span>
                    {item.badge && (
                      <Badge className="bg-[#00BFA6] text-xs">{item.badge}</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
              </button>
            );
          })}
        </div>

        {/* App Info */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 mb-6">
          <h3 className="text-gray-900 mb-3">About Pranavita</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Version</span>
              <span className="text-gray-900">2.0.0</span>
            </div>
            <div className="flex justify-between">
              <span>Last Updated</span>
              <span className="text-gray-900">Dec 22, 2024</span>
            </div>
          </div>

          <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
            <Button variant="outline" className="flex-1 rounded-xl" size="sm">
              Terms of Service
            </Button>
            <Button variant="outline" className="flex-1 rounded-xl" size="sm">
              Rate Us
            </Button>
          </div>
        </div>

        {/* Logout Button */}
        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full rounded-2xl h-14 border-2 border-red-200 text-red-600 hover:bg-red-50"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </Button>

        {/* Brand Message */}
        <div className="text-center mt-6 pb-6">
          <p className="text-sm text-gray-600 mb-2">
            Pranavita - Test Smart. Live Better.
          </p>
          <p className="text-xs text-gray-500">
            Get your tests, your score, and your confidence — all in one place.
          </p>
        </div>
      </div>

      {/* Voice Bot Modal */}
      {showVoiceBot && <VoiceBot onClose={() => setShowVoiceBot(false)} />}
    </div>
  );
}