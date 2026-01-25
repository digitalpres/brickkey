import React, { useState } from 'react';
import { 
  Check, X, ArrowRight, KeyRound, FileText, Search, Users, Building2,
  Sparkles, Shield, Star, Zap, Award, TrendingUp, Clock, MessageSquare,
  Camera, Brain, Home, Wrench, Crown, Rocket, BadgeCheck
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';

const Pricing = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [billingCycle, setBillingCycle] = useState('monthly');

  const reportPlans = [
    {
      name: "Basic Report",
      price: "£9.99",
      description: "Essential property information for quick decisions",
      icon: FileText,
      color: "gray",
      features: [
        "Current estimated value",
        "Last 3 sold prices",
        "Property type & size",
        "Basic EPC rating",
        "Local area overview"
      ],
      notIncluded: [
        "Full price history",
        "Planning applications",
        "Renovation records",
        "AI insights"
      ]
    },
    {
      name: "Standard Report",
      price: "£29.99",
      description: "Comprehensive data for informed buyers",
      icon: Search,
      color: "blue",
      popular: true,
      features: [
        "Everything in Basic",
        "Full price history (20+ years)",
        "All planning applications",
        "Complete EPC details",
        "Comparable properties analysis",
        "Flood risk assessment",
        "Crime statistics"
      ],
      notIncluded: [
        "Renovation records",
        "AI valuation insights"
      ]
    },
    {
      name: "Premium Report",
      price: "£49.99",
      description: "Complete intelligence with AI insights",
      icon: Crown,
      color: "purple",
      features: [
        "Everything in Standard",
        "Verified renovation records",
        "AI-powered valuation",
        "Investment potential score",
        "Predicted value growth",
        "Builder verification status",
        "Document downloads",
        "Priority support"
      ],
      notIncluded: []
    }
  ];

  const tradesmanPlans = [
    {
      name: "Free Listing",
      price: "FREE",
      period: "forever",
      description: "Get discovered by homeowners",
      icon: Wrench,
      color: "green",
      features: [
        "Basic profile listing",
        "Up to 5 photos",
        "Customer reviews",
        "Contact form",
        "Search visibility"
      ],
      notIncluded: [
        "Featured placement",
        "Verification badge",
        "Analytics dashboard",
        "Priority support"
      ],
      cta: "Create Free Profile"
    },
    {
      name: "Pro Tradesman",
      price: "£29",
      period: "month",
      description: "Stand out and win more jobs",
      icon: BadgeCheck,
      color: "blue",
      popular: true,
      features: [
        "Everything in Free",
        "Verified badge",
        "Unlimited photos",
        "Featured in searches",
        "Job analytics dashboard",
        "Quote management",
        "Customer messaging",
        "Profile insights"
      ],
      notIncluded: [
        "Top placement",
        "Lead generation"
      ],
      cta: "Start Pro Trial"
    },
    {
      name: "Premium Tradesman",
      price: "£79",
      period: "month",
      description: "Maximum visibility & leads",
      icon: Rocket,
      color: "purple",
      features: [
        "Everything in Pro",
        "Top search placement",
        "Lead generation alerts",
        "Instant quote requests",
        "Priority support",
        "Marketing tools",
        "Branded profile page",
        "API access"
      ],
      notIncluded: [],
      cta: "Go Premium"
    }
  ];

  const agentPlans = [
    {
      name: "Free Agent",
      price: "FREE",
      period: "forever",
      description: "Start building your presence",
      icon: Users,
      color: "green",
      features: [
        "Agent profile page",
        "Up to 10 listings",
        "Customer reviews",
        "Contact details",
        "Basic analytics"
      ],
      notIncluded: [
        "Verified badge",
        "Featured placement",
        "Advanced analytics",
        "Lead tracking"
      ],
      cta: "Create Free Profile"
    },
    {
      name: "Pro Agent",
      price: "£49",
      period: "month",
      description: "Professional tools for serious agents",
      icon: Award,
      color: "blue",
      popular: true,
      features: [
        "Everything in Free",
        "Verified agent badge",
        "Unlimited listings",
        "Featured in searches",
        "Performance analytics",
        "Lead tracking",
        "Instant valuations",
        "Customer CRM"
      ],
      notIncluded: [
        "Top placement",
        "White-label reports"
      ],
      cta: "Start Pro Trial"
    },
    {
      name: "Agency",
      price: "£199",
      period: "month",
      description: "For teams and agencies",
      icon: Building2,
      color: "purple",
      features: [
        "Everything in Pro",
        "Up to 10 team members",
        "Agency branding",
        "Top search placement",
        "White-label reports",
        "API access",
        "Dedicated support",
        "Custom integrations"
      ],
      notIncluded: [],
      cta: "Contact Sales"
    }
  ];

  const PricingCard = ({ plan, type }) => {
    const colorClasses = {
      gray: { bg: "bg-gray-50", border: "border-gray-200", badge: "bg-gray-100 text-gray-700", icon: "from-gray-500 to-gray-600" },
      green: { bg: "bg-green-50", border: "border-green-200", badge: "bg-green-100 text-green-700", icon: "from-green-500 to-green-600" },
      blue: { bg: "bg-blue-50", border: "border-blue-200", badge: "bg-blue-100 text-blue-700", icon: "from-blue-500 to-blue-600" },
      purple: { bg: "bg-purple-50", border: "border-purple-200", badge: "bg-purple-100 text-purple-700", icon: "from-purple-500 to-purple-600" }
    };
    const colors = colorClasses[plan.color];

    return (
      <Card className={`relative ${plan.popular ? 'ring-2 ring-blue-500 shadow-xl scale-105' : 'border-2'} ${colors.border} ${colors.bg}`}>
        {plan.popular && (
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-blue-600 text-white border-0 px-4 py-1">
              <Star className="w-3 h-3 mr-1 fill-white" />
              Most Popular
            </Badge>
          </div>
        )}
        <CardHeader className="text-center pb-4">
          <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${colors.icon} flex items-center justify-center`}>
            <plan.icon className="w-7 h-7 text-white" />
          </div>
          <CardTitle className="text-xl">{plan.name}</CardTitle>
          <div className="mt-4">
            <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
            {plan.period && <span className="text-gray-500 ml-1">/{plan.period}</span>}
          </div>
          <CardDescription className="mt-2">{plan.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 mb-6">
            {plan.features.map((feature, idx) => (
              <li key={idx} className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm">{feature}</span>
              </li>
            ))}
            {plan.notIncluded?.map((feature, idx) => (
              <li key={idx} className="flex items-start opacity-50">
                <X className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-gray-500 text-sm">{feature}</span>
              </li>
            ))}
          </ul>
          <Link to="/get-started">
            <Button 
              className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-white hover:bg-gray-50 text-gray-900 border border-gray-300'}`}
            >
              {plan.cta || (type === 'report' ? 'Buy Report' : 'Get Started')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-red-500 rounded-xl flex items-center justify-center">
                <KeyRound className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-red-500 bg-clip-text text-transparent">
                Brickkey
              </span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/why-brickkey" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Why Brickkey</Link>
              <Link to="/features" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Features</Link>
              <Link to="/find-tradesman" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Find a Tradesman</Link>
              <Link to="/find-agent" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Find an Agent</Link>
              <Link to="/pricing" className="text-blue-600 font-medium transition-colors">Pricing</Link>
              <Link to="/search">
                <Button variant="outline" className="border-gray-300">Search Properties</Button>
              </Link>
              {isAuthenticated ? (
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white shadow-lg"
                  onClick={() => {
                    switch (user?.userType) {
                      case 'buyer': navigate('/buyer'); break;
                      case 'homeowner': navigate('/my-properties'); break;
                      case 'builder': navigate('/contractor'); break;
                      case 'professional': navigate('/professional'); break;
                      case 'agent': navigate('/agent'); break;
                      default: navigate('/my-properties');
                    }
                  }}
                >
                  My Dashboard
                </Button>
              ) : (
                <Link to="/get-started">
                  <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white shadow-lg">Get Started</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-6 px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            Simple, Transparent Pricing
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Choose the Right Plan for You
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Whether you're buying a report, listing as a tradesman, or growing your agency - 
            we have flexible plans to fit your needs.
          </p>
        </div>
      </section>

      {/* Property Reports Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="bg-blue-100 text-blue-700 border-0 mb-4">
              <FileText className="w-4 h-4 mr-2" />
              Property Reports
            </Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">One-Time Property Reports</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get instant access to comprehensive property intelligence. No subscription required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {reportPlans.map((plan, idx) => (
              <PricingCard key={idx} plan={plan} type="report" />
            ))}
          </div>
        </div>
      </section>

      {/* Tradesman Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="bg-amber-100 text-amber-700 border-0 mb-4">
              <Wrench className="w-4 h-4 mr-2" />
              For Tradesmen
            </Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Tradesman Marketing Plans</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get discovered by homeowners looking for trusted professionals. 
              <span className="font-semibold text-green-600"> Start free and upgrade as you grow.</span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tradesmanPlans.map((plan, idx) => (
              <PricingCard key={idx} plan={plan} type="tradesman" />
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-6 py-3 rounded-full">
              <Shield className="w-5 h-5" />
              <span className="font-medium">Free listing includes full profile visibility in search results</span>
            </div>
          </div>
        </div>
      </section>

      {/* Agent Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="bg-indigo-100 text-indigo-700 border-0 mb-4">
              <Users className="w-4 h-4 mr-2" />
              For Estate Agents
            </Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Estate Agent Plans</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Build your reputation and connect with qualified buyers. 
              <span className="font-semibold text-green-600"> Free to get started.</span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {agentPlans.map((plan, idx) => (
              <PricingCard key={idx} plan={plan} type="agent" />
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-6 py-3 rounded-full">
              <Shield className="w-5 h-5" />
              <span className="font-medium">Free listing includes up to 10 property listings</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "How long do property reports last?",
                a: "Property reports are yours forever once purchased. You can download and access them anytime from your account."
              },
              {
                q: "Can I upgrade my tradesman plan later?",
                a: "Yes! You can upgrade from Free to Pro or Premium at any time. Your profile and reviews will be preserved."
              },
              {
                q: "Is there a contract for the Pro plans?",
                a: "No long-term contracts. All paid plans are month-to-month and you can cancel anytime."
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, debit cards, and PayPal for your convenience."
              },
              {
                q: "Do free listings really appear in search?",
                a: "Absolutely! Free listings appear in all search results. Pro and Premium get priority placement at the top."
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-red-500 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Join thousands of homeowners, tradesmen, and agents already using Brickkey
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/get-started">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-6 text-lg rounded-xl shadow-xl">
                Create Free Account
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/search">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-10 py-6 text-lg rounded-xl">
                Search Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-red-500 rounded-lg flex items-center justify-center">
                <KeyRound className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Brickkey</span>
              <span className="text-gray-400">© 2026 All rights reserved.</span>
            </div>
            <div className="flex space-x-8">
              <Link to="/why-brickkey" className="text-gray-400 hover:text-white transition-colors">Why Brickkey</Link>
              <Link to="/features" className="text-gray-400 hover:text-white transition-colors">Features</Link>
              <Link to="/find-tradesman" className="text-gray-400 hover:text-white transition-colors">Tradesmen</Link>
              <Link to="/find-agent" className="text-gray-400 hover:text-white transition-colors">Agents</Link>
              <Link to="/pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Pricing;
