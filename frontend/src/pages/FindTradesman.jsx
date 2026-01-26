import React, { useState } from 'react';
import { 
  Search, Star, MapPin, Phone, Mail, CheckCircle2, Shield, Award,
  Hammer, Wrench, Paintbrush, Zap, Droplets, Flame, Home, Building2,
  KeyRound, Filter, ChevronDown, Clock, ThumbsUp, Users, ArrowRight
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';

const tradesmen = [
  {
    id: 1,
    name: "Smith & Sons Building",
    specialty: "General Builder",
    icon: Hammer,
    rating: 4.9,
    reviews: 127,
    location: "North London",
    verified: true,
    featured: true,
    yearsExperience: 15,
    completedJobs: 342,
    responseTime: "Within 2 hours",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop",
    services: ["Extensions", "Loft Conversions", "Renovations", "New Builds"],
    description: "Family-run building company with 15+ years experience in residential projects across North London."
  },
  {
    id: 2,
    name: "Premier Electrical Services",
    specialty: "Electrician",
    icon: Zap,
    rating: 4.8,
    reviews: 89,
    location: "Central London",
    verified: true,
    featured: true,
    yearsExperience: 12,
    completedJobs: 520,
    responseTime: "Within 1 hour",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop",
    services: ["Rewiring", "Fuse Boards", "EV Chargers", "Smart Home"],
    description: "NICEIC registered electricians providing commercial and residential electrical services."
  },
  {
    id: 3,
    name: "Aqua Plumbing & Heating",
    specialty: "Plumber",
    icon: Droplets,
    rating: 4.7,
    reviews: 156,
    location: "South London",
    verified: true,
    featured: false,
    yearsExperience: 20,
    completedJobs: 890,
    responseTime: "Within 3 hours",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop",
    services: ["Boiler Installation", "Bathroom Fitting", "Emergency Repairs", "Central Heating"],
    description: "Gas Safe registered plumbers specializing in boiler installations and bathroom renovations."
  },
  {
    id: 4,
    name: "Elite Decorators",
    specialty: "Painter & Decorator",
    icon: Paintbrush,
    rating: 4.9,
    reviews: 203,
    location: "West London",
    verified: true,
    featured: true,
    yearsExperience: 18,
    completedJobs: 670,
    responseTime: "Within 4 hours",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop",
    services: ["Interior Painting", "Exterior Painting", "Wallpapering", "Specialist Finishes"],
    description: "Award-winning decorators known for attention to detail and premium finishes."
  },
  {
    id: 5,
    name: "Heatwave Gas Services",
    specialty: "Gas Engineer",
    icon: Flame,
    rating: 4.6,
    reviews: 94,
    location: "East London",
    verified: true,
    featured: false,
    yearsExperience: 10,
    completedJobs: 410,
    responseTime: "Within 2 hours",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop",
    services: ["Boiler Servicing", "Gas Safety Checks", "Boiler Repairs", "New Installations"],
    description: "Gas Safe registered engineers offering 24/7 emergency callout services."
  },
  {
    id: 6,
    name: "Craftsman Carpentry",
    specialty: "Carpenter",
    icon: Home,
    rating: 4.8,
    reviews: 78,
    location: "Surrey",
    verified: true,
    featured: false,
    yearsExperience: 22,
    completedJobs: 290,
    responseTime: "Within 24 hours",
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=400&h=300&fit=crop",
    services: ["Bespoke Furniture", "Kitchen Fitting", "Flooring", "Staircases"],
    description: "Master craftsman creating bespoke wooden furniture and high-end joinery."
  },
  {
    id: 7,
    name: "ProRoof Solutions",
    specialty: "Roofer",
    icon: Building2,
    rating: 4.7,
    reviews: 112,
    location: "North West London",
    verified: true,
    featured: true,
    yearsExperience: 25,
    completedJobs: 560,
    responseTime: "Within 4 hours",
    image: "https://images.unsplash.com/photo-1632889464566-559050a12bfa?w=400&h=300&fit=crop",
    services: ["Roof Repairs", "New Roofs", "Flat Roofing", "Guttering"],
    description: "Experienced roofing contractors with 25 years in the industry. All work guaranteed."
  },
  {
    id: 8,
    name: "TechFix Handyman",
    specialty: "Handyman",
    icon: Wrench,
    rating: 4.5,
    reviews: 245,
    location: "All London Areas",
    verified: true,
    featured: false,
    yearsExperience: 8,
    completedJobs: 1200,
    responseTime: "Same day",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop",
    services: ["Flat Pack Assembly", "Shelving", "TV Mounting", "General Repairs"],
    description: "Reliable handyman service for all those odd jobs around the home."
  }
];

const specialties = [
  { name: "All Trades", icon: Wrench },
  { name: "Builder", icon: Hammer },
  { name: "Electrician", icon: Zap },
  { name: "Plumber", icon: Droplets },
  { name: "Decorator", icon: Paintbrush },
  { name: "Gas Engineer", icon: Flame },
  { name: "Carpenter", icon: Home },
  { name: "Roofer", icon: Building2 }
];

const FindTradesman = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Trades');

  const filteredTradesmen = tradesmen.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All Trades' || 
                            t.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="min-h-screen bg-gray-50">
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
              <Link to="/ai-assistant" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">AI Assistant</Link>
              <Link to="/find-tradesman" className="text-blue-600 font-medium transition-colors">Find a Tradesman</Link>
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
      <section className="pt-32 pb-12 bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Badge className="bg-white/20 text-white border-0 mb-6 px-4 py-2">
            <Shield className="w-4 h-4 mr-2" />
            Verified Professionals
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Trusted Tradesmen
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Connect with verified builders, electricians, plumbers, and more. 
            All professionals are vetted and their work is documented on Brickkey.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-2 flex items-center space-x-2">
              <Search className="w-5 h-5 text-gray-400 ml-3" />
              <Input
                type="text"
                placeholder="Search by trade, name, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 border-0 bg-transparent text-gray-900 text-lg focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 rounded-xl">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-6 bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center space-x-3 overflow-x-auto pb-2">
            {specialties.map((spec) => (
              <button
                key={spec.name}
                onClick={() => setSelectedSpecialty(spec.name)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedSpecialty === spec.name
                    ? 'bg-amber-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <spec.icon className="w-4 h-4" />
                <span className="font-medium">{spec.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{filteredTradesmen.length} Tradesmen Found</h2>
              <p className="text-gray-600">All verified and reviewed by real customers</p>
            </div>
            <Button variant="outline" className="hidden md:flex">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredTradesmen.map((tradesman) => (
              <Card key={tradesman.id} className={`overflow-hidden hover:shadow-xl transition-all ${tradesman.featured ? 'ring-2 ring-amber-500' : ''}`}>
                <CardContent className="p-0">
                  <div className="flex">
                    {/* Image */}
                    <div className="w-40 h-full relative">
                      <img 
                        src={tradesman.image} 
                        alt={tradesman.name}
                        className="w-full h-full object-cover"
                      />
                      {tradesman.featured && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-amber-500 text-white border-0">
                            <Award className="w-3 h-3 mr-1" />
                            Featured
                          </Badge>
                        </div>
                      )}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="text-lg font-bold text-gray-900">{tradesman.name}</h3>
                            {tradesman.verified && (
                              <CheckCircle2 className="w-5 h-5 text-green-500" />
                            )}
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <tradesman.icon className="w-4 h-4" />
                            <span>{tradesman.specialty}</span>
                            <span>•</span>
                            <MapPin className="w-4 h-4" />
                            <span>{tradesman.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 bg-green-50 px-2 py-1 rounded-lg">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span className="font-bold text-gray-900">{tradesman.rating}</span>
                          <span className="text-gray-500 text-sm">({tradesman.reviews})</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{tradesman.description}</p>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {tradesman.services.slice(0, 3).map((service, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                        {tradesman.services.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{tradesman.services.length - 3} more
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{tradesman.responseTime}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <ThumbsUp className="w-4 h-4" />
                            <span>{tradesman.completedJobs} jobs</span>
                          </div>
                        </div>
                        <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white">
                          Contact
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-amber-500 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Are You a Tradesman?</h2>
          <p className="text-xl text-white/90 mb-8">
            Join Brickkey to showcase your work, build your reputation, and connect with homeowners.
          </p>
          <Link to="/get-started">
            <Button className="bg-white text-amber-600 hover:bg-amber-50 px-8 py-6 text-lg rounded-xl shadow-xl">
              Register as a Tradesman
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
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

export default FindTradesman;
