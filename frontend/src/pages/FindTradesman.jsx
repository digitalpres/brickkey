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

export default FindTradesman;
