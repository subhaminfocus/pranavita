import { useState, useEffect } from 'react';
import { Search, MapPin, ChevronRight, Star, TrendingUp, Sparkles, Clock, Mic } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import VoiceBot from './VoiceBot';

interface HomeScreenProps {
  onTestSelect: (test: any) => void;
  onNavigate: (screen: string) => void;
}

const popularTests = [
  { id: 1, name: 'Complete Blood Count (CBC)', price: 299, icon: '🩸', category: 'Blood Test', discount: 15 },
  { id: 2, name: 'Thyroid Profile', price: 499, icon: '🦋', category: 'Hormone', discount: 20 },
  { id: 3, name: 'Lipid Profile', price: 599, icon: '❤️', category: 'Heart Health', discount: 10 },
  { id: 4, name: 'HbA1c (Diabetes)', price: 399, icon: '🍬', category: 'Diabetes', discount: 12 },
  { id: 5, name: 'Vitamin D', price: 799, icon: '☀️', category: 'Vitamin', discount: 25 },
  { id: 6, name: 'Liver Function Test', price: 549, icon: '🫁', category: 'Liver', discount: 18 },
];

const nearbyLabs = [
  {
    id: 1,
    name: 'Metropolis Healthcare',
    rating: 4.8,
    reviews: 2340,
    distance: '1.2 km',
    accreditation: ['NABL', 'ISO 15189'],
    price: 299,
    tat: '24 hrs',
  },
  {
    id: 2,
    name: 'Dr. Lal PathLabs',
    rating: 4.6,
    reviews: 1890,
    distance: '2.5 km',
    accreditation: ['NABL', 'CAP'],
    price: 249,
    tat: '24 hrs',
  },
  {
    id: 3,
    name: 'Thyrocare',
    rating: 4.7,
    reviews: 3210,
    distance: '3.0 km',
    accreditation: ['NABL', 'ISO'],
    price: 199,
    tat: '48 hrs',
  },
];

const banners = [
  {
    title: 'Full Body Checkup',
    subtitle: 'Get 40% off on comprehensive health packages',
    color: 'from-purple-500 to-pink-500',
    cta: 'Book Now',
  },
  {
    title: 'Improve Your SuperScore',
    subtitle: 'Book preventive tests and unlock exclusive discounts',
    color: 'from-[#2F80ED] to-[#00BFA6]',
    cta: 'Check Score',
  },
  {
    title: 'Family Health Package',
    subtitle: 'Add family members and track health together',
    color: 'from-orange-500 to-red-500',
    cta: 'Explore',
  },
];

const healthTips = [
  '💡 Morning walk for 30 mins can reduce diabetes risk by 50%',
  '🥗 Include leafy greens daily for better hemoglobin levels',
  '💧 Drink 8 glasses of water daily for optimal kidney function',
  '🌞 Get 15 mins of sunlight for natural Vitamin D boost',
];

export default function HomeScreen({ onTestSelect, onNavigate }: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentBanner, setCurrentBanner] = useState(0);
  const [currentTip, setCurrentTip] = useState(0);
  const [showVoiceBot, setShowVoiceBot] = useState(false);

  useEffect(() => {
    const bannerInterval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 4000);

    const tipInterval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % healthTips.length);
    }, 5000);

    return () => {
      clearInterval(bannerInterval);
      clearInterval(tipInterval);
    };
  }, []);

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 pt-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-white text-2xl">Hello, Avinash</h1>
              <span className="text-2xl">👋</span>
            </div>
            <p className="text-white/90 text-sm">How can we help you today?</p>
          </div>
          <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors relative">
            <span className="text-white text-xl">🔔</span>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
              3
            </div>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search your test..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-4 h-14 rounded-2xl border-0 bg-white shadow-lg"
          />
        </div>

        {/* Location */}
        <button className="flex items-center gap-2 mt-4 text-white/90 hover:text-white transition-colors">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">Detect my location 📍</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Rotating Health Tip Banner */}
      <div className="px-6 mt-4 mb-4">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-3 overflow-hidden">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <p className="text-sm text-gray-700 transition-all duration-500">
              {healthTips[currentTip]}
            </p>
          </div>
        </div>
      </div>

      {/* Banner Carousel */}
      <div className="px-6 mb-6">
        <div className="relative overflow-hidden rounded-2xl shadow-md">
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`transition-all duration-500 ${
                currentBanner === index ? 'block' : 'hidden'
              }`}
            >
              <div className={`bg-gradient-to-r ${banner.color} p-6 rounded-2xl relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                <div className="relative z-10">
                  <h3 className="text-white mb-1">{banner.title}</h3>
                  <p className="text-white/90 text-sm mb-4">{banner.subtitle}</p>
                  <Button className="bg-white text-gray-900 hover:bg-white/95 rounded-xl h-10">
                    {banner.cta}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-2 justify-center mt-3">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              className={`h-2 rounded-full transition-all ${
                currentBanner === index ? 'w-8 bg-[#2F80ED]' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Popular Tests */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-gray-900">Popular Tests</h2>
          <button className="text-[#2F80ED] text-sm flex items-center gap-1 hover:gap-2 transition-all">
            See All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {popularTests.slice(0, 4).map((test) => (
            <button
              key={test.id}
              onClick={() => onTestSelect(test)}
              className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-[#2F80ED] hover:shadow-lg transition-all text-left relative overflow-hidden group"
            >
              {test.discount && (
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {test.discount}% OFF
                </div>
              )}
              <div className="text-3xl mb-2">{test.icon}</div>
              <h3 className="text-sm mb-2 line-clamp-2 min-h-[2.5rem]">{test.name}</h3>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[#00BFA6]">₹{test.price}</span>
                  {test.discount && (
                    <span className="text-xs text-gray-400 line-through ml-1">
                      ₹{Math.round(test.price / (1 - test.discount / 100))}
                    </span>
                  )}
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#2F80ED] transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Top Labs Near You */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-gray-900">Top Labs Near You</h2>
          <button className="text-[#2F80ED] text-sm flex items-center gap-1 hover:gap-2 transition-all">
            See All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          {nearbyLabs.map((lab, index) => (
            <Card
              key={lab.id}
              className={`bg-white rounded-2xl p-4 border shadow-sm hover:shadow-md transition-all ${
                index === nearbyLabs.length - 1 ? 'border-[#00BFA6] border-2 relative' : 'border-gray-100'
              }`}
            >
              {index === nearbyLabs.length - 1 && (
                <div className="absolute -top-2 -right-2 bg-[#00BFA6] text-white text-xs px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Lowest Price
                </div>
              )}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="mb-1">{lab.name}</h3>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{lab.rating}</span>
                      <span className="text-gray-400 text-sm">({lab.reviews})</span>
                    </div>
                    <span className="text-gray-400 text-sm">• {lab.distance}</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {lab.accreditation.map((acc) => (
                      <Badge key={acc} variant="secondary" className="text-xs">
                        {acc}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-right ml-3">
                  <div className="text-[#00BFA6] mb-1">₹{lab.price}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {lab.tat}
                  </div>
                </div>
              </div>
              <Button
                onClick={() => onTestSelect(popularTests[0])}
                className="w-full bg-[#00BFA6] hover:bg-[#00BFA6]/90 rounded-xl text-white"
              >
                Book Now
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 pb-6">
        <Card className="bg-gradient-to-r from-[#2F80ED]/10 to-[#00BFA6]/10 border-[#2F80ED]/20 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-gray-900">Check Your SuperScore</h3>
                <Sparkles className="w-4 h-4 text-[#00BFA6]" />
              </div>
              <p className="text-sm text-gray-600">Track your health journey like CIBIL</p>
            </div>
            <Button
              onClick={() => onNavigate('healthscore')}
              className="bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl ml-3"
            >
              View Score
            </Button>
          </div>
        </Card>
      </div>

      {/* Why Pranavita Banner */}
      <div className="px-6 pb-6">
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 rounded-2xl p-5">
          <h3 className="text-gray-900 mb-3 flex items-center gap-2">
            <span>✨</span>
            Why Choose Pranavita?
          </h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-[#00BFA6]">✓</span>
              <span>Compare tests, not confusion</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#00BFA6]">✓</span>
              <span>Get certified pathologist opinions</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#00BFA6]">✓</span>
              <span>Your health deserves transparency</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Voice Bot Button */}
      <button
        onClick={() => setShowVoiceBot(true)}
        className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] rounded-full shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition-transform"
      >
        <Mic className="w-7 h-7 text-white" />
      </button>

      {/* Voice Bot Modal */}
      {showVoiceBot && <VoiceBot onClose={() => setShowVoiceBot(false)} />}
    </div>
  );
}