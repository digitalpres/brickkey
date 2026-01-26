# Brickkey - Property Intelligence Platform

## Original Problem Statement
Build "Brickkey," a comprehensive property intelligence platform designed to be a single source of truth for properties. It aims to empower homeowners, buyers, and professionals by providing historic data, verified renovation records, and AI-driven insights, differentiating itself from listing-focused platforms like Rightmove and Zoopla.

## Core Requirements
- **Digital Property Passport:** Display historical sold prices, planning history, EPC data, and allow homeowners to upload renovation documentation
- **User Roles & Dashboards:** Homeowners, Builders/Contractors, Property Professionals/Estate Agents, and Buyers
- **AI Assistant:** Chat assistant that answers questions about specific properties
- **Search & Discovery:** Property search, tradesman finder, agent finder

## Tech Stack
- **Frontend:** React, Tailwind CSS, Shadcn UI, React Router
- **Backend:** FastAPI (placeholder), MongoDB (not implemented)
- **State Management:** React Context API, localStorage
- **Authentication:** Mocked using React Context and localStorage

---

## What's Been Implemented

### January 2026

#### Pages Created
- [x] `Home.jsx` - Landing page with video background, 42 Primrose Hill showcase with renovation video
- [x] `WhyBrickkey.jsx` - Why choose Brickkey page
- [x] `Features.jsx` - Platform features showcase
- [x] `Pricing.jsx` - Pricing plans for reports, tradesmen, agents
- [x] `PropertySearch.jsx` - Rightmove-style property search with sticky map
- [x] `FindTradesman.jsx` - Tradesman directory
- [x] `FindAgent.jsx` - Estate agent directory
- [x] `GetStarted.jsx` - User onboarding flow for all roles
- [x] `PropertyDetails.jsx` - Individual property details
- [x] `AIAssistant.jsx` - Created (empty, needs content)

#### Dashboards (Mocked)
- [x] `MyProperties.jsx` - Homeowner dashboard
- [x] `ContractorDashboard.jsx` - Builder/Contractor dashboard
- [x] `ProfessionalDashboard.jsx` - Professional dashboard
- [x] `AgentDashboard.jsx` - Estate agent dashboard
- [x] `BuyerDashboard.jsx` - Property buyer dashboard

#### UI/UX Completed
- [x] Consistent navigation bar across all pages
- [x] Comprehensive footer on all main pages
- [x] Value uplift video added to Home page (42 Primrose Hill section)
- [x] Property search redesigned with "Top Value Achievers" theme
- [x] Sticky interactive map on search page

---

## Prioritized Backlog

### P0 - Critical
1. **Populate AI Assistant Page** - Build sections for Buyers, Homeowners, Professionals with chat UI mockups
2. **Backend Development** - FastAPI endpoints, MongoDB integration, authentication
3. **Database Schema Design** - Users, Properties, Renovations, Documents

### P1 - High Priority
1. **Refactor Dashboard Components** - Break down 1000+ line files into smaller modules
2. **Extract Footer Component** - Single reusable `<Footer />` component
3. **Fix GetStarted.jsx Logic** - Simplify brittle user role handling

### P2 - Medium Priority
1. **Google Maps Integration** - Replace OpenStreetMap iframe (requires API key)
2. **Video Background Reliability** - Check hero video loading issues

### Future/Backlog
1. Data ingestion pipelines (HM Land Registry, EPC)
2. AI/ML valuation engine
3. Smart contracts for transactions
4. Download Passport functionality

---

## Test Credentials
| Role | Email | Password | Redirect |
|------|-------|----------|----------|
| Homeowner | homeowner@brickkey.com | test123 | /my-properties |
| Builder | builder@brickkey.com | test123 | /contractor |
| Professional | professional@brickkey.com | test123 | /professional |
| Agent | agent@brickkey.com | test123 | /agent |
| Buyer | buyer@brickkey.com | test123 | /buyer |

---

## Known Issues
- **Property Buyer Login Flow** - Fixed, awaiting user verification
- **GetStarted.jsx Logic** - Complex and fragile, potential for regressions

## Architecture Notes
- Entire app is frontend-only with mocked data
- No real backend or database integration yet
- Authentication via localStorage mock system
