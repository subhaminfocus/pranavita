# InviLab - Implementation Notes

## Overview
InviLab is a mobile-first diagnostic aggregator platform that combines transparent lab pricing with a health scoring system similar to CIBIL for credit.

## Current Implementation Status

### ✅ Completed Features (MVP)

1. **Authentication & Onboarding**
   - OTP-based login simulation
   - 3-slide introductory carousel
   - Privacy consent messaging

2. **Home Screen**
   - Search functionality for tests
   - Auto-location detection (simulated)
   - Banner carousel for offers
   - Popular tests grid
   - Top labs near you
   - Quick access to HealthScore

3. **Test Comparison**
   - Multi-lab price comparison
   - Sort by price, rating, distance
   - Lab accreditation badges (NABL, ISO)
   - Lowest price highlighting
   - TAT and home collection info
   - Discount indicators

4. **Booking Flow**
   - Patient information form
   - Date picker with calendar
   - Time slot selection
   - Address for home collection
   - Booking summary

5. **Payment Screen**
   - Multiple payment methods (UPI, Card, Net Banking)
   - Coupon code application
   - Dynamic discount calculation
   - Payment success animation
   - Simulated Razorpay integration

6. **My Bookings/Reports**
   - Tabs for upcoming and completed tests
   - Booking status tracking
   - Report download simulation
   - Rating system for labs
   - Second opinion request

7. **HealthScore Dashboard**
   - Circular score indicator (0-900 scale)
   - Animated progress visualization
   - 6-month trend graph
   - Tier-based benefits display
   - Key health metrics tracking
   - Family member score aggregation
   - Discount offers linked to score

8. **Profile Screen**
   - User information display
   - Quick stats (score, tests, family)
   - Premium upgrade CTA
   - Menu with all app sections
   - Support and privacy links

9. **Second Opinion Module**
   - File upload interface
   - Specialty selection
   - Doctor profiles
   - Fee calculation
   - Turnaround time display
   - Request confirmation

10. **Lab Portal Preview**
    - Dashboard with key metrics
    - Booking management
    - Report upload interface
    - Analytics preview
    - Quick actions menu

### Design System

**Colors:**
- Primary: #2F80ED (Blue)
- Accent: #00BFA6 (Green)
- Background: #F5F7FA
- White: #FFFFFF

**Components:**
- Rounded corners (16-24px)
- Soft shadows
- Gradient headers
- Lucide icons
- Shadcn/ui components

**Typography:**
- Default system typography from globals.css
- No custom font sizes unless specified
- Medium weight for headings
- Normal weight for body text

## HealthScore Algorithm (Simplified)

```typescript
Score = (
  Blood Sugar * 0.20 +
  Cholesterol * 0.15 +
  Hemoglobin * 0.15 +
  Thyroid * 0.10 +
  Vitamin D * 0.10 +
  Age Factor * 0.30
) * 9 // Scaled to 900
```

### Tier Structure:
- Excellent (850-900): 20% discount
- Good (700-849): 10% discount
- Fair (550-699): Free consultation
- Poor (<550): 50% off recheck tests

## Monetization Model

1. **Commission per booking**: ₹30-100 per test
2. **Premium subscription**: ₹99/month for analytics
3. **Sponsored lab placements**: Paid search rankings
4. **Corporate packages**: B2B wellness programs
5. **Second opinion fees**: 20-40% platform cut
6. **Anonymized data insights**: For insurers

## Data Architecture (For Backend Implementation)

### Tables Needed:
- `users` - User accounts and authentication
- `profiles` - User profile information
- `family_members` - Family member relationships
- `labs` - Lab information and accreditation
- `tests` - Test catalog with base prices
- `lab_tests` - Junction table for lab-specific pricing
- `bookings` - Test bookings with status
- `reports` - Lab reports (file storage)
- `health_scores` - Historical health score data
- `health_metrics` - Individual metric values
- `payments` - Payment transactions
- `coupons` - Discount codes and offers
- `second_opinions` - Doctor consultation requests
- `ratings` - Lab and service ratings

### Storage Buckets:
- `reports` - PDF reports
- `second_opinion_uploads` - User uploaded files
- `profile_images` - User avatars

### External Integrations Needed:
- **Razorpay**: Payment processing
- **Twilio**: OTP SMS sending
- **Google Maps API**: Location and distance
- **AWS S3/Supabase Storage**: File storage
- **SendGrid**: Email notifications

## Future Enhancements

### Phase 2:
- AI health insights and recommendations
- Predictive analytics for health trends
- Corporate dashboard for companies
- Insurance integration
- Doctor consultation booking
- Medicine delivery integration

### Phase 3:
- Wearable device integration
- Real-time health monitoring
- Telemedicine features
- Health coach chatbot
- Gamification for health goals
- Social sharing of achievements

## Security & Compliance

**Important Notes:**
- This is a prototype - NOT production ready
- HIPAA compliance required for real medical data
- Data encryption needed for all PHI
- User consent and privacy critical
- Regular security audits required
- Backup and disaster recovery essential

## Testing Requirements

Before production:
1. Load testing for concurrent users
2. Payment gateway testing
3. File upload/download testing
4. Mobile responsiveness verification
5. Cross-browser compatibility
6. Accessibility (WCAG 2.1)
7. Security penetration testing
8. GDPR/privacy compliance audit

## Performance Optimization

Recommended improvements:
- Image lazy loading
- Code splitting by route
- Service worker for offline mode
- CDN for static assets
- Database query optimization
- Caching strategy (Redis)
- API rate limiting

## Browser Support

Target browsers:
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+
- Mobile Safari iOS 14+
- Chrome Android 90+

## Accessibility

Current features:
- Semantic HTML
- ARIA labels needed
- Keyboard navigation needed
- Screen reader testing needed
- Color contrast (passes WCAG AA)

## License & Legal

Required documents:
- Terms of Service
- Privacy Policy
- Medical Disclaimer
- Cookie Policy
- Lab Partnership Agreement
- Doctor Consultation Terms
- Data Processing Agreement

## Contact & Support

For implementation support:
- Technical: Not a real product
- Business: Not a real product
- This is a prototype/demo only

---

**Version**: 1.0.0  
**Last Updated**: October 31, 2025  
**Status**: Prototype/MVP Demo
