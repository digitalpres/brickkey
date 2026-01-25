# Brickkey - Property Intelligence Platform

## Original Problem Statement
Build "Brickkey," a comprehensive property intelligence platform that:
- Displays historic sold prices, comparable properties, and provides adjusted property valuations
- Empowers homeowners to upload renovation documentation (photos, invoices, contracts) with AI verification
- Implements a unique, permanent "Property Passport ID" for each property
- Features role-based dashboards for Homeowners, Builders/Contractors, Agents, and Professionals

## User Personas
1. **Homeowners** - Document renovations, track property value, build property passport
2. **Builders/Contractors** - Verify work, build trust with clients, grow reputation
3. **Property Professionals** - Access comprehensive property data for valuations
4. **Estate Agents** - Get accurate valuations and verified property information
5. **Buyers** - Purchase one-time detailed property reports

## Core Requirements
- Modern, data-driven landing page inspired by Rightmove/Zoopla
- Property Search and Details pages
- User dashboards based on role (Homeowner, Contractor, etc.)
- Property comparison feature
- Mock authentication system with test credentials
- Digital Property Passport creation

## What's Been Implemented

### Completed Features (as of January 2026)

#### Pages & Components
- **Home (`/`)** - Landing page with hero, features, how it works, pricing sections
  - Added "Why Brickkey" navigation link in header
- **Why Brickkey (`/why-brickkey`)** - Feature page explaining platform differentiation
  - Hero section explaining difference from Rightmove/Zoopla
  - Problem statement section
  - Comparison section
  - Features section (Complete History, Verified Renovations, AI Insights, Trusted Professionals, Transparent Payments)
  - User personas (Homeowners, Buyers, Professionals) with CTAs
  - "Why No One Else Does This" section
  - Final CTA section
- **Get Started (`/get-started`)** - Multi-step user onboarding with role selection and auth
  - Fixed Property Buyer login flow - now correctly shows login form instead of redirecting
  - Button text changed to "Continue to Sign In" for consistency
- **Property Search (`/search`)** - Search properties by address/postcode (public access)
- **Property Details (`/property/:id`)** - Comprehensive property information page
- **Property Compare (`/compare`)** - Side-by-side property comparison
- **My Properties (`/my-properties`)** - Homeowner dashboard with all features
- **Verify Ownership (`/verify-ownership`)** - Property claiming flow with Digital Property Passport
- **Contractor Dashboard (`/contractor`)** - Builder/Contractor dashboard with full features
- **Professional Dashboard (`/professional`)** - Property Professional dashboard
- **Agent Dashboard (`/agent`)** - Estate Agent dashboard
- **Buyer Dashboard (`/buyer`)** - Property Buyer dashboard with:
  - Discover tab with property search
  - Saved Properties
  - My Reports (purchased reports)
  - Compare Properties
  - AI Advisor
  - Affordability Calculator
  - Price Alerts
  - Settings

#### Recent Fixes (January 2026)
- **Property Buyer Login Flow Fixed** - Buyers now correctly see login/signup form when selecting "Property Buyer" on the onboarding page
- **Navigation Updated** - Added "Why Brickkey" link to Home page navigation

### Test Credentials
| User Type | Email | Password | Dashboard |
|-----------|-------|----------|-----------|
| Homeowner | homeowner@brickkey.com | test123 | /my-properties |
| Builder | builder@brickkey.com | test123 | /contractor |
| Professional | professional@brickkey.com | test123 | /professional |
| Agent | agent@brickkey.com | test123 | /agent |
| Buyer | buyer@brickkey.com | test123 | /buyer |

## Technical Architecture

```
/app
├── backend/
│   └── server.py (placeholder)
└── frontend/
    ├── src/
    │   ├── components/ui/ (Shadcn components)
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── WhyBrickkey.jsx (NEW)
    │   │   ├── GetStarted.jsx
    │   │   ├── PropertySearch.jsx
    │   │   ├── PropertyDetails.jsx
    │   │   ├── PropertyCompare.jsx
    │   │   ├── MyProperties.jsx
    │   │   ├── VerifyOwnership.jsx
    │   │   ├── ContractorDashboard.jsx
    │   │   ├── ProfessionalDashboard.jsx
    │   │   ├── AgentDashboard.jsx
    │   │   └── BuyerDashboard.jsx
    │   ├── App.js
    │   └── mock.js
    └── package.json
```

## Prioritized Backlog

### P0 - Critical
- [ ] Backend Development & Database Integration (MongoDB/FastAPI)
- [ ] Replace all mock data with real API calls
- [ ] Real authentication system

### P1 - High Priority
- [ ] Refactor MyProperties.jsx into smaller components (1100+ lines)
- [ ] Refactor other dashboard components
- [ ] Google Maps Integration (requires user API key)

### P2 - Medium Priority
- [ ] Data ingestion from HM Land Registry, EPC sources
- [ ] ML-based valuation engine
- [ ] AI document verification backend
- [ ] Smart contract generation backend
- [ ] "Download Passport" functionality

### P3 - Future
- [ ] Real payment integration
- [ ] Email notifications
- [ ] Mobile app

## MOCKED Features (100% Frontend Prototype)
- **ALL APIs** - Entire application is frontend-only
- **Authentication** - Uses localStorage, no real auth
- **Data** - All property, job, invoice, milestone, review data is hardcoded
- **Chat** - Messages are mock data
- **Payments** - No real payment processing
