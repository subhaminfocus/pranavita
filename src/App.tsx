import { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import TestComparisonScreen from './components/TestComparisonScreen';
import BookingScreen from './components/BookingScreen';
import PaymentScreen from './components/PaymentScreen';
import BookingsScreen from './components/BookingsScreen';
import ProfileScreen from './components/ProfileScreen';
import HealthScoreScreen from './components/HealthScoreScreen';
import PathologistBookingScreen from './components/PathologistBookingScreen';
import ReportUploadScreen from './components/ReportUploadScreen';
import PrivacyPolicyScreen from './components/PrivacyPolicyScreen';
import MyReportsScreen from './components/MyReportsScreen';
import BottomNav from './components/BottomNav';

/**
 * Pranavita - India's Smart Diagnostic & HealthScore App
 * Tagline: "Test Smart. Live Better."
 * 
 * A next-generation diagnostic aggregator platform with features:
 * - Compare diagnostic test prices from nearby labs with transparent pricing
 * - Book tests with home sample collection
 * - Store and track medical reports securely
 * - SuperScore: AI-based Health Score (like CIBIL for health, 0-900 scale)
 * - Family health tracking with combined family score
 * - Discount offers and rewards based on SuperScore tier
 * - Instant video second opinions from certified pathologists
 * - Personalized health recommendations and prevention tips
 * - Report Upload & Visualization: Upload diagnostic reports and view simplified graphs
 * - Voice Bot Assistant: Multilingual voice assistant to understand health reports
 * 
 * This is a frontend prototype with mock data.
 * In production, connect to Supabase for backend functionality.
 */
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [selectedLab, setSelectedLab] = useState<any>(null);
  const [bookingData, setBookingData] = useState<any>(null);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const navigateTo = (screen: string) => {
    setCurrentScreen(screen);
  };

  const handleTestSelect = (test: any) => {
    setSelectedTest(test);
    setCurrentScreen('comparison');
  };

  const handleLabSelect = (lab: any, test: any) => {
    setSelectedLab(lab);
    setSelectedTest(test);
    setCurrentScreen('booking');
  };

  const handleProceedToPayment = (data: any) => {
    setBookingData(data);
    setCurrentScreen('payment');
  };

  const handlePaymentComplete = () => {
    setCurrentScreen('bookings');
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <div className="max-w-md mx-auto bg-white min-h-screen relative pb-20">
        {currentScreen === 'home' && (
          <HomeScreen onTestSelect={handleTestSelect} onNavigate={navigateTo} />
        )}
        {currentScreen === 'comparison' && (
          <TestComparisonScreen
            test={selectedTest}
            onLabSelect={handleLabSelect}
            onBack={() => setCurrentScreen('home')}
          />
        )}
        {currentScreen === 'booking' && (
          <BookingScreen
            test={selectedTest}
            lab={selectedLab}
            onProceedToPayment={handleProceedToPayment}
            onBack={() => setCurrentScreen('comparison')}
          />
        )}
        {currentScreen === 'payment' && (
          <PaymentScreen
            bookingData={bookingData}
            onPaymentComplete={handlePaymentComplete}
            onBack={() => setCurrentScreen('booking')}
          />
        )}
        {currentScreen === 'bookings' && (
          <BookingsScreen onNavigate={navigateTo} />
        )}
        {currentScreen === 'healthscore' && (
          <HealthScoreScreen onNavigate={navigateTo} />
        )}
        {currentScreen === 'profile' && (
          <ProfileScreen onNavigate={navigateTo} onLogout={() => setIsLoggedIn(false)} />
        )}
        {currentScreen === 'secondopinion' && (
          <PathologistBookingScreen
            onBack={() => setCurrentScreen('home')}
            onProceedToPayment={handleProceedToPayment}
          />
        )}
        {currentScreen === 'reportupload' && (
          <ReportUploadScreen onBack={() => setCurrentScreen('profile')} />
        )}
        {currentScreen === 'reports' && (
          <MyReportsScreen onBack={() => setCurrentScreen('profile')} />
        )}
        {currentScreen === 'myreports' && (
          <MyReportsScreen onBack={() => setCurrentScreen('healthscore')} />
        )}
        {currentScreen === 'privacy' && (
          <PrivacyPolicyScreen onBack={() => setCurrentScreen('profile')} />
        )}

        <BottomNav currentScreen={currentScreen} onNavigate={navigateTo} />
      </div>
    </div>
  );
}