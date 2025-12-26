// Mock data for InviLab application
// In production, this would be replaced with actual API calls and database queries

export const mockTests = [
  { id: 1, name: 'Complete Blood Count (CBC)', price: 299, icon: '🩸', category: 'Blood Test' },
  { id: 2, name: 'Thyroid Profile', price: 499, icon: '🦋', category: 'Hormone Test' },
  { id: 3, name: 'Lipid Profile', price: 599, icon: '❤️', category: 'Heart Health' },
  { id: 4, name: 'HbA1c (Diabetes)', price: 399, icon: '🍬', category: 'Diabetes' },
  { id: 5, name: 'Vitamin D', price: 799, icon: '☀️', category: 'Vitamin' },
  { id: 6, name: 'Liver Function Test', price: 549, icon: '🫁', category: 'Liver Health' },
  { id: 7, name: 'Kidney Function Test', price: 599, icon: '🫘', category: 'Kidney Health' },
  { id: 8, name: 'Iron Studies', price: 699, icon: '🧲', category: 'Blood Test' },
];

export const mockLabs = [
  {
    id: 1,
    name: 'Metropolis Healthcare',
    rating: 4.8,
    reviews: 2340,
    distance: '1.2 km',
    accreditation: ['NABL', 'ISO 15189'],
    location: 'Koramangala, Bangalore',
    tests: mockTests.map(test => ({ ...test, price: test.price, tat: '24 hrs' })),
  },
  {
    id: 2,
    name: 'Dr. Lal PathLabs',
    rating: 4.6,
    reviews: 1890,
    distance: '2.5 km',
    accreditation: ['NABL', 'CAP'],
    location: 'HSR Layout, Bangalore',
    tests: mockTests.map(test => ({ ...test, price: test.price - 50, tat: '24 hrs' })),
  },
  {
    id: 3,
    name: 'Thyrocare',
    rating: 4.7,
    reviews: 3210,
    distance: '3.0 km',
    accreditation: ['NABL', 'ISO 9001'],
    location: 'BTM Layout, Bangalore',
    tests: mockTests.map(test => ({ ...test, price: test.price - 100, tat: '48 hrs' })),
  },
];

export const mockUser = {
  id: 1,
  name: 'Avinash Sharma',
  phone: '+91 98765 43210',
  email: 'avinash.sharma@email.com',
  healthScore: 812,
  tier: 'Excellent',
  testsCompleted: 8,
  location: 'Koramangala, Bangalore',
};

export const mockFamilyMembers = [
  { id: 1, name: 'Priya Sharma', relation: 'Wife', score: 785, tier: 'Good', avatar: '👩' },
  { id: 2, name: 'Aarav Sharma', relation: 'Son', score: 890, tier: 'Excellent', avatar: '👦' },
  { id: 3, name: 'Sunita Sharma', relation: 'Mother', score: 650, tier: 'Fair', avatar: '👵' },
];

// Health Score Calculation Algorithm (Simplified)
export const calculateHealthScore = (metrics: {
  bloodSugar: number;
  cholesterol: number;
  hemoglobin: number;
  thyroid: number;
  vitaminD: number;
  age: number;
}): number => {
  // Normalize each metric to 0-100 scale
  const normalizeBloodSugar = (value: number) => {
    if (value >= 70 && value <= 100) return 100;
    if (value < 70) return Math.max(0, 100 - (70 - value) * 2);
    return Math.max(0, 100 - (value - 100) * 1.5);
  };

  const normalizeCholesterol = (value: number) => {
    if (value <= 200) return 100;
    return Math.max(0, 100 - (value - 200) * 0.5);
  };

  const normalizeHemoglobin = (value: number) => {
    if (value >= 12 && value <= 16) return 100;
    if (value < 12) return Math.max(0, (value / 12) * 100);
    return Math.max(0, 100 - (value - 16) * 10);
  };

  const normalizeThyroid = (value: number) => {
    if (value >= 0.5 && value <= 5.0) return 100;
    return Math.max(0, 100 - Math.abs(value - 2.75) * 20);
  };

  const normalizeVitaminD = (value: number) => {
    if (value >= 30 && value <= 50) return 100;
    if (value < 30) return Math.max(0, (value / 30) * 100);
    return Math.max(0, 100 - (value - 50) * 2);
  };

  const ageFactor = Math.max(50, 100 - (metrics.age - 25) * 0.5);

  // Weighted score calculation
  const score =
    normalizeBloodSugar(metrics.bloodSugar) * 0.2 +
    normalizeCholesterol(metrics.cholesterol) * 0.15 +
    normalizeHemoglobin(metrics.hemoglobin) * 0.15 +
    normalizeThyroid(metrics.thyroid) * 0.1 +
    normalizeVitaminD(metrics.vitaminD) * 0.1 +
    ageFactor * 0.3;

  // Scale to 900 points
  return Math.round((score / 100) * 900);
};

// Discount tiers based on HealthScore
export const getDiscountTier = (score: number) => {
  if (score >= 850) return { tier: 'Excellent', discount: 20, color: '#00BFA6' };
  if (score >= 700) return { tier: 'Good', discount: 10, color: '#2F80ED' };
  if (score >= 550) return { tier: 'Fair', discount: 5, color: '#FFA500' };
  return { tier: 'Poor', discount: 0, color: '#FF6B6B', offer: '50% off recheck tests' };
};

// Mock Pathologists Data
export const mockPathologists = [
  {
    id: 1,
    name: 'Dr. Anjali Mehta',
    qualification: 'MD Pathology, PhD Clinical Biochemistry',
    specialization: 'Clinical Chemistry, Diabetes & Metabolic Disorders',
    experience: 18,
    rating: 4.9,
    reviews: 543,
    consultationFee: 599,
    nextAvailable: 'Today, 3:00 PM',
    languages: ['English', 'Hindi', 'Marathi'],
    videoConsultation: true,
    avatar: '👩‍⚕️',
    about: 'Expert in interpreting complex metabolic test results with 18+ years of experience in diagnostic medicine.',
    consultationTypes: ['Report Explanation', 'Health Query', 'Follow-up Consultation'],
    totalConsultations: 2340,
  },
  {
    id: 2,
    name: 'Dr. Rajesh Kumar',
    qualification: 'MD Pathology, DM Hematology',
    specialization: 'Hematology, Blood Disorders & Anemia',
    experience: 22,
    rating: 4.8,
    reviews: 678,
    consultationFee: 699,
    nextAvailable: 'Tomorrow, 10:00 AM',
    languages: ['English', 'Hindi', 'Tamil'],
    videoConsultation: true,
    avatar: '👨‍⚕️',
    about: 'Specialist in blood-related disorders, CBC interpretation, and providing detailed explanations of hematology reports.',
    consultationTypes: ['Report Explanation', 'Second Opinion', 'Treatment Guidance'],
    totalConsultations: 3120,
  },
  {
    id: 3,
    name: 'Dr. Priya Deshmukh',
    qualification: 'MD Pathology, Fellowship in Endocrinology',
    specialization: 'Endocrine Testing, Thyroid & Hormone Disorders',
    experience: 15,
    rating: 4.9,
    reviews: 432,
    consultationFee: 549,
    nextAvailable: 'Today, 5:30 PM',
    languages: ['English', 'Hindi', 'Kannada'],
    videoConsultation: true,
    avatar: '👩‍⚕️',
    about: 'Specialized in thyroid function tests, hormone panels, and helping patients understand endocrine test results.',
    consultationTypes: ['Report Explanation', 'Health Query', 'Lifestyle Recommendations'],
    totalConsultations: 1890,
  },
  {
    id: 4,
    name: 'Dr. Suresh Iyer',
    qualification: 'MD Pathology, MBBS',
    specialization: 'General Pathology, Infectious Diseases',
    experience: 12,
    rating: 4.7,
    reviews: 321,
    consultationFee: 499,
    nextAvailable: '3 Nov, 11:00 AM',
    languages: ['English', 'Hindi', 'Malayalam'],
    videoConsultation: true,
    avatar: '👨‍⚕️',
    about: 'General pathologist with expertise in infectious disease testing and comprehensive health assessments.',
    consultationTypes: ['Report Explanation', 'General Health Query', 'Preventive Care'],
    totalConsultations: 1560,
  },
];

// Consultation Time Slots
export const consultationSlots = [
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: true },
  { time: '12:00 PM', available: false },
  { time: '2:00 PM', available: true },
  { time: '3:00 PM', available: true },
  { time: '4:00 PM', available: false },
  { time: '5:00 PM', available: true },
  { time: '6:00 PM', available: true },
  { time: '7:00 PM', available: true },
  { time: '8:00 PM', available: false },
];