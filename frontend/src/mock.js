// Mock data for Brickkey landing page

export const featuredProperties = [
  {
    id: 1,
    address: "42 Primrose Hill, London NW3 3AB",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    lastSoldPrice: 1250000,
    lastSoldDate: "2023-08-15",
    estimatedValue: 1450000,
    propertyType: "Terraced House",
    bedrooms: 4,
    bathrooms: 2
  },
  {
    id: 2,
    address: "18 Kensington Gardens, London W2 4BH",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    lastSoldPrice: 2100000,
    lastSoldDate: "2022-11-20",
    estimatedValue: 2350000,
    propertyType: "Semi-Detached",
    bedrooms: 5,
    bathrooms: 3
  },
  {
    id: 3,
    address: "7 Richmond Terrace, Brighton BN1 4EF",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    lastSoldPrice: 485000,
    lastSoldDate: "2024-01-10",
    estimatedValue: 520000,
    propertyType: "Flat",
    bedrooms: 2,
    bathrooms: 1
  }
];

export const features = [
  {
    id: 1,
    title: "Document Renovations",
    description: "Upload photos, invoices, and contracts for all your property improvements. Our AI extracts and validates all details automatically.",
    icon: "Upload"
  },
  {
    id: 2,
    title: "AI Verification",
    description: "Advanced AI checks document authenticity, validates costs against market rates, and flags any inconsistencies or fake documentation.",
    icon: "ShieldCheck"
  },
  {
    id: 3,
    title: "Builder Confirmation",
    description: "Two-party verification system where builders confirm work and costs, creating bulletproof documentation that buyers trust.",
    icon: "Users"
  },
  {
    id: 4,
    title: "Historic Sold Prices",
    description: "Access complete transaction history with interactive timelines, maps, and detailed price trends for any UK property.",
    icon: "TrendingUp"
  },
  {
    id: 5,
    title: "Smart Comparables",
    description: "AI-powered comparable property analysis with automated selection, radius filters, and intelligent adjustments.",
    icon: "Home"
  },
  {
    id: 6,
    title: "AI Valuation Engine",
    description: "Get instant property valuations using advanced ML models, comparable sales data, and your verified improvements.",
    icon: "Calculator"
  }
];

export const howItWorks = [
  {
    step: 1,
    title: "Search Your Property",
    description: "Enter any UK address or postcode to unlock comprehensive property intelligence."
  },
  {
    step: 2,
    title: "View Complete History",
    description: "Access sold prices, planning history, EPC data, and comparable properties instantly."
  },
  {
    step: 3,
    title: "Get AI Valuation",
    description: "Our ML models analyze thousands of data points to provide accurate valuations."
  },
  {
    step: 4,
    title: "Plan Your Future",
    description: "Upload drawings, calculate renovation uplifts, and predict planning success."
  }
];

export const pricingPlans = [
  {
    id: 1,
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Perfect for exploring property data",
    features: [
      "5 property searches per month",
      "Basic sold price history",
      "Simple valuation estimates",
      "Community support"
    ],
    cta: "Get Started",
    featured: false
  },
  {
    id: 2,
    name: "Professional",
    price: "£29",
    period: "per month",
    description: "For serious property investors",
    features: [
      "Unlimited property searches",
      "Full historic data & timelines",
      "AI-powered valuations",
      "Comparable property analysis",
      "Planning success predictions",
      "Works uplift calculator",
      "Priority support"
    ],
    cta: "Start Free Trial",
    featured: true
  },
  {
    id: 3,
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For estate agents & property firms",
    features: [
      "Everything in Professional",
      "API access",
      "Bulk property analysis",
      "White-label options",
      "Custom integrations",
      "Dedicated account manager",
      "SLA guarantee"
    ],
    cta: "Contact Sales",
    featured: false
  }
];

export const stats = [
  { label: "Properties Analyzed", value: "2.4M+" },
  { label: "Transactions Tracked", value: "18M+" },
  { label: "Valuation Accuracy", value: "96.8%" },
  { label: "Planning Predictions", value: "12K+" }
];
