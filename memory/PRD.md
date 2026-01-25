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

### Completed Features (as of December 2025)

#### Pages & Components
- **Home (`/`)** - Landing page with hero, features, how it works, pricing sections
- **Get Started (`/get-started`)** - Multi-step user onboarding with role selection and auth
- **Property Search (`/search`)** - Search properties by address/postcode
- **Property Details (`/property/:id`)** - Comprehensive property information page
- **Property Compare (`/compare`)** - Side-by-side property comparison
- **My Properties (`/my-properties`)** - Homeowner dashboard with:
  - Properties list with verification status
  - Projects management system
  - Costings & Invoices tracking
  - Rental Statements with email feature
  - AI Insights section
  - Documents management
  - Images & Gallery
  - Activity Log
  - Settings
- **Verify Ownership (`/verify-ownership`)** - Property claiming flow with Digital Property Passport
- **Contractor Dashboard (`/contractor`)** - Builder/Contractor dashboard with:
  - **Overview** with stats, enhanced monthly revenue chart with gradient bars, tooltips, and summary stats
  - **My Jobs** with search/filter by property/postcode/client
  - **Milestones** - Payment milestone tracking per project with progress bars and status
  - **Manage Ad** - Ad performance analytics with views, clicks, enquiries, jobs won, services management
  - **Invoices** management with create invoice modal
  - **Messages/Chat** with clients
  - **Reviews** - Client reviews with rating breakdown and individual review cards
  - **Work Gallery** with before/after/progress photos
  - **Earnings** tracking (monthly/yearly)
  - **Settings** for business profile

- **Professional Dashboard (`/professional`)** - Property Professional dashboard with:
  - **Overview** with stats (searches, spending, saved properties, clients won)
  - **Property Searches** - Search history with report type and cost tracking
  - **Billing & Usage** - Subscription plan, usage breakdown, billing history
  - **Data Analysis** - Market trends, area price analysis, property type breakdown
  - **AI Insights** - AI-powered market analysis with query input and insights cards
  - **Compare Properties** - Side-by-side property comparison tool
  - **My Notes** - Personal notes and reports linked to properties
  - **Manage Ad** - Ad performance with services and enquiries
  - **Settings** for professional profile

- **Estate Agent Dashboard (`/agent`)** - Estate Agent dashboard with:
  - **Overview** with stats (listings, active, under offer, sold, views, enquiries)
  - **My Listings** - Property listings with images, status, views, enquiries
  - **Property Searches** - Search history and report downloads
  - **Billing & Usage** - Subscription plan, usage tracking, commission YTD
  - **Data Analysis** - Listing performance, conversion rates, market stats
  - **AI Insights** - AI pricing recommendations, hot lead alerts, market insights
  - **Compare Properties** - Side-by-side listing comparison
  - **My Notes** - Client notes and property observations
  - **Manage Ad** - Ad performance with services and enquiries (viewings, deals)
  - **Settings** for agency profile

- **Buyer Dashboard (`/buyer`)** - Public Property Buyer dashboard with:
  - **Discover** - Property search with AI scores, investment ratings, save/compare buttons
  - **Saved Properties** - Watchlist of favorite properties with quick actions
  - **My Reports** - Purchased reports (Basic £9.99, Standard £29.99, Premium £49.99)
  - **Compare Properties** - Side-by-side comparison with detailed metrics and AI recommendation
  - **AI Advisor** - Ask anything input, property analysis with Pros/Cons, STRONG BUY/BUY verdicts
  - **Affordability Calculator** - Income-based budget calculation, monthly cost breakdown, AI area recommendations
  - **Price Alerts** - Get notified on price changes for saved properties
  - **Settings** - Profile and notification preferences

#### Authentication & Routing
- Frontend-only auth using React Context + localStorage
- **Role-based routing**: Builders redirect to `/contractor`, homeowners to `/my-properties`
- Test credentials available for all user types

### Test Credentials
| User Type | Email | Password |
|-----------|-------|----------|
| Universal | test@brickkey.com | test123 |
| Homeowner | homeowner@brickkey.com | test123 |
| Builder | builder@brickkey.com | test123 |
| Professional | professional@brickkey.com | test123 |
| Agent | agent@brickkey.com | test123 |
| Buyer | buyer@brickkey.com | test123 |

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
    │   │   ├── GetStarted.jsx
    │   │   ├── PropertySearch.jsx
    │   │   ├── PropertyDetails.jsx
    │   │   ├── PropertyCompare.jsx
    │   │   ├── MyProperties.jsx (1100+ lines - needs refactoring)
    │   │   ├── VerifyOwnership.jsx
    │   │   └── ContractorDashboard.jsx (enhanced with Milestones & Reviews)
    │   ├── App.js
    │   └── mock.js
    └── package.json
```

## Known Issues
- **PropertyDetails.jsx** - High risk of blank screen due to complexity (recurring issue)
- **MyProperties.jsx** - Very large monolithic component (1100+ lines), needs refactoring

## Prioritized Backlog

### P0 - Critical
- [ ] Backend Development & Database Integration (MongoDB)
- [ ] Replace all mock data with real API calls

### P1 - High Priority
- [ ] Refactor MyProperties.jsx into smaller components
- [ ] Refactor PropertyDetails.jsx for stability
- [ ] Google Maps Integration (requires user API key)

### P2 - Medium Priority
- [ ] Data ingestion from HM Land Registry, EPC sources
- [ ] ML-based valuation engine
- [ ] AI document verification backend
- [ ] Smart contract generation backend
- [ ] "Download Passport" functionality

### P3 - Future
- [ ] Professional and Agent dedicated dashboards
- [ ] Real payment integration
- [ ] Email notifications
- [ ] Mobile app

## MOCKED Features
- **ALL APIs** - Entire application is frontend-only prototype
- **Authentication** - Uses localStorage, no real auth
- **Data** - All property, job, invoice, milestone, review data is hardcoded
- **Chat** - Messages are mock data, no real-time functionality
- **Payments** - No real payment processing

## Recent Changes
- **December 2025**: 
  - Fixed login redirect - builders now correctly go to `/contractor` dashboard
  - Enhanced Monthly Revenue chart with gradient bars, tooltips, hover states, and summary statistics
  - Added **Milestones tab** with payment milestone tracking per project, progress bars, and status badges
  - Added **Reviews tab** with rating breakdown visualization and individual review cards
  - Added **Manage Ad tab** with:
    - Ad performance metrics (12,847 views, 1,543 clicks, 287 enquiries, 52 jobs won)
    - Performance chart over time
    - Services Offered management with active/inactive toggles
    - Recent Enquiries list with status tracking (New/Replied/Won/Lost)
    - Conversion Funnel visualization (Views → Clicks → Enquiries → Replied → Jobs Won)
  - Added Upcoming Milestone Payments and Recent Reviews sections to Overview
