import React, { useState } from 'react';
import { 
  Brain, MessageSquare, Search, Home, Wrench, FileText, Shield, 
  CheckCircle2, AlertTriangle, Lightbulb, ArrowRight, ChevronRight,
  Building2, TrendingUp, FileCheck, Eye, Lock, Zap, Database,
  HelpCircle, User, Briefcase, KeyRound, Sparkles, Bot, Send,
  X, MinusCircle, PlusCircle
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { useAuth } from '../context/AuthContext';

const AIAssistant = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [activeTab, setActiveTab] = useState('buyers');

  const buyerQuestions = [
    { q: "Has this property been extended?", icon: Home },
    { q: "Is the loft conversion approved?", icon: FileCheck },
    { q: "What planning risks exist?", icon: AlertTriangle },
    { q: "What work was done and when?", icon: Wrench }
  ];

  const homeownerQuestions = [
    { q: "What documents am I missing?", icon: FileText },
    { q: "Will this extension add value?", icon: TrendingUp },
    { q: "Is my EPC holding me back?", icon: Zap },
    { q: "What should I do before selling?", icon: CheckCircle2 }
  ];

  const professionalQuestions = [
    { q: "Summarise planning history", icon: FileText },
    { q: "Highlight risks", icon: AlertTriangle },
    { q: "Create a valuation note", icon: TrendingUp },
    { q: "What should I verify?", icon: Search }
  ];

  const howItWorks = [
    {
      step: 1,
      title: "Select a Property",
      description: "Navigate to any property with a Brickkey Passport",
      icon: Building2
    },
    {
      step: 2,
      title: "Ask Your Question",
      description: "Click the AI button and ask in plain English",
      icon: MessageSquare
    },
    {
      step: 3,
      title: "Get Instant Answers",
      description: "Receive clear, sourced responses with confidence levels",
      icon: Brain
    },
    {
      step: 4,
      title: "Take Action",
      description: "Use insights to make informed decisions",
      icon: CheckCircle2
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_3d4a1e1b-9065-4daa-8435-ea7c470b2878/artifacts/a21qal8t_Brickkey%20Logo.webp" 
                alt="Brickkey Logo" 
                className="h-12 w-auto"
              />
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/why-brickkey" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Why Brickkey</Link>
              <Link to="/features" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Features</Link>
              <Link to="/ai-assistant" className="text-blue-600 font-medium transition-colors">AI Assistant</Link>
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
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 mb-6 px-4 py-2">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Property Intelligence
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Ask Anything About
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  Any Property
                </span>
              </h1>
              <p className="text-xl text-purple-100 mb-8">
                Our AI assistant is always tied to a specific Property Passport. 
                Get instant, sourced answers about planning history, renovations, 
                risks, and value — all in plain English.
              </p>
              <div className="flex items-center space-x-4">
                <Link to="/search">
                  <Button className="bg-white text-purple-900 hover:bg-purple-50 px-8 py-6 text-lg rounded-xl">
                    Try It Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl"
                  onClick={() => setChatOpen(true)}
                >
                  See Demo
                </Button>
              </div>
            </div>

            {/* Demo Chat Interface */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Brickkey AI</p>
                      <p className="text-purple-200 text-sm">Property: 42 Victoria Street, SW1</p>
                    </div>
                  </div>
                </div>
                
                {/* Chat Messages */}
                <div className="p-6 space-y-4 bg-gray-50 h-80">
                  <div className="flex justify-end">
                    <div className="bg-purple-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-xs">
                      Has this property been extended?
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-sm">
                      <p className="text-gray-800 mb-3">Yes, this property has been extended:</p>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li className="flex items-start">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span><strong>Rear extension</strong> (2019) - Planning approved</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span><strong>Loft conversion</strong> (2021) - Permitted development</span>
                        </li>
                      </ul>
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center text-xs text-gray-500">
                          <Shield className="w-3 h-3 mr-1 text-green-500" />
                          <span>High confidence • Sources: Planning Portal, Owner Documents</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  <div className="flex items-center space-x-2">
                    <Input 
                      placeholder="Ask about this property..." 
                      className="flex-1 border-gray-300"
                    />
                    <Button className="bg-purple-600 hover:bg-purple-700">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Principle Section */}
      <section className="py-16 bg-purple-50 border-y border-purple-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center space-x-3 bg-white rounded-full px-6 py-3 shadow-md mb-6">
            <Lock className="w-5 h-5 text-purple-600" />
            <span className="font-semibold text-gray-900">Critical Design Principle</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            The AI Never Answers in General
          </h2>
          <p className="text-xl text-gray-600">
            Every response is <span className="font-semibold text-purple-600">tied to a specific Property Passport</span>. 
            This ensures accuracy, traceability, and trust. No generic advice — only property-specific intelligence.
          </p>
        </div>
      </section>

      {/* What AI Does Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="bg-purple-100 text-purple-700 border-0 mb-4">For Everyone</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Can You Ask?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Different questions for different needs. Our AI adapts to your role.
            </p>
          </div>

          {/* User Type Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 rounded-xl p-1 inline-flex">
              {[
                { id: 'buyers', label: 'Buyers', icon: Search },
                { id: 'homeowners', label: 'Homeowners', icon: Home },
                { id: 'professionals', label: 'Professionals', icon: Briefcase }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.id 
                      ? 'bg-white shadow-md text-purple-600' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Questions */}
            <Card className="border-2 border-purple-100">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <HelpCircle className="w-5 h-5 mr-2 text-purple-600" />
                  Example Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {(activeTab === 'buyers' ? buyerQuestions : 
                  activeTab === 'homeowners' ? homeownerQuestions : 
                  professionalQuestions).map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors cursor-pointer">
                    <div className="w-10 h-10 bg-purple-200 rounded-lg flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-purple-700" />
                    </div>
                    <span className="text-gray-800 font-medium">"{item.q}"</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI Response Style */}
            <Card className="border-2 border-green-100">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <Bot className="w-5 h-5 mr-2 text-green-600" />
                  AI Response Style
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeTab === 'buyers' && (
                  <>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Plain English explanations</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Bullet points for clarity</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Clear sources cited</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Confidence level shown</span>
                    </div>
                  </>
                )}
                {activeTab === 'homeowners' && (
                  <>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Suggests actionable steps</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Explains value impact</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Never gives legal advice</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Always transparent</span>
                    </div>
                  </>
                )}
                {activeTab === 'professionals' && (
                  <>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Structured summaries</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Risk highlights</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Exportable notes</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">Verification checklists</span>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 border-0 mb-4">Simple Process</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get property insights in four simple steps
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-16 left-1/2 transform -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full" />
            
            <div className="grid md:grid-cols-4 gap-8">
              {howItWorks.map((item, idx) => (
                <div key={idx} className="relative text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg mb-6 relative z-10">
                    <item.icon className="w-10 h-10" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                      <span className="text-sm font-bold text-purple-600">{item.step}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Behind the Scenes Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-white/20 text-white border-0 mb-4">Under the Hood</Badge>
            <h2 className="text-4xl font-bold mb-4">How the AI Works</h2>
            <p className="text-xl text-purple-200 max-w-2xl mx-auto">
              Transparent about our technology and its limitations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Inputs */}
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader>
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-white text-xl">Data Inputs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Official data (Land Registry, EPC, Planning)",
                  "Owner-uploaded documents",
                  "Images & certificates",
                  "Property attributes (size, age, area)"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <PlusCircle className="w-4 h-4 text-green-400" />
                    <span className="text-purple-100 text-sm">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI Functions */}
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-white text-xl">AI Functions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Document summarisation",
                  "Risk flagging",
                  "Data gap detection",
                  "Scenario estimation (non-binding)"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-100 text-sm">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Limitations */}
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader>
                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-white text-xl">What It Does NOT Do</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "No legal decisions",
                  "No final valuations",
                  "No financial advice",
                  "No guessing without sources"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <MinusCircle className="w-4 h-4 text-red-400" />
                    <span className="text-purple-100 text-sm">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl p-8 md:p-12 border-2 border-purple-100">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-2xl mb-6">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Built on Trust</h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Every AI response includes source citations, confidence levels, and clear disclaimers. 
                We believe transparency is the foundation of trust in property intelligence.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700 font-medium">Source Citations</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700 font-medium">Confidence Levels</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700 font-medium">Clear Disclaimers</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700 font-medium">No Hallucinations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Ask Your First Question?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Search for a property and start exploring with AI-powered insights
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/search">
              <Button className="bg-white text-purple-600 hover:bg-purple-50 px-10 py-6 text-lg rounded-xl shadow-xl">
                Search Properties
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/get-started">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-10 py-6 text-lg rounded-xl">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-red-500 rounded-xl flex items-center justify-center">
                  <KeyRound className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Brickkey</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-sm">
                The UK's most comprehensive property intelligence platform.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-3">
                <li><Link to="/features" className="text-gray-400 hover:text-white transition-colors">Features</Link></li>
                <li><Link to="/ai-assistant" className="text-gray-400 hover:text-white transition-colors">AI Assistant</Link></li>
                <li><Link to="/pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Services</h3>
              <ul className="space-y-3">
                <li><Link to="/find-tradesman" className="text-gray-400 hover:text-white transition-colors">Find a Tradesman</Link></li>
                <li><Link to="/find-agent" className="text-gray-400 hover:text-white transition-colors">Find an Agent</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm text-center">
              © 2026 Brickkey. All rights reserved. Made with love in London.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Demo Chat Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50"
      >
        {chatOpen ? (
          <X className="w-7 h-7 text-white" />
        ) : (
          <MessageSquare className="w-7 h-7 text-white" />
        )}
      </button>

      {/* Demo Chat Panel */}
      {chatOpen && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 animate-in slide-in-from-bottom-4">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bot className="w-8 h-8 text-white" />
                <div>
                  <p className="text-white font-semibold">Brickkey AI Demo</p>
                  <p className="text-purple-200 text-xs">Try asking a question</p>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="p-4 h-64 overflow-y-auto bg-gray-50">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-purple-600" />
              </div>
              <div className="bg-white rounded-2xl px-4 py-3 shadow-sm">
                <p className="text-gray-800 text-sm">
                  Hi! I'm Brickkey AI. Select a property from our search page, and I'll answer any questions about its history, planning, and value.
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <Input 
                placeholder="Search a property first..." 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="flex-1 border-gray-300"
              />
              <Link to="/search">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Search className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
