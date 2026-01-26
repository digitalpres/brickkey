import React from 'react';
import { 
  CheckCircle2, X, ArrowRight, Home, FileText, Camera, Brain, 
  Wrench, Shield, Users, Search, Building2, TrendingUp, FileCheck,
  History, Lightbulb, Star, Lock, Banknote, ChevronRight, Zap,
  Database, Eye, Award, Clock, MapPin, Sparkles, KeyRound
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';

const WhyBrickkey = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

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
              <Link to="/why-brickkey" className="text-blue-600 font-medium transition-colors">Why Brickkey</Link>
              <Link to="/features" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Features</Link>
              <Link to="/ai-assistant" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">AI Assistant</Link>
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
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 mb-6 px-4 py-2">
            Property Intelligence Platform
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Why Brickkey Is <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-red-400">Different</span>
          </h1>
          <p className="text-2xl text-blue-100 mb-4">
            Rightmove and Zoopla help you find properties.
          </p>
          <p className="text-2xl font-semibold text-white mb-8">
            Brickkey helps you <span className="text-blue-400">understand</span> them.
          </p>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-10">
            Buying, selling, improving or insuring a home is one of the biggest decisions people make — 
            yet the information is scattered, incomplete and often misleading. <strong className="text-white">Brickkey exists to change that.</strong>
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Link to="/get-started">
              <Button className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/search">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl">
                Explore Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-red-100 text-red-700 border-0 mb-4">The Challenge</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">The Problem With Property Today</h2>
            <p className="text-xl text-gray-600">When you look at a property online, critical information is missing or hidden</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: TrendingUp, title: 'Sold prices are separate', desc: 'Historical data scattered across different sources' },
              { icon: FileText, title: 'Planning history is hidden', desc: 'Buried in council portals, hard to find' },
              { icon: Zap, title: 'EPCs are PDFs no one reads', desc: 'Energy data locked in unreadable formats' },
              { icon: Wrench, title: 'Renovations are undocumented', desc: 'No record of improvements made' },
              { icon: Shield, title: 'Builder work is unverifiable', desc: "Can't confirm who did what work" },
              { icon: History, title: 'Information disappears', desc: 'Data lost after every transaction' },
            ].map((problem, idx) => (
              <Card key={idx} className="bg-white border-red-100 hover:border-red-200 transition-all hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                    <problem.icon className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{problem.title}</h3>
                  <p className="text-gray-600">{problem.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-2xl font-semibold text-gray-900">
              There is no single place where the <span className="text-red-600">full story</span> of a property lives.
            </p>
          </div>
        </div>
      </section>

      {/* What Brickkey Does */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">What Brickkey Does</h2>
          <p className="text-2xl text-blue-100 mb-4">
            Brickkey creates a <strong className="text-white">digital passport</strong> for every property.
          </p>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            A single, living record that stays with the home — not the owner, not the listing, not the transaction.
          </p>
          <div className="mt-12 flex justify-center">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8 border border-white/20">
              <Database className="w-16 h-16 text-white mx-auto mb-4" />
              <p className="text-lg font-medium">One Property. One Passport. Forever.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="comparison" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 border-0 mb-4">The Difference</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Brickkey Is Better</h2>
            <p className="text-xl text-gray-600">Than Rightmove & Zoopla</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Rightmove & Zoopla */}
            <Card className="border-2 border-gray-200 bg-gray-50">
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-700">Rightmove & Zoopla</h3>
                    <p className="text-gray-500">Traditional Platforms</p>
                  </div>
                </div>
                <ul className="space-y-4">
                  {[
                    'Listing platforms',
                    'Focused on advertising',
                    'Built around transactions',
                    'Information resets every time a property is sold',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <X className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 p-4 bg-gray-200 rounded-xl text-center">
                  <p className="text-gray-600 font-medium">They show what's <span className="text-gray-800">for sale</span>.</p>
                </div>
              </CardContent>
            </Card>

            {/* Brickkey */}
            <Card className="border-2 border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Brickkey</h3>
                    <p className="text-blue-600">Property Intelligence</p>
                  </div>
                </div>
                <ul className="space-y-4">
                  {[
                    'Property intelligence platform',
                    'Built around the property itself',
                    'Focused on truth, history and trust',
                    'Information grows over time',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 p-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-center">
                  <p className="text-white font-medium">Brickkey shows what it <span className="font-bold">really is</span>.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-700 border-0 mb-4">Exclusive Features</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What You Can See on Brickkey</h2>
            <p className="text-xl text-gray-600">That You Can't Anywhere Else</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Complete Property History */}
            <Card className="bg-white hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <FileText className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">Complete Property History</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    'Sold prices (official Land Registry data)',
                    'Planning applications & approvals',
                    'EPC and energy efficiency details',
                    'Insulation upgrades (EWI, loft, etc.)',
                    'Extensions and structural changes',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Verified Renovation Records */}
            <Card className="bg-white hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
                    <Camera className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">Verified Renovation Records</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    'Photos of work done',
                    'Documents, warranties and guarantees',
                    'Uploaded by owners and linked permanently',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* AI Property Insights */}
            <Card className="bg-white hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <Brain className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">AI Property Insights</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    'Clear summaries of complex planning documents',
                    'Estimated value impact of improvements',
                    "What's missing or undocumented",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Trusted Local Professionals */}
            <Card className="bg-white hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center">
                    <Wrench className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">Trusted Local Professionals</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    'Builders, architects, surveyors and trades',
                    'Verified profiles linked to real completed work',
                    'Reviews tied to actual properties — not fake accounts',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Transparent Payments */}
            <Card className="bg-white hover:shadow-xl transition-all md:col-span-2">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center">
                      <Lock className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Transparent Payments</h3>
                      <Badge className="bg-amber-100 text-amber-700 border-0 mt-2">Coming Soon</Badge>
                    </div>
                  </div>
                  <ul className="flex space-x-8">
                    {[
                      'Secure payments for property work',
                      'Milestone-based releases',
                      'Full record stored against the property',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Customers Should Use Brickkey */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 text-purple-700 border-0 mb-4">For Everyone</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Customers Should Use Brickkey</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Homeowners */}
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <Home className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Homeowners</h3>
                <ul className="space-y-3">
                  {[
                    'Keep everything about your home in one place',
                    'Prove work done when selling or refinancing',
                    'Avoid disputes with builders',
                    'Increase trust and value',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/get-started" className="block mt-6">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Get Started as Homeowner
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Buyers */}
            <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <Search className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Buyers</h3>
                <ul className="space-y-3">
                  {[
                    'See the full story before you buy',
                    'No hidden surprises',
                    'Make confident decisions',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/get-started" className="block mt-6">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Get Started as Buyer
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Professionals */}
            <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200 hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mb-6">
                  <Wrench className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Professionals</h3>
                <ul className="space-y-3">
                  {[
                    'Work with better information',
                    'Build verified reputations',
                    'Spend less time chasing documents',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/get-started" className="block mt-6">
                  <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                    Get Started as Professional
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why No One Else Does This */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">Why No One Else Does This</h2>
          <p className="text-3xl font-light text-blue-300 mb-12">Because it's hard.</p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { icon: Database, text: 'Property data is fragmented' },
              { icon: Shield, text: 'Trust is difficult to build' },
              { icon: Clock, text: 'Verification takes time' },
              { icon: TrendingUp, text: 'The value compounds slowly' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur rounded-xl p-6 flex items-center space-x-4">
                <item.icon className="w-8 h-8 text-blue-400" />
                <span className="text-lg">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8">
            <p className="text-xl mb-4">
              Brickkey is <strong>not</strong> a listings business.
            </p>
            <p className="text-2xl font-bold">
              It's <span className="text-yellow-300">property infrastructure</span>.
            </p>
            <p className="text-lg text-blue-200 mt-4">
              This only works when data, owners, professionals and payments are connected — and no one has done that before.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-red-500 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Brickkey in One Sentence</h2>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 mb-10">
            <p className="text-2xl md:text-3xl font-light mb-4">
              Every property has a story.
            </p>
            <p className="text-2xl md:text-3xl font-bold">
              Brickkey tells it — <span className="text-yellow-300">clearly, honestly, and permanently.</span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/get-started">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-6 text-lg rounded-xl shadow-xl">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/search">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-10 py-6 text-lg rounded-xl">
                Explore Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            {/* Brand Column */}
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-red-500 rounded-xl flex items-center justify-center">
                  <KeyRound className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Brickkey</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-sm">
                The UK's most comprehensive property intelligence platform. 
                Make informed decisions with verified data, AI insights, and trusted professionals.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-3">
                <li><Link to="/features" className="text-gray-400 hover:text-white transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
                <li><Link to="/search" className="text-gray-400 hover:text-white transition-colors">Property Search</Link></li>
                <li><Link to="/why-brickkey" className="text-gray-400 hover:text-white transition-colors">Why Brickkey</Link></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">API Access</a></li>
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h3 className="font-bold text-white mb-4">Services</h3>
              <ul className="space-y-3">
                <li><Link to="/find-tradesman" className="text-gray-400 hover:text-white transition-colors">Find a Tradesman</Link></li>
                <li><Link to="/find-agent" className="text-gray-400 hover:text-white transition-colors">Find an Agent</Link></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Property Reports</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">AI Valuations</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Property Passport</a></li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="border-t border-gray-800 pt-8 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="font-bold text-white mb-1">Subscribe to our newsletter</h3>
                <p className="text-gray-400 text-sm">Get the latest property insights and updates delivered to your inbox.</p>
              </div>
              <div className="flex w-full md:w-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 w-full md:w-64"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white font-medium rounded-r-lg transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2026 Brickkey. All rights reserved. Made with love in London.
              </p>
              <div className="flex flex-wrap items-center space-x-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WhyBrickkey;
