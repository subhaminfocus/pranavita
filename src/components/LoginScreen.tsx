import { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, Heart, Shield, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [showLogin, setShowLogin] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const slides = [
    {
      icon: Activity,
      title: 'Compare Tests, Not Confusion',
      description: 'Find the best diagnostic labs near you with transparent pricing',
      color: '#2F80ED',
    },
    {
      icon: Heart,
      title: 'Get Your SuperScore Today',
      description: 'Track your health with India\'s first HealthScore - like CIBIL for your body',
      color: '#00BFA6',
    },
    {
      icon: Shield,
      title: 'Your Health Deserves Transparency',
      description: 'Talk to certified pathologists anytime. Prevent disease - don\'t just treat it.',
      color: '#2F80ED',
    },
  ];

  const handleSendOTP = () => {
    if (phoneNumber.length === 10) {
      setOtpSent(true);
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      onLogin();
    }
  };

  const handleSkip = () => {
    onLogin();
  };

  if (!showLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#2F80ED] via-[#2F80ED] to-[#00BFA6] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 -left-10 w-60 h-60 bg-[#00BFA6]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-1/4 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center relative z-10"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="w-28 h-28 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl relative"
          >
            <Activity className="w-14 h-14 text-[#2F80ED]" />
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#00BFA6] rounded-full flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </motion.div>

          {/* Brand Name & Tagline */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white text-5xl mb-3"
          >
            Pranavita
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/95 text-lg mb-12"
          >
            Test Smart. Live Better.
          </motion.p>

          {/* Feature Slides */}
          <div className="space-y-4 mb-8">
            {slides.map((slide, index) => {
              const Icon = slide.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: currentSlide === index ? 1 : 0.5, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 transition-all ${
                    currentSlide === index ? 'border-2 border-white shadow-xl' : 'border border-white/20'
                  }`}
                >
                  <Icon className="w-8 h-8 text-white mb-3" />
                  <h3 className="text-white mb-2">{slide.title}</h3>
                  <p className="text-white/80 text-sm leading-relaxed">{slide.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Slide Indicators */}
          <div className="flex gap-2 justify-center mb-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  currentSlide === index ? 'w-8 bg-white' : 'w-2 bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => setShowLogin(true)}
              className="w-full bg-white text-[#2F80ED] hover:bg-white/95 rounded-2xl h-14 shadow-lg"
            >
              Get Started
            </Button>
            <button
              onClick={handleSkip}
              className="w-full text-white/90 text-sm hover:text-white transition-colors"
            >
              Skip for now
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full"
      >
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Activity className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl mb-2">Welcome to Pranavita</h2>
          <p className="text-gray-600">
            {otpSent ? 'Enter the OTP sent to your phone' : 'Enter your phone number to continue'}
          </p>
        </div>

        {!otpSent ? (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Phone Number</label>
              <div className="flex gap-2">
                <div className="bg-gray-100 px-4 rounded-2xl flex items-center">
                  <span className="text-gray-700">+91</span>
                </div>
                <Input
                  type="tel"
                  placeholder="Enter 10 digit number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="flex-1 rounded-2xl h-14 border-gray-200"
                />
              </div>
            </div>

            <Button
              onClick={handleSendOTP}
              disabled={phoneNumber.length !== 10}
              className="w-full bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-2xl h-14"
            >
              Get OTP
            </Button>

            <p className="text-xs text-gray-500 text-center leading-relaxed">
              By continuing, you agree to our Terms of Service and Privacy Policy. Your medical data is encrypted and stored securely. Pranavita is not meant for collecting PII or securing sensitive data beyond basic health tracking.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Enter OTP</label>
              <Input
                type="text"
                placeholder="Enter 6 digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="rounded-2xl h-14 border-gray-200 text-center tracking-widest"
                maxLength={6}
              />
            </div>

            <Button
              onClick={handleVerifyOTP}
              disabled={otp.length !== 6}
              className="w-full bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-2xl h-14"
            >
              Verify & Continue
            </Button>

            <button
              onClick={() => setOtpSent(false)}
              className="w-full text-[#2F80ED] text-sm hover:underline"
            >
              Change Phone Number
            </button>

            <button
              onClick={() => setOtpSent(true)}
              className="w-full text-gray-500 text-xs hover:text-gray-700"
            >
              Resend OTP
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}