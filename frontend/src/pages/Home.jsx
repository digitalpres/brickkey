import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, Home, Calculator, FileCheck, Hammer, FileText, ChevronRight, MapPin, Building2, Sparkles, BarChart3, ArrowUpRight, CheckCircle2, Zap, Database, Brain, LineChart, Shield, Upload, Camera, FileSignature, ShieldCheck, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { featuredProperties, features, howItWorks, pricingPlans, stats } from '../mock';
import { useAuth } from '../context/AuthContext';

const iconMap = {
  Upload,
  ShieldCheck,
  Users,
  TrendingUp,
  Home,
  Calculator,
  FileCheck,
  Hammer,
  FileText
};

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [scrollY, setScrollY] = useState(0);
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    // Navigate to search page - open for everyone
    navigate('/search');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/90 backdrop-blur-xl shadow-sm' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_3d4a1e1b-9065-4daa-8435-ea7c470b2878/artifacts/a21qal8t_Brickkey%20Logo.webp" 
                alt="Brickkey Logo" 
                className="h-16 w-auto"
              />
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/why-brickkey" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Why Brickkey</Link>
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

      {/* Hero Section - Modern SaaS Style with Video */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40"
            poster="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80"
          >
            <source src="https://cdn.coverr.co/videos/coverr-modern-residential-building-5012/1080p.mp4" type="video/mp4" />
            <source src="https://player.vimeo.com/external/371433846.sd.mp4?s=236a2c4b8f29f1c3b4d9e7e9e6e8f6d0e8f6e8f6&profile_id=165" type="video/mp4" />
          </video>
          
          {/* Video Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-blue-50/90 to-red-50/90" />
        </div>
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%235B9BD5' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <Badge className="bg-blue-100 text-blue-700 border-0 px-4 py-2">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Property Intelligence
              </Badge>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                The Digital Passport
                <span className="block bg-gradient-to-r from-blue-600 to-red-500 bg-clip-text text-transparent">
                  for Property
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Every property has a story. Brickkey tells it.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="relative">
                <div className="bg-white rounded-2xl shadow-xl p-2 flex items-center space-x-2 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <Search className="w-5 h-5 text-gray-400 ml-3" />
                  <Input
                    type="text"
                    placeholder="Enter postcode or address..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 border-0 bg-transparent text-lg focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                  <Button 
                    type="submit"
                    size="lg" 
                    className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white px-8 rounded-xl shadow-lg"
                  >
                    Search Property
                    <ArrowUpRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </form>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">2.4M+</div>
                  <div className="text-sm text-gray-600">Properties</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">96.8%</div>
                  <div className="text-sm text-gray-600">Accuracy</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">18M+</div>
                  <div className="text-sm text-gray-600">Transactions</div>
                </div>
              </div>
            </div>

            {/* Right Side - Map Pin Video Design */}
            <div className="relative flex items-center justify-center">
              {/* Main Container */}
              <div className="relative">
                
                {/* Glowing Background Effect */}
                <div className="absolute inset-0 blur-3xl opacity-30">
                  <div className="w-80 h-96 bg-gradient-to-b from-blue-500 via-red-500 to-transparent rounded-full" />
                </div>

                {/* Map Pin Shape */}
                <div className="relative">
                  {/* Pin Head - Video Container */}
                  <div className="relative w-72 h-72 md:w-80 md:h-80">
                    {/* Outer Ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-600 via-purple-500 to-red-500 p-1.5 shadow-2xl">
                      {/* Inner Video Circle */}
                      <div className="w-full h-full rounded-full overflow-hidden bg-white">
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover scale-125"
                        >
                          <source src="https://customer-assets.emergentagent.com/job_proppassport/artifacts/k2uy1znh_602616_Cities_City_3840x2160.mp4" type="video/mp4" />
                        </video>
                        
                        {/* Video Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-full" />
                        
                        {/* Center Text on Video */}
                        <div className="absolute inset-0 flex flex-col items-center justify-end pb-12">
                          <p className="text-white/80 text-xs font-medium tracking-wider uppercase">Discover</p>
                          <h3 className="text-white text-xl md:text-2xl font-bold text-center leading-tight px-8">
                            Not Every Property
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-red-300">
                              Is The Same
                            </span>
                          </h3>
                        </div>
                      </div>
                    </div>
                    
                    {/* Pin Pointer */}
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                      <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-t-[35px] border-l-transparent border-r-transparent border-t-gradient-to-b from-red-500 to-red-600" 
                           style={{ borderTopColor: '#8B5CF6' }} />
                      {/* Pin Shadow */}
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-black/20 rounded-full blur-sm" />
                    </div>
                  </div>
                </div>

                {/* Primrose Hill Property Card - Info Popup Style */}
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 translate-x-2/3 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-float">
                  {/* Card Header with gradient */}
                  <div className="bg-gradient-to-r from-blue-600 to-red-500 px-4 py-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-white" />
                        <span className="text-white font-semibold text-sm">Featured Property</span>
                      </div>
                      <Badge className="bg-white/20 text-white border-0 text-xs">Live</Badge>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-4">
                    <h4 className="text-lg font-bold text-gray-900">42 Primrose Hill</h4>
                    <p className="text-gray-500 text-sm mb-3">London NW3 3AB</p>
                    
                    <div className="bg-gradient-to-br from-blue-50 to-red-50 rounded-xl p-3 mb-3">
                      <div className="text-xs text-gray-500">AI Estimated Value</div>
                      <div className="text-2xl font-bold text-gray-900">£1,450,000</div>
                      <div className="flex items-center space-x-1 text-green-600 mt-1">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-sm font-semibold">+£200k (16%)</span>
                      </div>
                    </div>

                    {/* Mini Stats Row */}
                    <div className="flex items-center justify-between text-center">
                      <div className="flex-1">
                        <div className="text-lg font-bold text-gray-900">96.8%</div>
                        <div className="text-xs text-gray-500">Confidence</div>
                      </div>
                      <div className="w-px h-8 bg-gray-200" />
                      <div className="flex-1">
                        <div className="text-lg font-bold text-gray-900">24</div>
                        <div className="text-xs text-gray-500">Comparables</div>
                      </div>
                      <div className="w-px h-8 bg-gray-200" />
                      <div className="flex-1">
                        <div className="text-lg font-bold text-gray-900">A</div>
                        <div className="text-xs text-gray-500">EPC</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Connector Line to Pin */}
                  <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2">
                    <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-gray-300" />
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -left-8 top-8 bg-white rounded-xl shadow-lg p-2.5 border border-gray-100 animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900">AI Powered</div>
                      <div className="text-xs text-gray-500">Smart Insights</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -left-4 bottom-16 bg-white rounded-xl shadow-lg p-2.5 border border-gray-100 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900">Verified</div>
                      <div className="text-xs text-gray-500">Data Sources</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Document Your Renovations Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-white/10 text-white border-white/20 px-4 py-2">
              <Hammer className="w-4 h-4 mr-2" />
              Increase Your Property Value
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Document Your Renovations,
              <span className="block bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
                Increase Your Property Value
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Upload renovation photos, invoices, and contracts. Get AI-verified documentation with builder 
              confirmation to prove your property improvements and maximise your selling price.
            </p>
          </div>

          {/* Property Valuation Uplift Examples */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Property 1 */}
            <Link to="/property/1" className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all group cursor-pointer">
              <div className="relative mb-4 overflow-hidden rounded-xl">
                <img 
                  src="https://images.unsplash.com/photo-1764416166529-99edb0e405a6?w=400&h=250&fit=crop" 
                  alt="Victorian Townhouse Kitchen Extension"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">
                  <Badge className="bg-green-500 text-white border-0">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +£85,000
                  </Badge>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Kitchen & Extension</h3>
              <p className="text-gray-400 text-sm mb-4">27 Richmond Avenue, London SW15</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Before Renovation</span>
                  <span className="text-white font-semibold">£650,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Renovation Cost</span>
                  <span className="text-blue-400 font-semibold">£45,000</span>
                </div>
                <div className="h-px bg-white/20" />
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Current Value</span>
                  <span className="text-green-400 font-bold text-lg">£735,000</span>
                </div>
                <div className="bg-green-500/20 rounded-lg p-3 text-center">
                  <span className="text-green-400 font-bold">+13% Value Uplift</span>
                  <span className="text-gray-400 text-sm block">ROI: 89%</span>
                </div>
              </div>
            </Link>

            {/* Property 2 */}
            <Link to="/property/2" className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all group cursor-pointer">
              <div className="relative mb-4 overflow-hidden rounded-xl">
                <img 
                  src="https://images.unsplash.com/photo-1768383236419-f04e76739f3c?w=400&h=250&fit=crop" 
                  alt="British Semi-Detached Loft Conversion"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">
                  <Badge className="bg-green-500 text-white border-0">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +£120,000
                  </Badge>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Loft Conversion + 2 Bathrooms</h3>
              <p className="text-gray-400 text-sm mb-4">14 Maple Street, Manchester M20</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Before Renovation</span>
                  <span className="text-white font-semibold">£425,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Renovation Cost</span>
                  <span className="text-blue-400 font-semibold">£68,000</span>
                </div>
                <div className="h-px bg-white/20" />
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Current Value</span>
                  <span className="text-green-400 font-bold text-lg">£545,000</span>
                </div>
                <div className="bg-green-500/20 rounded-lg p-3 text-center">
                  <span className="text-green-400 font-bold">+28% Value Uplift</span>
                  <span className="text-gray-400 text-sm block">ROI: 76%</span>
                </div>
              </div>
            </Link>

            {/* Property 3 */}
            <Link to="/property/3" className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all group cursor-pointer">
              <div className="relative mb-4 overflow-hidden rounded-xl">
                <img 
                  src="https://images.unsplash.com/photo-1768225325330-de3c979ab24b?w=400&h=250&fit=crop" 
                  alt="English Cottage Full Renovation"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">
                  <Badge className="bg-green-500 text-white border-0">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +£195,000
                  </Badge>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Complete Home Transformation</h3>
              <p className="text-gray-400 text-sm mb-4">8 Oak Gardens, Bristol BS8</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Before Renovation</span>
                  <span className="text-white font-semibold">£580,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Renovation Cost</span>
                  <span className="text-blue-400 font-semibold">£125,000</span>
                </div>
                <div className="h-px bg-white/20" />
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Current Value</span>
                  <span className="text-green-400 font-bold text-lg">£775,000</span>
                </div>
                <div className="bg-green-500/20 rounded-lg p-3 text-center">
                  <span className="text-green-400 font-bold">+34% Value Uplift</span>
                  <span className="text-gray-400 text-sm block">ROI: 56%</span>
                </div>
              </div>
            </Link>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-to-r from-blue-500 to-red-500 hover:from-blue-600 hover:to-red-600 text-white px-8 py-6 text-lg rounded-xl shadow-2xl">
              Start Documenting Your Renovations
              <ArrowUpRight className="ml-2 w-5 h-5" />
            </Button>
            <p className="text-gray-400 mt-4 text-sm">Free to get started • AI-verified documentation</p>
          </div>
        </div>
      </section>

      {/* Main Feature - Upload & Verification */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-0">
              <Upload className="w-4 h-4 mr-2" />
              Core Feature
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Your Property Improvement Portfolio
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Document every renovation, extension, and improvement. Build a verified record that proves your property's enhanced value and gets you better selling prices.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left - Upload Interface Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-red-50 rounded-3xl p-8 border-2 border-gray-200">
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Upload Your Improvements</h3>
                  
                  {/* Upload Areas */}
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-blue-300 rounded-xl p-6 bg-blue-50/50 hover:bg-blue-50 transition-colors cursor-pointer group">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Camera className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">Upload Photos</div>
                          <div className="text-sm text-gray-600">Before & after renovation images</div>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-blue-600" />
                      </div>
                    </div>

                    <div className="border-2 border-dashed border-red-300 rounded-xl p-6 bg-red-50/50 hover:bg-red-50 transition-colors cursor-pointer group">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <FileSignature className="w-6 h-6 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">Upload Invoices</div>
                          <div className="text-sm text-gray-600">Builder invoices & receipts</div>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-red-600" />
                      </div>
                    </div>

                    <div className="border-2 border-dashed border-blue-300 rounded-xl p-6 bg-blue-50/50 hover:bg-blue-50 transition-colors cursor-pointer group">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">Upload Contracts</div>
                          <div className="text-sm text-gray-600">Building contracts & agreements</div>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-blue-600" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                    <div className="flex items-center space-x-2 text-green-700">
                      <ShieldCheck className="w-5 h-5" />
                      <span className="font-semibold">AI-Verified & Builder-Confirmed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - How It Works */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <span className="text-xl font-bold text-blue-600">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Upload Your Documentation</h3>
                  <p className="text-gray-600">
                    Take photos of your completed renovations, upload builder invoices, contracts, and receipts. 
                    Our AI instantly analyses and extracts key details like costs, dates, and work descriptions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                  <span className="text-xl font-bold text-red-600">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">AI Document Verification</h3>
                  <p className="text-gray-600">
                    Our advanced AI checks invoice authenticity, validates building company details, cross-references 
                    costs with market rates, and flags any inconsistencies to prevent fake documentation.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <span className="text-xl font-bold text-blue-600">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Builder Confirmation</h3>
                  <p className="text-gray-600">
                    Your builder receives a verification request to confirm the work and costs. Two-party 
                    verification ensures complete authenticity and builds trust with future buyers.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <span className="text-xl font-bold text-green-600">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Instant Value Increase</h3>
                  <p className="text-gray-600">
                    Verified improvements automatically update your property valuation. See real-time impact 
                    on your property value and get better offers when you sell.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-white">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Verified Authenticity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  AI verification + builder confirmation = bulletproof documentation that buyers trust completely.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-red-100 bg-gradient-to-br from-red-50 to-white">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-red-600" />
                </div>
                <CardTitle>Maximise Selling Price</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Prove every penny spent on improvements. Verified renovations can increase property value by up to 20%.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-100 bg-gradient-to-br from-green-50 to-white">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <FileCheck className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Complete Transparency</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Track every improvement cost. Share verified records with estate agents and buyers with confidence.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-red-100 text-red-700 border-0 text-base px-4 py-2">
              Platform Features
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Everything You Need to Know
            </h2>
            <p className="text-2xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive property intelligence powered by advanced AI and machine learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <Card 
                  key={feature.id} 
                  className="border-2 border-gray-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group cursor-pointer bg-gradient-to-br from-white to-gray-50"
                >
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-red-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-7 h-7 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-gray-600">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-0 text-base px-4 py-2">
              Simple Process
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              How Brickkey Works
            </h2>
            <p className="text-2xl text-gray-600 max-w-2xl mx-auto">
              Get comprehensive property insights in four simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={item.step} className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-red-500 text-white text-2xl font-bold mb-6 shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
                {index < howItWorks.length - 1 && (
                  <ArrowUpRight className="hidden md:block absolute top-8 -right-4 w-8 h-8 text-blue-300 rotate-[30deg]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Technology Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 via-slate-900 to-red-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white border-0 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 mr-2" />
                Advanced Technology
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Built on Cutting-Edge AI
              </h2>
              <p className="text-lg text-white/90 mb-8">
                Our platform uses advanced machine learning models trained on millions of property 
                transactions to deliver accurate valuations and insights.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Zap, title: 'Real-Time Processing', desc: 'Instant analysis of millions of data points' },
                  { icon: Database, title: 'Comprehensive Data', desc: '18M+ transactions and growing daily' },
                  { icon: Shield, title: 'RICS Compliant', desc: 'Professional-grade accuracy and reliability' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-white/80">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Model Accuracy</span>
                    <span className="text-2xl font-bold">96.8%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-400 to-emerald-400 h-3 rounded-full" style={{ width: '96.8%' }} />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Planning Predictions</span>
                    <span className="text-2xl font-bold">94.2%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3">
                    <div className="bg-gradient-to-r from-blue-400 to-indigo-400 h-3 rounded-full" style={{ width: '94.2%' }} />
                  </div>

                  <div className="pt-6 border-t border-white/20">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-3xl font-bold mb-1">12K+</div>
                        <div className="text-white/80 text-sm">Daily Analyses</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold mb-1">2.4M+</div>
                        <div className="text-white/80 text-sm">Properties</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-0">
              Flexible Pricing
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Start free, upgrade as you grow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.id}
                className={`relative ${
                  plan.featured 
                    ? 'border-2 border-blue-500 shadow-2xl scale-105 bg-white' 
                    : 'border-2 border-gray-200 bg-white'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-600 to-red-500 text-white border-0 px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-600 ml-2">/ {plan.period}</span>
                    )}
                  </div>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button 
                    className={`w-full ${
                      plan.featured 
                        ? 'bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 shadow-lg' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    } text-white`}
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-slate-700 to-red-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Exploring UK Properties Today
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Join thousands of property professionals, investors, and homeowners using Brickkey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 shadow-xl">
              Get Started Free
              <ArrowUpRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 shadow-xl">
              Schedule Demo
            </Button>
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
                  <Building2 className="w-6 h-6 text-white" />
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

export default HomePage;
