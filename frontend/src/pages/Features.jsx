import React from 'react';
import { 
  Upload, ShieldCheck, Users, TrendingUp, Home, Calculator,
  FileText, Camera, Brain, Wrench, Lock, Database, Zap, Shield,
  CheckCircle2, ArrowRight, Sparkles, BarChart3, Search, Clock,
  FileCheck, Building2, MapPin, LineChart, Award, Eye, KeyRound,
  ChevronRight, Globe, Layers, Target, PieChart
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';

const Features = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const coreFeatures = [
    {
      icon: Upload,
      title: "Document Renovations",
      description: "Upload photos, invoices, and contracts for all your property improvements. Our AI extracts and validates all details automatically.",
      color: "blue",
      benefits: ["Before & after photos", "Invoice scanning", "Contract storage", "Automatic categorization"]
    },
    {
      icon: ShieldCheck,
      title: "AI Verification",
      description: "Advanced AI checks document authenticity, validates costs against market rates, and flags any inconsistencies or fake documentation.",
      color: "green",
      benefits: ["Fraud detection", "Cost validation", "Authenticity checks", "Real-time verification"]
    },
    {
      icon: Users,
      title: "Builder Confirmation",
      description: "Two-party verification system where builders confirm work and costs, creating bulletproof documentation that buyers trust.",
      color: "purple",
      benefits: ["Builder verification", "Work confirmation", "Trust building", "Dispute prevention"]
    },
    {
      icon: TrendingUp,
      title: "Historic Sold Prices",
      description: "Access complete transaction history with interactive timelines, maps, and detailed price trends for any UK property.",
      color: "red",
      benefits: ["Land Registry data", "Price history", "Market trends", "Area comparisons"]
    },
    {
      icon: Home,
      title: "Smart Comparables",
      description: "AI-powered comparable property analysis with automated selection, radius filters, and intelligent adjustments.",
      color: "amber",
      benefits: ["Automated matching", "Radius filters", "Smart adjustments", "Visual comparisons"]
    },
    {
      icon: Calculator,
      title: "AI Valuation Engine",
      description: "Get instant property valuations using advanced ML models, comparable sales data, and your verified improvements.",
      color: "indigo",
      benefits: ["ML-powered", "96.8% accuracy", "Instant results", "Confidence scores"]
    }
  ];

  const additionalFeatures = [
    {
      icon: FileText,
      title: "Planning History",
      description: "Complete planning application records with AI-summarized outcomes and success predictions.",
      stat: "94%",
      statLabel: "Prediction accuracy"
    },
    {
      icon: Zap,
      title: "EPC Data",
      description: "Energy performance certificates with improvement recommendations and cost savings estimates.",
      stat: "£2.4k",
      statLabel: "Avg. yearly savings"
    },
    {
      icon: MapPin,
      title: "Location Intelligence",
      description: "Crime rates, school ratings, transport links, and local amenities all in one place.",
      stat: "50+",
      statLabel: "Data points"
    },
    {
      icon: LineChart,
      title: "Market Analytics",
      description: "Real-time market trends, price forecasts, and investment opportunity scoring.",
      stat: "12k+",
      statLabel: "Daily updates"
    },
    {
      icon: FileCheck,
      title: "Property Passport",
      description: "A permanent digital record that stays with the property forever, building trust and value.",
      stat: "2.4M+",
      statLabel: "Properties"
    },
    {
      icon: Brain,
      title: "AI Insights",
      description: "Personalized recommendations, market alerts, and investment advice powered by AI.",
      stat: "24/7",
      statLabel: "Monitoring"
    }
  ];

  const colorClasses = {
    blue: { bg: "bg-blue-100", icon: "text-blue-600", gradient: "from-blue-500 to-blue-600" },
    green: { bg: "bg-green-100", icon: "text-green-600", gradient: "from-green-500 to-green-600" },
    purple: { bg: "bg-purple-100", icon: "text-purple-600", gradient: "from-purple-500 to-purple-600" },
    red: { bg: "bg-red-100", icon: "text-red-600", gradient: "from-red-500 to-red-600" },
    amber: { bg: "bg-amber-100", icon: "text-amber-600", gradient: "from-amber-500 to-amber-600" },
    indigo: { bg: "bg-indigo-100", icon: "text-indigo-600", gradient: "from-indigo-500 to-indigo-600" }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation - Same as Home page */}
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
              <Link to="/features" className="text-blue-600 font-medium transition-colors">Features</Link>
              <Link to="/find-tradesman" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Find a Tradesman</Link>
              <Link to="/find-agent" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Find an Agent</Link>
              <Link to="/pricing" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Pricing</Link>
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
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative">
          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 mb-6 px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            Powerful Platform Features
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Everything You Need for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-red-400">
              Property Intelligence
            </span>
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-10">
            From document verification to AI-powered valuations, Brickkey provides the most comprehensive 
            property intelligence platform in the UK. Discover how our features work together to give you 
            complete confidence in every property decision.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Link to="/get-started">
              <Button className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/search">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl">
                Try Property Search
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "2.4M+", label: "Properties Indexed" },
              { value: "96.8%", label: "Valuation Accuracy" },
              { value: "18M+", label: "Transactions Analyzed" },
              { value: "12K+", label: "Daily Analyses" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 border-0 mb-4">Core Features</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">The Foundation of Property Intelligence</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Six powerful features that work together to give you complete property transparency
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreFeatures.map((feature, idx) => {
              const colors = colorClasses[feature.color];
              return (
                <Card key={idx} className="bg-white hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-blue-200 group">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${colors.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base text-gray-600">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, bidx) => (
                        <li key={bidx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle2 className={`w-4 h-4 mr-2 ${colors.icon}`} />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-700 border-0 mb-4">How It Works</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple Process, Powerful Results</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get comprehensive property insights in just four easy steps
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-24 left-1/2 transform -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 rounded-full" />
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: 1, icon: Search, title: "Search Property", desc: "Enter any UK address or postcode", color: "blue" },
                { step: 2, icon: Database, title: "View History", desc: "Access complete property records", color: "purple" },
                { step: 3, icon: Brain, title: "Get AI Insights", desc: "ML-powered valuations & analysis", color: "red" },
                { step: 4, icon: Target, title: "Make Decisions", desc: "Confident, data-driven choices", color: "green" }
              ].map((item, idx) => (
                <div key={idx} className="relative text-center">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-${item.color}-500 to-${item.color}-600 text-white shadow-lg mb-6 relative z-10`}>
                    <item.icon className="w-10 h-10" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                      <span className="text-sm font-bold text-gray-900">{item.step}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-white/20 text-white border-0 mb-4">More Features</Badge>
            <h2 className="text-4xl font-bold mb-4">Everything Else You Need</h2>
            <p className="text-xl text-blue-200 max-w-2xl mx-auto">
              Comprehensive tools and data to support every property decision
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">{feature.stat}</div>
                    <div className="text-xs text-blue-300">{feature.statLabel}</div>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-blue-200 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-purple-100 text-purple-700 border-0 mb-4">Advanced Technology</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Built on Cutting-Edge AI & Machine Learning
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our platform uses advanced machine learning models trained on millions of property 
                transactions to deliver accurate valuations, predictions, and insights that you can trust.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Zap, title: "Real-Time Processing", desc: "Instant analysis of millions of data points" },
                  { icon: Database, title: "Comprehensive Data", desc: "18M+ transactions and growing daily" },
                  { icon: Shield, title: "RICS Compliant", desc: "Professional-grade accuracy and reliability" },
                  { icon: Globe, title: "UK-Wide Coverage", desc: "Every property in England & Wales" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 border-2 border-purple-100">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Model Accuracy</span>
                    <span className="text-2xl font-bold text-gray-900">96.8%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full" style={{ width: '96.8%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Planning Predictions</span>
                    <span className="text-2xl font-bold text-gray-900">94.2%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-blue-400 to-indigo-500 h-3 rounded-full" style={{ width: '94.2%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Document Verification</span>
                    <span className="text-2xl font-bold text-gray-900">99.1%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-purple-400 to-purple-500 h-3 rounded-full" style={{ width: '99.1%' }} />
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">12K+</div>
                      <div className="text-sm text-gray-600">Daily Analyses</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">2.4M+</div>
                      <div className="text-sm text-gray-600">Properties</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-amber-100 text-amber-700 border-0 mb-4">For Everyone</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Features for Every User</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Whether you're buying, selling, or improving - we've got you covered
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Home, title: "Homeowners", desc: "Document improvements, track value, build your property passport", color: "blue", link: "/get-started" },
              { icon: Search, title: "Buyers", desc: "Research properties, compare options, make confident decisions", color: "green", link: "/get-started" },
              { icon: Wrench, title: "Builders", desc: "Verify work, build reputation, connect with homeowners", color: "amber", link: "/get-started" },
              { icon: Building2, title: "Professionals", desc: "Access data, analytics, and tools for valuations", color: "purple", link: "/get-started" }
            ].map((item, idx) => (
              <Card key={idx} className={`bg-gradient-to-br from-${item.color}-50 to-${item.color}-100 border-${item.color}-200 hover:shadow-xl transition-all group`}>
                <CardContent className="p-6">
                  <div className={`w-14 h-14 bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                  <Link to={item.link}>
                    <Button variant="outline" className="w-full group-hover:bg-white">
                      Get Started
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-red-500 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience Property Intelligence?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Join thousands of homeowners, buyers, and professionals already using Brickkey
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/get-started">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-6 text-lg rounded-xl shadow-xl">
                Get Started Free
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

export default Features;
