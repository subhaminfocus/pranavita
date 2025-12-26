# 🧬 Pranavita - India's Smart Diagnostic & HealthScore App

> **Test Smart. Live Better.**

SuperLab is a next-generation mobile-first diagnostic platform that combines transparent lab pricing, instant video consultations with pathologists, and a revolutionary SuperScore system - India's first CIBIL for health.

## 🎯 What is SuperLab?

SuperLab solves three critical problems in healthcare:

1. **Price Opacity**: Compare diagnostic test prices transparently across labs
2. **Report Confusion**: Get instant video consultations with certified pathologists to understand your reports
3. **Reactive Healthcare**: Track your SuperScore (0-900) to prevent disease, not just treat it

## 🚀 Quick Start

1. **Launch the app** - Beautiful onboarding carousel with SuperLab features
2. **Login** - Use any 10-digit phone number and 6-digit OTP (simulated)
3. **Explore** - Start browsing tests, comparing prices, and booking consultations

## 📱 Core Features (9 Screens)

### 1️⃣ Splash / Login Screen
- SuperLab branding with animated logo
- "Test Smart. Live Better." tagline
- Phone number + OTP authentication
- Skip option to browse
- Privacy consent notice

### 2️⃣ Home / Search Screen
- Smart search bar for tests
- Auto-location detection 📍
- Rotating promotional banners (Full Body Checkup, Family Packages)
- Popular Tests section (CBC, Thyroid, Lipid Profile, Vitamin D)
- Top Labs Near You with ratings, prices, and TAT
- Quick access to SuperScore
- Rotating health tips

**Features:**
- Real-time banner rotation
- Health tip carousel
- Discount badges on popular tests
- "Lowest Price" highlighting with green glow

### 3️⃣ Test Comparison Screen
- Compare multiple labs side-by-side
- Filter by Price / Rating / Distance
- NABL/ISO accreditation badges
- Turnaround time (TAT) display
- Price transparency
- One-click booking

### 4️⃣ Booking Screen
- Patient information collection
- Home sample collection option
- Date & Time picker
- Test package selection
- Address management
- Summary before payment

### 5️⃣ Payment Screen
- Multiple payment methods (UPI, Card, Wallet, Net Banking)
- Promo code input with validation
- Available coupons:
  - `HEALTH20` - SuperScore Bonus (₹40 off)
  - `FIRST100` - First Booking (₹100 off)
  - `FAMILY50` - Family Discount (₹50 off)
- Instant confirmation
- Booking details summary

### 6️⃣ My Bookings / Reports Screen
- Tabs: Upcoming / Completed
- Sample collection status tracking
- Download reports (PDF)
- Request second opinion
- Rate your experience
- Share reports securely

### 7️⃣ Profile / Settings Screen
- User photo and details
- SuperScore tier display
- Quick stats (tests completed, family members)
- Menu options:
  - Edit Profile
  - My Reports
  - Family Members
  - Offers & Coupons
  - Notifications
  - Support & Feedback
  - Privacy Policy
  - Logout

### 8️⃣ HealthScore Dashboard (SuperScore™)
**Your Personal Health CIBIL**

**Score Tiers & Benefits:**
- **Excellent (850-900)**: 20% discount + Free consultation + Priority booking
- **Good (700-849)**: 10% discount + Premium health tips
- **Fair (550-699)**: Free consultation coupon
- **Poor (<550)**: 50% off recheck tests + Special care plan

**Features:**
- Circular animated score graph (0-900 scale)
- Color-coded tier system (Red → Orange → Blue → Green)
- 6-month trend chart
- Key health metrics tracking:
  - Blood Sugar
  - Cholesterol
  - Hemoglobin
  - Vitamin D
- Family SuperScore panel
- Combined family average
- Personalized recommendations
- "Improve My Score" CTA with offers

**Smart Health Coach Recommendations:**
- High blood sugar → "Tips to prevent diabetes"
- Low Vitamin D → "Morning sun & calcium diet guide"
- High cholesterol → "5 home remedies for cholesterol control"
- Abnormal thyroid → "Ayurvedic tips for thyroid health"

### 9️⃣ Second Opinion Screen (Video Consultation)
**Enhanced Version 2 with Multiple Consultation Types**

**Available Pathologists:**
- Dr. Anjali Mehta (MD, PhD) - Clinical Chemistry, Diabetes
- Dr. Rajesh Kumar (MD, DM) - Hematology, Blood Disorders
- Dr. Priya Deshmukh (MD) - Endocrine Testing, Thyroid
- Dr. Suresh Iyer (MD) - General Pathology, Infectious Diseases

**Consultation Types:**
1. **Report Explanation**: Detailed explanation of test results and abnormal values
2. **General Health Query**: Health questions, symptoms, preventive test advice
3. **Follow-up Consultation**: Ongoing health concerns and progress tracking

**Booking Features:**
- Filter doctors by availability, rating, experience
- Select report from your history
- Choose consultation type
- Add notes about specific concerns
- Date and time slot selection (10 AM - 8 PM)
- Multiple consultation modes: Video, Audio, Chat
- Fee range: ₹499 - ₹699

**Doctor Profiles Include:**
- Qualifications and specializations
- Years of experience
- Rating and reviews
- Total consultations completed
- Languages spoken
- Next available slot
- Consultation fee

**Post-Consultation:**
- Video call interface with timer
- Share reports during call
- Doctor's notes and recommendations
- Prescription PDF download
- Follow-up booking option

## 🧮 SuperScore Algorithm

Your SuperScore is calculated using validated health metrics:

```javascript
Score = (
  Blood Sugar (70-100 mg/dL) × 0.20 +
  Cholesterol (<200 mg/dL) × 0.15 +
  Hemoglobin (12-16 g/dL) × 0.15 +
  Thyroid TSH (0.5-5.0) × 0.10 +
  Vitamin D (30-50 ng/mL) × 0.10 +
  Age Factor × 0.30
) × 9
```

Scaled to 900 points (like CIBIL: 300-900 scale).

## 🎨 Design System

**Brand Colors:**
- Primary Blue: `#2F80ED` (Trust, medical professionalism)
- Accent Green: `#00BFA6` (Wellness, growth)
- Background: `#FFFFFF` / `#F5F7FA` (Clean medical UI)
- Text: `#333333` (High contrast)

**Typography:**
- Font Family: Poppins / Inter
- Headings: Default (no manual font-weight classes)
- Body: Default (respecting globals.css)

**UI Elements:**
- Border Radius: 12-24px (rounded, modern)
- Shadows: Subtle elevation (shadow-sm, shadow-md)
- Icons: Lucide (line-based, simple)
- Animations: Motion (smooth, purposeful)

**Component Standards:**
- Cards: White background, 12px radius, subtle shadow
- Buttons: Rounded 16px, clear hierarchy
- Inputs: 14px height, 16px radius
- Badges: Small, color-coded
- Progress: Gradient fills

## 💰 Monetization Strategy

### Revenue Streams:
1. **Test Bookings**: ₹50 average commission per booking
2. **Video Consultations**: ₹499-₹999 per consult (30-40% platform cut)
3. **Premium Subscription**: ₹99/month
   - Personalized health tips
   - Family health monitoring dashboard
   - Priority customer support
   - Early access to new features
4. **Sponsored Labs**: Featured placement in search
5. **Corporate Partnerships**: B2B wellness programs
6. **Health Insurance Integration**: Cashless claim processing

### Target Metrics:
- 10,000 monthly active users → ₹5L revenue
- 100,000 users → ₹50L revenue
- Average booking value: ₹450
- Repeat booking rate: 3-4x per year

## 🏥 For Diagnostic Labs

SuperLab benefits labs through:
- Increased patient footfall
- Transparent pricing builds trust
- Quality ratings drive excellence
- Digital report delivery reduces costs
- Analytics for business optimization

## 🔐 Privacy & Security

**Data Protection:**
- Medical data encrypted (256-bit standard)
- NABL/ISO certified labs only
- HIPAA-compliant storage (production)
- User consent required
- No PII collection beyond basic health tracking

**Note**: SuperLab is not meant for collecting sensitive PII. For production:
- Implement proper encryption
- Regular security audits
- Compliance certifications
- Secure backend (Supabase recommended)

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- Tailwind CSS v4.0
- Motion (Framer Motion) for animations
- Shadcn/ui component library
- Lucide icons

**Backend (Recommended):**
- Supabase (auth, database, storage)
- PostgreSQL
- Row-level security
- Real-time subscriptions

**Integrations (To Implement):**
- Razorpay (payments)
- Twilio (SMS OTP)
- Google Maps (location services)
- AWS S3 (report storage)
- Zoom/Agora (video calls)

## 📊 Mock Data

The prototype includes realistic mock data:
- 8 diagnostic tests with pricing
- 3 lab profiles with ratings
- 4 certified pathologists
- User profile and family members
- Booking history
- Health metrics and trends
- Discount coupons
- Consultation slots

## 🎯 User Journey Example

**Rahul's Story:**
1. Downloads SuperLab, creates account
2. Searches "Thyroid test" - sees 3 labs
3. Compares prices: ₹399, ₹449, ₹499
4. Books lowest price with home collection
5. Applies `HEALTH20` coupon → pays ₹359
6. Sample collected next day at 9 AM
7. Report ready in 24 hours, app notification
8. Downloads report, sees slightly elevated TSH
9. Confused about values, books Dr. Priya (Thyroid specialist)
10. Video consultation at ₹549 - gets detailed explanation
11. Doctor recommends lifestyle changes + recheck in 3 months
12. SuperScore updated to 785 (Good tier)
13. Unlocks 10% discount for future tests

## 📈 Roadmap & Future Enhancements

**Phase 2 (Next 3 months):**
- Backend integration with Supabase
- Real payment gateway
- SMS OTP verification
- Actual report upload/download
- Video call infrastructure
- Push notifications
- Location-based lab search

**Phase 3 (6-12 months):**
- AI health insights engine
- Wearable device sync (Apple Health, Google Fit)
- Medicine delivery integration
- Insurance claim processing
- Corporate wellness dashboard
- Multilingual support (Hindi, Tamil, Telugu, Bengali)

**Phase 4 (Long term):**
- Telemedicine expansion
- Health coach chatbot
- Social features and gamification
- International expansion
- Research partnerships with medical institutions

## 🧪 Testing the App

**Recommended Test Flows:**

1. **Complete Booking Flow** (5 min):
   - Home → CBC test → Compare labs → Book Thyrocare
   - Fill details → Payment → Apply coupon → Confirm

2. **SuperScore Flow** (3 min):
   - Bottom nav → SuperScore → View metrics
   - Check family scores → Add family member
   - View trend chart → Click "Improve Score"

3. **Pathologist Consultation Flow** (4 min):
   - Bottom nav → Consult → Select Dr. Anjali
   - Choose "Report Explanation" → Select CBC report
   - Add notes → Pick date/time → Book

4. **Profile & Settings Flow** (2 min):
   - Profile → Edit details → View reports
   - Check offers → Family members

## 💡 Key Differentiators

**vs PolicyBazaar for Insurance:**
- SuperLab is for diagnostics, not insurance
- Real-time price comparison
- Instant booking and home collection
- Health score tracking (preventive care)

**vs 1mg/PharmEasy:**
- Focus on diagnostics, not medicines
- SuperScore unique positioning
- Pathologist video consultations
- Transparent lab comparison

**vs Thyrocare/Metropolis Direct:**
- Lab-agnostic aggregator
- Price transparency across all labs
- Second opinion feature
- Health score gamification

## ⚠️ Important Disclaimers

**This is a PROTOTYPE for demonstration purposes:**
- ❌ No real data is stored
- ❌ Payments are simulated
- ❌ OTP is not actually sent
- ❌ Reports are not generated
- ❌ Video calls are not real
- ✅ Use Supabase for production backend
- ✅ Implement proper security measures
- ✅ Obtain necessary healthcare certifications
- ✅ Comply with medical data regulations

**For Production Deployment:**
1. Set up Supabase project
2. Configure authentication
3. Create database schema
4. Set up file storage
5. Integrate real payment gateway
6. Add SMS service
7. Implement video call service
8. Security audit
9. Legal compliance review
10. Beta testing with real users

## 📞 Support

This is a demo application created with Figma Make.

For questions or production implementation guidance:
- Review `/FEATURES.md` for detailed feature list
- Check `/IMPLEMENTATION_NOTES.md` for technical details
- See `/guidelines/Guidelines.md` for design system

## 📄 License

Prototype/Demonstration Project - Educational Use

---

## 🎉 Get Started Now!

**Test Credentials:** Any 10-digit phone number + any 6-digit OTP

**Recommended First Flow:**
1. Tap "Get Started" on splash screen
2. Login with 9876543210 + 123456
3. Click "Complete Blood Count" on home
4. Select "Thyrocare" (lowest price)
5. Book → Payment → Use `HEALTH20`
6. Check SuperScore dashboard
7. Book pathologist consultation

---

**Made with ❤️ using Figma Make**

**Version**: 2.0.0 (SuperLab Rebranding)  
**Status**: Enhanced MVP with Video Consultations  
**Last Updated**: November 1, 2025

**Key Features in v2.0:**
- ✅ Complete rebranding to SuperLab
- ✅ Enhanced pathologist booking with 3 consultation types
- ✅ Doctor filtering and search
- ✅ Improved SuperScore dashboard
- ✅ Better UI/UX with modern design
- ✅ 5-tab bottom navigation
- ✅ Comprehensive health recommendations
- ✅ Family health tracking
- ✅ Mobile-first responsive design
