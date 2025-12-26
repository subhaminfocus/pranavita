import { useState } from 'react';
import { ChevronLeft, Star, MapPin, Clock, Award, TrendingDown } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface TestComparisonScreenProps {
  test: any;
  onLabSelect: (lab: any, test: any) => void;
  onBack: () => void;
}

const labResults = [
  {
    id: 1,
    name: 'Thyrocare',
    rating: 4.7,
    reviews: 3210,
    distance: '3.0 km',
    accreditation: ['NABL', 'ISO 9001'],
    price: 199,
    originalPrice: 349,
    discount: 43,
    tat: '48 hrs',
    homeCollection: true,
    reportFormat: 'Digital + Hard Copy',
  },
  {
    id: 2,
    name: 'Dr. Lal PathLabs',
    rating: 4.6,
    reviews: 1890,
    distance: '2.5 km',
    accreditation: ['NABL', 'CAP'],
    price: 249,
    originalPrice: 399,
    discount: 38,
    tat: '24 hrs',
    homeCollection: true,
    reportFormat: 'Digital',
  },
  {
    id: 3,
    name: 'Metropolis Healthcare',
    rating: 4.8,
    reviews: 2340,
    distance: '1.2 km',
    accreditation: ['NABL', 'ISO 15189'],
    price: 299,
    originalPrice: 499,
    discount: 40,
    tat: '24 hrs',
    homeCollection: true,
    reportFormat: 'Digital',
  },
  {
    id: 4,
    name: 'SRL Diagnostics',
    rating: 4.5,
    reviews: 1567,
    distance: '4.8 km',
    accreditation: ['NABL'],
    price: 279,
    originalPrice: 449,
    discount: 38,
    tat: '36 hrs',
    homeCollection: true,
    reportFormat: 'Digital + Hard Copy',
  },
];

export default function TestComparisonScreen({ test, onLabSelect, onBack }: TestComparisonScreenProps) {
  const [sortBy, setSortBy] = useState('price');
  const [labs, setLabs] = useState(labResults);

  const handleSort = (value: string) => {
    setSortBy(value);
    const sorted = [...labs].sort((a, b) => {
      if (value === 'price') return a.price - b.price;
      if (value === 'rating') return b.rating - a.rating;
      if (value === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
      return 0;
    });
    setLabs(sorted);
  };

  const lowestPrice = Math.min(...labs.map((lab) => lab.price));

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white">{test.name}</h1>
            <p className="text-white/90 text-sm">Compare {labs.length} labs near you</p>
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex items-center gap-2">
          <span className="text-white text-sm">Sort by:</span>
          <Select value={sortBy} onValueChange={handleSort}>
            <SelectTrigger className="w-32 h-9 bg-white/20 border-white/30 text-white rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price">Price</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="distance">Distance</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Labs List */}
      <div className="p-4 space-y-4">
        {labs.map((lab) => (
          <div
            key={lab.id}
            className={`bg-white rounded-2xl p-4 border-2 ${
              lab.price === lowestPrice ? 'border-[#00BFA6]' : 'border-gray-100'
            } shadow-sm relative`}
          >
            {lab.price === lowestPrice && (
              <div className="absolute -top-2 left-4 bg-[#00BFA6] text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                <TrendingDown className="w-3 h-3" />
                Lowest Price
              </div>
            )}

            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="mb-2">{lab.name}</h3>
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{lab.rating}</span>
                    <span className="text-gray-400 text-sm">({lab.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <MapPin className="w-3 h-3" />
                    <span className="text-sm">{lab.distance}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {lab.accreditation.map((acc) => (
                    <Badge key={acc} variant="secondary" className="text-xs">
                      <Award className="w-3 h-3 mr-1" />
                      {acc}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">TAT: {lab.tat}</span>
              <span className="text-gray-400">•</span>
              <span className="text-sm text-gray-600">{lab.reportFormat}</span>
            </div>

            {lab.homeCollection && (
              <div className="bg-blue-50 text-[#2F80ED] text-sm px-3 py-2 rounded-lg mb-3">
                🏠 Free home sample collection available
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl text-[#00BFA6]">₹{lab.price}</span>
                  <span className="text-gray-400 line-through">₹{lab.originalPrice}</span>
                </div>
                <span className="text-[#00BFA6] text-sm">{lab.discount}% off</span>
              </div>
              <Button
                onClick={() => onLabSelect(lab, test)}
                className="bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl px-6"
              >
                Book Now
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Info */}
      <div className="px-6 pb-6">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4">
          <h3 className="text-gray-900 mb-2">💡 Pro Tip</h3>
          <p className="text-sm text-gray-600">
            Your HealthScore is 812 (Excellent)! You're eligible for 20% additional discount on
            your next booking.
          </p>
        </div>
      </div>
    </div>
  );
}
