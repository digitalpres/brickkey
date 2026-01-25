import React, { useState } from 'react';
import { 
  Search, Star, MapPin, Phone, Mail, CheckCircle2, Shield, Award,
  Building2, Home, Users, KeyRound, Filter, ChevronDown, Clock, 
  ThumbsUp, ArrowRight, TrendingUp, Briefcase, Globe, MessageSquare
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';

const agents = [
  {
    id: 1,
    name: "Sarah Mitchell",
    agency: "Premier Estates",
    rating: 4.9,
    reviews: 156,
    location: "Kensington & Chelsea",
    verified: true,
    featured: true,
    yearsExperience: 12,
    propertiesSold: 342,
    avgSaleTime: "28 days",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    specialties: ["Luxury Homes", "Period Properties", "Investment"],
    description: "Award-winning agent specializing in prime Central London properties with over £500M in sales.",
    soldLastYear: 48,
    avgAskingPrice: "102%"
  },
  {
    id: 2,
    name: "James Thompson",
    agency: "London & Country",
    rating: 4.8,
    reviews: 203,
    location: "Richmond & Kingston",
    verified: true,
    featured: true,
    yearsExperience: 15,
    propertiesSold: 520,
    avgSaleTime: "32 days",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    specialties: ["Family Homes", "New Builds", "Relocations"],
    description: "Trusted local expert helping families find their perfect home in South West London.",
    soldLastYear: 62,
    avgAskingPrice: "99%"
  },
  {
    id: 3,
    name: "Emma Watson",
    agency: "Urban Living",
    rating: 4.7,
    reviews: 89,
    location: "Shoreditch & Hackney",
    verified: true,
    featured: false,
    yearsExperience: 8,
    propertiesSold: 215,
    avgSaleTime: "21 days",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    specialties: ["First-Time Buyers", "Flats", "Rentals"],
    description: "Passionate about helping young professionals find their first home in trendy East London.",
    soldLastYear: 38,
    avgAskingPrice: "98%"
  },
  {
    id: 4,
    name: "Michael Chen",
    agency: "Mayfair Properties",
    rating: 4.9,
    reviews: 178,
    location: "Mayfair & Belgravia",
    verified: true,
    featured: true,
    yearsExperience: 18,
    propertiesSold: 420,
    avgSaleTime: "45 days",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    specialties: ["Ultra Prime", "International Buyers", "Investments"],
    description: "Specialist in ultra-prime properties with extensive international client network.",
    soldLastYear: 24,
    avgAskingPrice: "97%"
  },
  {
    id: 5,
    name: "Sophie Brown",
    agency: "Family Homes UK",
    rating: 4.6,
    reviews: 312,
    location: "Hampstead & Highgate",
    verified: true,
    featured: false,
    yearsExperience: 10,
    propertiesSold: 380,
    avgSaleTime: "35 days",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop",
    specialties: ["Period Homes", "Schools Focus", "Upsizers"],
    description: "Helping growing families find the perfect home near outstanding schools.",
    soldLastYear: 52,
    avgAskingPrice: "100%"
  },
  {
    id: 6,
    name: "David Williams",
    agency: "City Living Estates",
    rating: 4.8,
    reviews: 145,
    location: "Canary Wharf & Docklands",
    verified: true,
    featured: false,
    yearsExperience: 9,
    propertiesSold: 290,
    avgSaleTime: "18 days",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    specialties: ["New Builds", "Buy-to-Let", "Corporate Relocations"],
    description: "Expert in new developments and investment properties in London's financial district.",
    soldLastYear: 45,
    avgAskingPrice: "98%"
  },
  {
    id: 7,
    name: "Charlotte Davies",
    agency: "Heritage Homes",
    rating: 4.7,
    reviews: 98,
    location: "Greenwich & Blackheath",
    verified: true,
    featured: true,
    yearsExperience: 14,
    propertiesSold: 340,
    avgSaleTime: "30 days",
    image: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&h=400&fit=crop",
    specialties: ["Listed Buildings", "Conservation Areas", "Character Homes"],
    description: "Specialist in heritage properties and homes within conservation areas.",
    soldLastYear: 36,
    avgAskingPrice: "101%"
  },
  {
    id: 8,
    name: "Oliver Scott",
    agency: "Prime London",
    rating: 4.5,
    reviews: 267,
    location: "Fulham & Chelsea",
    verified: true,
    featured: false,
    yearsExperience: 7,
    propertiesSold: 195,
    avgSaleTime: "25 days",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    specialties: ["Young Professionals", "Lateral Moves", "Downsizers"],
    description: "Dynamic agent focused on providing exceptional service to discerning clients.",
    soldLastYear: 41,
    avgAskingPrice: "99%"
  }
];

const areas = [
  { name: "All Areas", icon: Globe },
  { name: "Central London", icon: Building2 },
  { name: "North London", icon: MapPin },
  { name: "South London", icon: MapPin },
  { name: "East London", icon: MapPin },
  { name: "West London", icon: MapPin }
];

const FindAgent = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('All Areas');

  const filteredAgents = agents.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         a.agency.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         a.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesArea = selectedArea === 'All Areas' || 
                       a.location.toLowerCase().includes(selectedArea.toLowerCase().replace(' london', ''));
    return matchesSearch && matchesArea;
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
              <Link to="/find-tradesman" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Find a Tradesman</Link>
              <Link to="/find-agent" className="text-blue-600 font-medium transition-colors">Find an Agent</Link>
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
      <section className="pt-32 pb-12 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Badge className="bg-white/20 text-white border-0 mb-6 px-4 py-2">
            <Award className="w-4 h-4 mr-2" />
            Top-Rated Agents
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Perfect Estate Agent
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Connect with verified, top-performing estate agents in your area. 
            View their track record, reviews, and properties sold.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-2 flex items-center space-x-2">
              <Search className="w-5 h-5 text-gray-400 ml-3" />
              <Input
                type="text"
                placeholder="Search by agent name, agency, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 border-0 bg-transparent text-gray-900 text-lg focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 rounded-xl">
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
            {areas.map((area) => (
              <button
                key={area.name}
                onClick={() => setSelectedArea(area.name)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedArea === area.name
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <area.icon className="w-4 h-4" />
                <span className="font-medium">{area.name}</span>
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
              <h2 className="text-2xl font-bold text-gray-900">{filteredAgents.length} Agents Found</h2>
              <p className="text-gray-600">Verified professionals with proven track records</p>
            </div>
            <Button variant="outline" className="hidden md:flex">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredAgents.map((agent) => (
              <Card key={agent.id} className={`overflow-hidden hover:shadow-xl transition-all ${agent.featured ? 'ring-2 ring-blue-500' : ''}`}>
                <CardContent className="p-0">
                  <div className="flex">
                    {/* Image */}
                    <div className="w-40 relative">
                      <img 
                        src={agent.image} 
                        alt={agent.name}
                        className="w-full h-full object-cover"
                      />
                      {agent.featured && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-blue-600 text-white border-0">
                            <Award className="w-3 h-3 mr-1" />
                            Top Agent
                          </Badge>
                        </div>
                      )}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="text-lg font-bold text-gray-900">{agent.name}</h3>
                            {agent.verified && (
                              <CheckCircle2 className="w-5 h-5 text-blue-500" />
                            )}
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Briefcase className="w-4 h-4" />
                            <span>{agent.agency}</span>
                            <span>•</span>
                            <MapPin className="w-4 h-4" />
                            <span>{agent.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 bg-blue-50 px-2 py-1 rounded-lg">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span className="font-bold text-gray-900">{agent.rating}</span>
                          <span className="text-gray-500 text-sm">({agent.reviews})</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{agent.description}</p>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {agent.specialties.map((specialty, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2 mb-3 p-2 bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <div className="text-lg font-bold text-gray-900">{agent.soldLastYear}</div>
                          <div className="text-xs text-gray-500">Sold/Year</div>
                        </div>
                        <div className="text-center border-x border-gray-200">
                          <div className="text-lg font-bold text-gray-900">{agent.avgSaleTime}</div>
                          <div className="text-xs text-gray-500">Avg. Time</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">{agent.avgAskingPrice}</div>
                          <div className="text-xs text-gray-500">Asking Price</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Users className="w-4 h-4" />
                          <span>{agent.yearsExperience} years experience</span>
                        </div>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          Contact
                          <MessageSquare className="w-4 h-4 ml-1" />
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
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Are You an Estate Agent?</h2>
          <p className="text-xl text-white/90 mb-8">
            Join Brickkey to showcase your listings, build your reputation, and connect with qualified buyers.
          </p>
          <Link to="/get-started">
            <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl shadow-xl">
              Register as an Agent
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

export default FindAgent;
