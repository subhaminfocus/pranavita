import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  MicOff,
  Volume2,
  X,
  Languages,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface VoiceBotProps {
  onClose?: () => void;
}

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
];

const sampleConversations = [
  {
    user: 'What does my lipid profile report mean?',
    bot: 'Your lipid profile shows cholesterol levels. Your total cholesterol is 180 mg/dL which is good. However, your LDL (bad cholesterol) is slightly elevated at 110 mg/dL. I recommend discussing dietary changes with your doctor.',
  },
  {
    user: 'Is my blood sugar level normal?',
    bot: 'Yes! Your fasting blood sugar is 95 mg/dL, which is within the normal range (70-100 mg/dL). Your trend shows improvement over the last 5 months. Keep maintaining your current lifestyle!',
  },
];

export default function VoiceBot({ onClose }: VoiceBotProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [showLanguageSelect, setShowLanguageSelect] = useState(false);
  const [conversation, setConversation] = useState<
    Array<{ type: 'user' | 'bot'; text: string; timestamp: Date }>
  >([]);
  const [isMinimized, setIsMinimized] = useState(false);

  // Prevent body scroll when voice bot is open
  useEffect(() => {
    if (!isMinimized) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMinimized]);

  // Simulate voice interaction
  const startListening = () => {
    setIsListening(true);
    // Simulate listening for 3 seconds
    setTimeout(() => {
      setIsListening(false);
      // Add user message
      const randomSample = sampleConversations[Math.floor(Math.random() * sampleConversations.length)];
      setConversation((prev) => [
        ...prev,
        { type: 'user', text: randomSample.user, timestamp: new Date() },
      ]);
      
      // Simulate bot response after 1 second
      setTimeout(() => {
        setIsSpeaking(true);
        setConversation((prev) => [
          ...prev,
          { type: 'bot', text: randomSample.bot, timestamp: new Date() },
        ]);
        
        // Stop speaking after 4 seconds
        setTimeout(() => {
          setIsSpeaking(false);
        }, 4000);
      }, 1000);
    }, 3000);
  };

  const stopListening = () => {
    setIsListening(false);
  };

  return (
    <>
      {/* Minimized Bot Button */}
      {isMinimized ? (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          onClick={() => setIsMinimized(false)}
          className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] rounded-full shadow-2xl flex items-center justify-center z-50"
        >
          <Mic className="w-7 h-7 text-white" />
          <motion.div
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <span className="text-white text-xs">🔴</span>
          </motion.div>
        </motion.button>
      ) : (
        /* Full Voice Bot Interface */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsMinimized(true);
          }}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="w-full max-w-md bg-white rounded-t-[3rem] shadow-2xl mb-0"
            style={{ maxHeight: '85vh' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 pt-6 pb-8 rounded-t-[3rem]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-white text-xl">Health Assistant</h2>
                    <p className="text-white/90 text-sm">Ask me anything about your reports</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsMinimized(true)}
                    className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors"
                  >
                    <span className="text-white">_</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Language Selector */}
              <button
                onClick={() => setShowLanguageSelect(!showLanguageSelect)}
                className="w-full bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center justify-between hover:bg-white/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Languages className="w-5 h-5 text-white" />
                  <span className="text-white">
                    {selectedLanguage.flag} {selectedLanguage.name}
                  </span>
                </div>
                <CheckCircle2 className="w-5 h-5 text-white" />
              </button>

              {showLanguageSelect && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSelectedLanguage(lang);
                        setShowLanguageSelect(false);
                      }}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-white/10 transition-colors border-b border-white/10 last:border-0"
                    >
                      <span className="text-xl">{lang.flag}</span>
                      <span className="text-white">{lang.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Conversation Area */}
            <div className="px-6 py-6 overflow-y-auto" style={{ maxHeight: '40vh' }}>
              {conversation.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#2F80ED]/10 to-[#00BFA6]/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
                    <Mic className="w-10 h-10 text-[#2F80ED]" />
                  </div>
                  <h3 className="text-gray-900 mb-2">Tap the mic to start</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    I can help you understand your health reports in {selectedLanguage.name}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="secondary" className="text-xs">Blood reports</Badge>
                    <Badge variant="secondary" className="text-xs">Lipid profile</Badge>
                    <Badge variant="secondary" className="text-xs">Diabetes</Badge>
                    <Badge variant="secondary" className="text-xs">Vitamins</Badge>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {conversation.map((msg, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          msg.type === 'user'
                            ? 'bg-[#2F80ED] text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            msg.type === 'user' ? 'text-white/70' : 'text-gray-500'
                          }`}
                        >
                          {msg.timestamp.toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  {isSpeaking && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2 text-[#2F80ED]"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span className="text-sm">Speaking...</span>
                      <motion.div
                        className="flex gap-1"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                      >
                        <div className="w-1 h-1 bg-[#2F80ED] rounded-full" />
                        <div className="w-1 h-1 bg-[#2F80ED] rounded-full" />
                        <div className="w-1 h-1 bg-[#2F80ED] rounded-full" />
                      </motion.div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>

            {/* Mic Button */}
            <div className="px-6 pb-8 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-center gap-4">
                {isListening && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center flex-1"
                  >
                    <p className="text-sm text-gray-600 mb-2">Listening...</p>
                    <div className="flex justify-center gap-1">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1 bg-[#2F80ED] rounded-full"
                          animate={{
                            height: ['8px', '24px', '8px'],
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 1,
                            delay: i * 0.1,
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onMouseDown={startListening}
                  onMouseUp={stopListening}
                  onTouchStart={startListening}
                  onTouchEnd={stopListening}
                  disabled={isSpeaking}
                  className={`w-20 h-20 rounded-full shadow-2xl flex items-center justify-center transition-all ${
                    isListening
                      ? 'bg-red-500 scale-110'
                      : isSpeaking
                      ? 'bg-gray-300'
                      : 'bg-gradient-to-br from-[#2F80ED] to-[#00BFA6]'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-9 h-9 text-white" />
                  ) : (
                    <Mic className="w-9 h-9 text-white" />
                  )}
                </motion.button>
              </div>

              <p className="text-center text-xs text-gray-500 mt-4">
                {isListening
                  ? 'Release to stop'
                  : isSpeaking
                  ? 'Please wait...'
                  : 'Hold to speak'}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}