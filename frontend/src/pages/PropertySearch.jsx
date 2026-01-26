import React, { useState } from 'react';
import { 
  Search, MapPin, Filter, Home, Bed, Bath, TrendingUp, ChevronRight, 
  SlidersHorizontal, Heart, ChevronDown, Map, Grid, List, Bell, Share2,
  Phone, Mail, Building2, Car, Trees, ArrowUpDown, X, KeyRound,
  Star, CheckCircle2, ExternalLink, Maximize2, Award, Hammer, BarChart3
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Link, useNavigate } from 'react-router-dom';
import { featuredProperties } from '../mock';
import { useAuth } from '../context/AuthContext';

// Extended properties for more results
const allProperties = [
  ...featuredProperties,
  {
    id: 4,
    address: "45 Kensington Gardens, London W8 4QP",
    passportId: "BK-2024-004",
    estimatedValue: 2150000,
    lastSoldPrice: 1850000,
    lastSoldDate: "2019-05-20",
    propertyType: "Townhouse",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 3200,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    featured: true,
    agent: "Premier Estates"
  },
  {
    id: 5,
    address: "12 Chelsea Embankment, London SW3 4LG",
    passportId: "BK-2024-005",
    estimatedValue: 4500000,
    lastSoldPrice: 3900000,
    lastSoldDate: "2018-11-15",
    propertyType: "Penthouse",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    featured: false,
    agent: "Luxury Homes UK"
  },
  {
    id: 6,
    address: "89 Notting Hill Gate, London W11 3JZ",
    passportId: "BK-2024-006",
    estimatedValue: 1350000,
    lastSoldPrice: 1180000,
    lastSoldDate: "2020-02-28",
    propertyType: "Flat",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1100,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    featured: false,
    agent: "Urban Living"
  },
  {
    id: 7,
    address: "33 Hampstead High Street, London NW3 1QA",
    passportId: "BK-2024-007",
    estimatedValue: 1875000,
    lastSoldPrice: 1650000,
    lastSoldDate: "2021-07-10",
    propertyType: "House",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2400,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
    featured: true,
    agent: "Family Homes"
  },
  {
    id: 8,
    address: "156 Fulham Road, London SW3 6HN",
    passportId: "BK-2024-008",
    estimatedValue: 895000,
    lastSoldPrice: 820000,
    lastSoldDate: "2022-03-15",
    propertyType: "Flat",
    bedrooms: 2,
    bathrooms: 1,
    sqft: 850,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop",
    featured: false,
    agent: "City Living"
  }
];

const PropertySearch = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('London');
  const [propertyType, setPropertyType] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minBeds, setMinBeds] = useState('');
  const [maxBeds, setMaxBeds] = useState('');
  const [radius, setRadius] = useState('1');
  const [sortBy, setSortBy] = useState('value-growth');
  const [viewMode, setViewMode] = useState('list');
  const [savedProperties, setSavedProperties] = useState([]);

  const toggleSave = (id) => {
    setSavedProperties(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
  };

  // Sponsor Ad Component
  const SponsorAd = ({ type = 'sidebar' }) => {
    if (type === 'mortgage') {
      return (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5">
          <div className="flex items-center space-x-2 mb-3">
            <Badge className="bg-green-600 text-white text-xs">SPONSORED</Badge>
          </div>
          <h3 className="font-bold text-gray-900 mb-2">Get Ready with a Mortgage</h3>
          <p className="text-sm text-gray-600 mb-4">
            Find out how much you could borrow. Get a mortgage in principle in minutes.
          </p>
          <div className="bg-white rounded-lg p-3 mb-4">
            <div className="text-2xl font-bold text-green-600">4.2% APR</div>
            <div className="text-xs text-gray-500">Representative example</div>
          </div>
          <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
            Check Eligibility
          </Button>
        </div>
      );
    }
    
    if (type === 'tradesman') {
      return (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5">
          <div className="flex items-center space-x-2 mb-3">
            <Badge className="bg-amber-600 text-white text-xs">SPONSORED</Badge>
          </div>
          <h3 className="font-bold text-gray-900 mb-2">Need Work Done?</h3>
          <p className="text-sm text-gray-600 mb-4">
            Find trusted, verified tradesmen in your area. Free quotes available.
          </p>
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex -space-x-2">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop" className="w-8 h-8 rounded-full border-2 border-white" alt="" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop" className="w-8 h-8 rounded-full border-2 border-white" alt="" />
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" className="w-8 h-8 rounded-full border-2 border-white" alt="" />
            </div>
            <span className="text-sm text-gray-600">500+ local pros</span>
          </div>
          <Link to="/find-tradesman">
            <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">
              Find a Tradesman
            </Button>
          </Link>
        </div>
      );
    }

    if (type === 'inline') {
      return (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white my-6">
          <div className="flex items-center justify-between">
            <div>
              <Badge className="bg-white/20 text-white text-xs mb-2">FEATURED AGENT</Badge>
              <h3 className="font-bold text-xl mb-1">Premier Estates London</h3>
              <p className="text-blue-100 text-sm mb-3">
                London's #1 rated estate agent • 500+ 5-star reviews
              </p>
              <div className="flex items-center space-x-4">
                <Button size="sm" className="bg-white text-blue-600 hover:bg-blue-50">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
                <Button size="sm" variant="outline" className="border-white text-white hover:bg-white/10">
                  View Listings
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200&h=120&fit=crop" 
                className="rounded-lg"
                alt="Premier Estates"
              />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-5">
        <div className="flex items-center space-x-2 mb-3">
          <Badge className="bg-purple-600 text-white text-xs">SPONSORED</Badge>
        </div>
        <h3 className="font-bold text-gray-900 mb-2">Sold House Prices</h3>
        <p className="text-sm text-gray-600 mb-4">
          See what properties actually sold for in this area.
        </p>
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Avg. sold price</span>
            <span className="font-bold">£892,000</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Properties sold (12mo)</span>
            <span className="font-bold">1,247</span>
          </div>
        </div>
        <Button variant="outline" className="w-full border-purple-300 text-purple-700 hover:bg-purple-50">
          View Price History
        </Button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-full mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-red-500 rounded-lg flex items-center justify-center">
                <KeyRound className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-red-500 bg-clip-text text-transparent">
                Brickkey
              </span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/why-brickkey" className="text-gray-600 hover:text-gray-900 text-sm">Why Brickkey</Link>
              <Link to="/features" className="text-gray-600 hover:text-gray-900 text-sm">Features</Link>
              <Link to="/ai-assistant" className="text-gray-600 hover:text-gray-900 text-sm">AI Assistant</Link>
              <Link to="/find-tradesman" className="text-gray-600 hover:text-gray-900 text-sm">Find a Tradesman</Link>
              <Link to="/find-agent" className="text-gray-600 hover:text-gray-900 text-sm">Find an Agent</Link>
              <Link to="/pricing" className="text-gray-600 hover:text-gray-900 text-sm">Pricing</Link>
              {isAuthenticated ? (
                <Button 
                  size="sm"
                  className="bg-gradient-to-r from-blue-600 to-red-500 text-white"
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
                  <Button size="sm" className="bg-gradient-to-r from-blue-600 to-red-500 text-white">
                    Sign In
                  </Button>
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Search Filters Bar */}
      <div className="bg-white border-b border-gray-200 py-4 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <form onSubmit={handleSearch} className="flex flex-wrap items-center justify-center gap-3">
            {/* Location Search */}
            <div className="relative min-w-[200px] max-w-[280px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="e.g. London, SW1"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10 border-gray-300"
              />
            </div>

            {/* Radius */}
            <Select value={radius} onValueChange={setRadius}>
              <SelectTrigger className="w-[120px] h-10 border-gray-300">
                <SelectValue placeholder="Radius" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0.25">+ ¼ mile</SelectItem>
                <SelectItem value="0.5">+ ½ mile</SelectItem>
                <SelectItem value="1">+ 1 mile</SelectItem>
                <SelectItem value="3">+ 3 miles</SelectItem>
                <SelectItem value="5">+ 5 miles</SelectItem>
              </SelectContent>
            </Select>

            {/* House Type */}
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger className="w-[130px] h-10 border-gray-300">
                <Home className="w-4 h-4 mr-2" />
                <SelectValue placeholder="House Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="detached">Detached</SelectItem>
                <SelectItem value="semi">Semi-Detached</SelectItem>
                <SelectItem value="terraced">Terraced</SelectItem>
                <SelectItem value="flat">Flat/Apartment</SelectItem>
                <SelectItem value="bungalow">Bungalow</SelectItem>
              </SelectContent>
            </Select>

            {/* Price Range */}
            <Select value={maxPrice} onValueChange={setMaxPrice}>
              <SelectTrigger className="w-[140px] h-10 border-gray-300">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no-max">Any Price</SelectItem>
                <SelectItem value="250000">Up to £250k</SelectItem>
                <SelectItem value="500000">Up to £500k</SelectItem>
                <SelectItem value="750000">Up to £750k</SelectItem>
                <SelectItem value="1000000">Up to £1M</SelectItem>
                <SelectItem value="2000000">Up to £2M</SelectItem>
                <SelectItem value="5000000">Up to £5M</SelectItem>
              </SelectContent>
            </Select>

            {/* Bedrooms */}
            <Select value={minBeds} onValueChange={setMinBeds}>
              <SelectTrigger className="w-[120px] h-10 border-gray-300">
                <Bed className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Beds" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no-min">Any Beds</SelectItem>
                <SelectItem value="1">1+ beds</SelectItem>
                <SelectItem value="2">2+ beds</SelectItem>
                <SelectItem value="3">3+ beds</SelectItem>
                <SelectItem value="4">4+ beds</SelectItem>
                <SelectItem value="5">5+ beds</SelectItem>
              </SelectContent>
            </Select>

            {/* Search Button */}
            <Button type="submit" className="h-10 bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white px-6">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </form>
        </div>
      </div>

      {/* Themed Quick Stats Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-bold">£892,450</p>
                <p className="text-blue-200 text-xs">Avg. Selling Price</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-bold">+18.4%</p>
                <p className="text-blue-200 text-xs">Highest Value Achiever</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Hammer className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-bold">£1,850/m²</p>
                <p className="text-blue-200 text-xs">Cost of Build</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-bold">Terraced</p>
                <p className="text-blue-200 text-xs">Most Common Type</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-bold">32 days</p>
                <p className="text-blue-200 text-xs">Avg. Time to Sell</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Info Bar */}
      <div className="bg-white border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-lg font-semibold text-gray-900 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                Top Value Achievers in {searchQuery}
              </h1>
              <p className="text-sm text-gray-600 mt-0.5">
                Properties with the highest valuation growth within {radius} mile{radius !== '1' ? 's' : ''}
              </p>
              <div className="flex items-center space-x-4 mt-2">
                <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 p-0 h-auto">
                  <Bell className="w-4 h-4 mr-1" />
                  Alert Me on Value Changes
                </Button>
                <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 p-0 h-auto">
                  <Heart className="w-4 h-4 mr-1" />
                  Save Search
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600 text-sm">{allProperties.length} properties</span>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Sort:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[200px] h-9 border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="value-growth">Highest Value Growth</SelectItem>
                    <SelectItem value="value-achiever">Best Value Achiever</SelectItem>
                    <SelectItem value="price-high">Highest Valuation</SelectItem>
                    <SelectItem value="price-low">Lowest Valuation</SelectItem>
                    <SelectItem value="newest">Recently Updated</SelectItem>
                    <SelectItem value="potential">Investment Potential</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex border border-gray-300 rounded-md overflow-hidden">
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <List className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('map')}
                  className={`p-2 ${viewMode === 'map' ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <Map className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Centered */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6 justify-center">
          {/* Center - Property Listings */}
          <div className="flex-1 max-w-4xl">
            {allProperties.map((property, index) => (
              <React.Fragment key={property.id}>
                {/* Property Card */}
                <Card className={`mb-4 overflow-hidden hover:shadow-lg transition-shadow ${property.featured ? 'ring-2 ring-blue-500' : ''}`}>
                  <div className="flex">
                    {/* Property Image - Fixed Size */}
                    <div className="relative w-80 h-56 flex-shrink-0">
                      <img 
                        src={property.image} 
                        alt={property.address}
                        className="w-full h-full object-cover"
                      />
                      {property.featured && (
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            TOP PERFORMER
                          </Badge>
                        </div>
                      )}
                      <button 
                        onClick={() => toggleSave(property.id)}
                        className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                      >
                        <Heart className={`w-5 h-5 ${savedProperties.includes(property.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                      </button>
                      <div className="absolute bottom-3 left-3 flex space-x-1">
                        <span className="bg-black/60 text-white text-xs px-2 py-1 rounded">1/8</span>
                      </div>
                    </div>

                    {/* Property Details */}
                    <CardContent className="flex-1 p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <Link to={`/property/${property.id}`}>
                            <h2 className="text-2xl font-bold text-gray-900 hover:text-blue-600">
                              £{property.estimatedValue.toLocaleString()}
                            </h2>
                          </Link>
                          <div className="flex items-center space-x-4 mt-1 text-gray-600">
                            <span className="flex items-center">
                              <Bed className="w-4 h-4 mr-1" />
                              {property.bedrooms} bed
                            </span>
                            <span className="flex items-center">
                              <Bath className="w-4 h-4 mr-1" />
                              {property.bathrooms} bath
                            </span>
                            <span className="flex items-center">
                              <Maximize2 className="w-4 h-4 mr-1" />
                              {property.sqft || 1500} sq ft
                            </span>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-700 border-green-200 font-semibold">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          +{Math.floor(Math.random() * 20 + 8)}% value increase
                        </Badge>
                      </div>

                      <Link to={`/property/${property.id}`}>
                        <p className="text-gray-900 font-medium flex items-start mb-2 hover:text-blue-600">
                          <MapPin className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0 text-gray-500" />
                          {property.address}
                        </p>
                      </Link>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {property.propertyType} with {property.bedrooms} bedrooms. Features include period details, 
                        modern kitchen, private garden. Chain free. EPC Rating B. Property Passport available.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary" className="text-xs">
                          <CheckCircle2 className="w-3 h-3 mr-1 text-green-600" />
                          Property Passport
                        </Badge>
                        <Badge variant="secondary" className="text-xs">Chain Free</Badge>
                        <Badge variant="secondary" className="text-xs">Garden</Badge>
                        <Badge variant="secondary" className="text-xs">Parking</Badge>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <Building2 className="w-4 h-4 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{property.agent || 'Brickkey Verified'}</p>
                            <p className="text-xs text-gray-500">Listed 3 days ago</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="border-gray-300">
                            <Phone className="w-4 h-4 mr-1" />
                            Call
                          </Button>
                          <Button size="sm" variant="outline" className="border-gray-300">
                            <Mail className="w-4 h-4 mr-1" />
                            Email
                          </Button>
                          <Link to={`/property/${property.id}`}>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              View Details
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>

                {/* Insert Sponsor Ads after every 2 properties */}
                {(index + 1) % 2 === 0 && index < allProperties.length - 1 && (
                  <SponsorAd type="inline" />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Right Sidebar - Sticky */}
          <div className="w-80 flex-shrink-0 hidden xl:block">
            <div className="sticky top-36 space-y-5">
              {/* Map - Always Visible */}
              <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200">
                <div className="relative h-72">
                  {/* Map Container */}
                  <iframe
                    title="Property Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-0.2%2C51.45%2C0.05%2C51.55&layer=mapnik&marker=51.5%2C-0.1"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                  {/* Map Overlay Controls */}
                  <div className="absolute top-3 right-3 flex flex-col space-y-2">
                    <button className="w-8 h-8 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 text-gray-700 font-bold">
                      +
                    </button>
                    <button className="w-8 h-8 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 text-gray-700 font-bold">
                      −
                    </button>
                  </div>
                  <button className="absolute bottom-3 right-3 bg-white px-3 py-1.5 rounded-lg shadow-md text-sm font-medium hover:bg-gray-50 flex items-center">
                    <Maximize2 className="w-4 h-4 mr-1" />
                    Full Screen
                  </button>
                  {/* Property Markers Legend */}
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-md">
                    <div className="flex items-center space-x-3 text-xs">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-1"></div>
                        <span>High Growth</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
                        <span>Standard</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-gray-50 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{allProperties.length} properties in view</span>
                    <Link to="/find-agent" className="text-blue-600 hover:underline text-sm flex items-center">
                      Local Agents
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Mortgage Ad */}
              <SponsorAd type="mortgage" />

              {/* Tradesman Ad */}
              <SponsorAd type="tradesman" />

              {/* Report CTA */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl p-4 text-white">
                <h3 className="font-bold mb-2">Get a Full Property Report</h3>
                <p className="text-blue-100 text-sm mb-3">
                  Price history, planning applications, and AI valuation.
                </p>
                <div className="text-xl font-bold mb-3">From £9.99</div>
                <Link to="/pricing">
                  <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 text-sm">
                    View Report Options
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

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
                <li><Link to="/pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
                <li><Link to="/search" className="text-gray-400 hover:text-white transition-colors">Property Search</Link></li>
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
    </div>
  );
};

export default PropertySearch;
