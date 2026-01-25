import React, { useState } from 'react';
import { 
  Search, Home, TrendingUp, Calendar, Clock, CheckCircle2, AlertCircle, 
  Eye, Download, PoundSterling, BarChart3, Plus, X, Upload, 
  MessageSquare, FileText, Star, MapPin, User, Building2, Filter,
  ChevronRight, ChevronDown, Send, Receipt, Image, Briefcase, Award, Target, 
  ArrowUpRight, ArrowDownRight, LogOut, Bell, Settings, 
  MousePointer, Trophy, Zap, Brain, Heart, HeartOff,
  LineChart, PieChart, TrendingDown, FileSearch, Lightbulb, 
  Calculator, Layers, GitCompare, Sparkles, ShoppingCart,
  CreditCard, History, BookOpen, PenLine, Save, Shield, Bed, Bath,
  Car, Trees, Train, School, ShoppingBag, Coffee, Ruler, Tag,
  ThumbsUp, ThumbsDown, Scale, Banknote, Percent, Info, ChevronLeft,
  ArrowRight, Lock, Unlock, Crown, Gem, Wallet, CircleDollarSign
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Mock Properties Data
const mockProperties = [
  { 
    id: 1, 
    address: '42 Primrose Hill, London NW3 3AB', 
    price: 1450000, 
    beds: 4, 
    baths: 3,
    sqft: 2200,
    type: 'Terraced House',
    yearBuilt: 1920,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400',
    priceHistory: [{ year: 2020, price: 1250000 }, { year: 2022, price: 1350000 }, { year: 2024, price: 1450000 }],
    features: ['Garden', 'Parking', 'Period Features', 'Recently Renovated'],
    aiScore: 87,
    investmentRating: 'Excellent',
    areaScore: 92,
    saved: true,
    reportPurchased: true
  },
  { 
    id: 2, 
    address: '18 Kensington Gardens, London W2 4BH', 
    price: 2350000, 
    beds: 5, 
    baths: 4,
    sqft: 3500,
    type: 'Semi-Detached',
    yearBuilt: 1890,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
    priceHistory: [{ year: 2020, price: 2100000 }, { year: 2022, price: 2250000 }, { year: 2024, price: 2350000 }],
    features: ['Double Garage', 'Large Garden', 'Wine Cellar', 'Home Office'],
    aiScore: 91,
    investmentRating: 'Excellent',
    areaScore: 95,
    saved: true,
    reportPurchased: false
  },
  { 
    id: 3, 
    address: '7 Richmond Terrace, Brighton BN1 4EF', 
    price: 520000, 
    beds: 2, 
    baths: 1,
    sqft: 850,
    type: 'Flat',
    yearBuilt: 2015,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400',
    priceHistory: [{ year: 2020, price: 420000 }, { year: 2022, price: 480000 }, { year: 2024, price: 520000 }],
    features: ['Balcony', 'Sea Views', 'Parking Space', 'Modern Kitchen'],
    aiScore: 78,
    investmentRating: 'Good',
    areaScore: 85,
    saved: false,
    reportPurchased: false
  },
  { 
    id: 4, 
    address: '23 Oak Lane, Manchester M20 3LP', 
    price: 485000, 
    beds: 3, 
    baths: 2,
    sqft: 1400,
    type: 'Detached House',
    yearBuilt: 2005,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400',
    priceHistory: [{ year: 2020, price: 380000 }, { year: 2022, price: 420000 }, { year: 2024, price: 485000 }],
    features: ['Garage', 'Garden', 'Driveway', 'Energy Efficient'],
    aiScore: 82,
    investmentRating: 'Very Good',
    areaScore: 79,
    saved: false,
    reportPurchased: false
  },
  { 
    id: 5, 
    address: '156 High Street, Bristol BS1 2AW', 
    price: 425000, 
    beds: 3, 
    baths: 2,
    sqft: 1200,
    type: 'Terraced House',
    yearBuilt: 1935,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400',
    priceHistory: [{ year: 2020, price: 340000 }, { year: 2022, price: 380000 }, { year: 2024, price: 425000 }],
    features: ['Garden', 'Cellar', 'Period Features', 'Close to City Centre'],
    aiScore: 75,
    investmentRating: 'Good',
    areaScore: 81,
    saved: false,
    reportPurchased: false
  },
];

// Report Pricing
const reportPricing = {
  basic: { name: 'Basic Report', price: 9.99, features: ['Property Overview', 'Price History', 'Basic Area Info'] },
  standard: { name: 'Standard Report', price: 29.99, features: ['Everything in Basic', 'Full Valuation Analysis', 'Comparable Sales', 'Area Demographics', 'School Ratings'] },
  premium: { name: 'Premium Report', price: 49.99, features: ['Everything in Standard', 'AI Investment Analysis', 'Future Price Prediction', 'Full Legal Checks', 'Energy Performance', 'Flood Risk Assessment', 'Planning History'] },
};

// Mock Purchased Reports
const mockPurchasedReports = [
  { id: 1, property: '42 Primrose Hill, London NW3 3AB', type: 'Premium Report', purchaseDate: '2024-02-15', price: 49.99 },
  { id: 2, property: '89 Victoria Road, London SW1', type: 'Standard Report', purchaseDate: '2024-02-10', price: 29.99 },
];

// Mock AI Insights for properties
const mockAIAnalysis = {
  1: {
    summary: "This is an excellent investment opportunity in one of London's most desirable areas. The property has shown consistent growth and the recent renovation adds significant value.",
    pros: ['Prime location with excellent transport links', '15% below market average for the area', 'Recently renovated with modern amenities', 'Strong rental demand if needed'],
    cons: ['Higher stamp duty bracket', 'Period property may have higher maintenance', 'Limited parking in the area'],
    prediction: '+8-12% value increase expected over 3 years',
    verdict: 'STRONG BUY',
    confidence: 87
  },
  2: {
    summary: "Premium property in Kensington with exceptional features. High entry point but excellent long-term investment in a blue-chip location.",
    pros: ['Blue-chip location', 'Large family home with modern amenities', 'Excellent schools nearby', 'Strong historical appreciation'],
    cons: ['Premium price point', 'Higher running costs', 'Competitive market'],
    prediction: '+6-10% value increase expected over 3 years',
    verdict: 'BUY',
    confidence: 91
  }
};

const BuyerDashboard = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedProperties, setSavedProperties] = useState(mockProperties.filter(p => p.saved));
  const [compareList, setCompareList] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedReportType, setSelectedReportType] = useState('standard');
  const [aiQuery, setAiQuery] = useState('');
  const [budget, setBudget] = useState({ min: 300000, max: 1500000 });
  const [filters, setFilters] = useState({ beds: 'any', type: 'any', area: '' });

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleSaveProperty = (propertyId) => {
    const property = mockProperties.find(p => p.id === propertyId);
    if (savedProperties.find(p => p.id === propertyId)) {
      setSavedProperties(savedProperties.filter(p => p.id !== propertyId));
    } else {
      setSavedProperties([...savedProperties, property]);
    }
  };

  const toggleCompare = (propertyId) => {
    if (compareList.includes(propertyId)) {
      setCompareList(compareList.filter(id => id !== propertyId));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, propertyId]);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        {/* Hero Section for non-authenticated users */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">Find Your Perfect Home</h1>
            <p className="text-xl text-blue-200 mb-8">Get AI-powered insights, comprehensive reports, and make smarter property decisions</p>
            <Link to="/get-started">
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-3 gap-6 mb-12">
            {[
              { icon: FileSearch, title: 'Property Reports', desc: 'Comprehensive reports with valuations, history, and legal checks', price: 'From £9.99' },
              { icon: Brain, title: 'AI Insights', desc: 'Smart recommendations on which properties to buy', price: 'Included' },
              { icon: GitCompare, title: 'Compare Properties', desc: 'Side-by-side comparison of up to 3 properties', price: 'Free' },
            ].map((feature, idx) => (
              <Card key={idx} className="bg-white/10 backdrop-blur border-white/20 text-white">
                <CardContent className="p-6">
                  <feature.icon className="w-10 h-10 text-blue-400 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-blue-200 mb-4">{feature.desc}</p>
                  <Badge className="bg-blue-500/30 text-blue-200 border-0">{feature.price}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sample Search */}
          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input 
                    placeholder="Enter a postcode, street name, or area..."
                    className="pl-12 py-6 text-lg bg-white border-0"
                  />
                </div>
                <Link to="/get-started">
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-6">
                    Search
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const sidebarItems = [
    { id: 'discover', label: 'Discover', icon: Search },
    { id: 'saved', label: 'Saved Properties', icon: Heart, badge: savedProperties.length },
    { id: 'reports', label: 'My Reports', icon: FileText, badge: mockPurchasedReports.length },
    { id: 'compare', label: 'Compare', icon: GitCompare, badge: compareList.length > 0 ? compareList.length : null },
    { id: 'ai-advisor', label: 'AI Advisor', icon: Brain },
    { id: 'calculator', label: 'Affordability', icon: Calculator },
    { id: 'alerts', label: 'Price Alerts', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'discover':
        return (
          <div className="space-y-6">
            {/* Search Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-2">Find Your Dream Home</h2>
              <p className="text-blue-100 mb-6">Search thousands of properties and get AI-powered insights</p>
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input 
                    placeholder="Enter postcode, street name, or area..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 py-4 bg-white text-gray-900 border-0 rounded-xl"
                  />
                </div>
                <Button className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-4 rounded-xl">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
              {/* Quick Filters */}
              <div className="flex items-center space-x-3 mt-4">
                <Badge className="bg-white/20 text-white hover:bg-white/30 cursor-pointer px-4 py-2">
                  <Bed className="w-4 h-4 mr-1" /> 3+ Beds
                </Badge>
                <Badge className="bg-white/20 text-white hover:bg-white/30 cursor-pointer px-4 py-2">
                  <PoundSterling className="w-4 h-4 mr-1" /> Under £500k
                </Badge>
                <Badge className="bg-white/20 text-white hover:bg-white/30 cursor-pointer px-4 py-2">
                  <Home className="w-4 h-4 mr-1" /> Houses Only
                </Badge>
                <Badge className="bg-white/20 text-white hover:bg-white/30 cursor-pointer px-4 py-2">
                  <TrendingUp className="w-4 h-4 mr-1" /> High AI Score
                </Badge>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">{mockProperties.length} Properties Found</h3>
                <p className="text-sm text-gray-500">Based on your search criteria</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-500">Sort by:</span>
                <select className="border rounded-lg px-3 py-2 text-sm">
                  <option>AI Score (High to Low)</option>
                  <option>Price (Low to High)</option>
                  <option>Price (High to Low)</option>
                  <option>Newest First</option>
                </select>
              </div>
            </div>

            {/* Property Grid */}
            <div className="grid grid-cols-2 gap-6">
              {mockProperties.map((property) => (
                <Card key={property.id} className="overflow-hidden hover:shadow-xl transition-all group">
                  <div className="relative">
                    <img src={property.image} alt="" className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                    {/* AI Score Badge */}
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full flex items-center space-x-1">
                      <Brain className="w-4 h-4" />
                      <span className="font-semibold">{property.aiScore}</span>
                    </div>
                    {/* Save Button */}
                    <button 
                      onClick={() => toggleSaveProperty(property.id)}
                      className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                    >
                      <Heart className={`w-5 h-5 ${savedProperties.find(p => p.id === property.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                    </button>
                    {/* Investment Rating */}
                    <div className={`absolute bottom-3 left-3 px-3 py-1 rounded-full text-sm font-medium ${
                      property.investmentRating === 'Excellent' ? 'bg-green-500 text-white' :
                      property.investmentRating === 'Very Good' ? 'bg-blue-500 text-white' :
                      'bg-amber-500 text-white'
                    }`}>
                      {property.investmentRating}
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{property.address.split(',')[0]}</h3>
                        <p className="text-sm text-gray-500">{property.address.split(',').slice(1).join(',').trim()}</p>
                      </div>
                      <p className="text-xl font-bold text-blue-600">£{(property.price / 1000).toFixed(0)}k</p>
                    </div>
                    
                    {/* Property Details */}
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      <span className="flex items-center"><Bed className="w-4 h-4 mr-1" />{property.beds}</span>
                      <span className="flex items-center"><Bath className="w-4 h-4 mr-1" />{property.baths}</span>
                      <span className="flex items-center"><Ruler className="w-4 h-4 mr-1" />{property.sqft} sqft</span>
                      <span className="flex items-center"><Home className="w-4 h-4 mr-1" />{property.type}</span>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {property.features.slice(0, 3).map((feature, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">{feature}</Badge>
                      ))}
                      {property.features.length > 3 && (
                        <Badge variant="outline" className="text-xs">+{property.features.length - 3} more</Badge>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2">
                      <Button 
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        onClick={() => { setSelectedProperty(property); setShowReportModal(true); }}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Get Report
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => toggleCompare(property.id)}
                        className={compareList.includes(property.id) ? 'bg-blue-50 border-blue-500 text-blue-600' : ''}
                      >
                        <GitCompare className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" onClick={() => setActiveTab('ai-advisor')}>
                        <Brain className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'saved':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Saved Properties</h2>
                <p className="text-gray-500">Properties you're interested in</p>
              </div>
              <Badge className="bg-blue-100 text-blue-700 border-0 text-lg px-4 py-2">
                {savedProperties.length} Saved
              </Badge>
            </div>

            {savedProperties.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No saved properties yet</h3>
                  <p className="text-gray-500 mb-4">Start exploring and save properties you like</p>
                  <Button onClick={() => setActiveTab('discover')} className="bg-blue-600 text-white">
                    <Search className="w-4 h-4 mr-2" />
                    Discover Properties
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {savedProperties.map((property) => (
                  <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-all">
                    <div className="flex">
                      <img src={property.image} alt="" className="w-64 h-48 object-cover" />
                      <CardContent className="flex-1 p-5">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <h3 className="font-semibold text-lg">{property.address.split(',')[0]}</h3>
                              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-2 py-0.5 rounded-full flex items-center text-sm">
                                <Brain className="w-3 h-3 mr-1" />
                                {property.aiScore}
                              </div>
                            </div>
                            <p className="text-sm text-gray-500">{property.address.split(',').slice(1).join(',').trim()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-blue-600">£{(property.price / 1000).toFixed(0)}k</p>
                            <Badge className={`${property.investmentRating === 'Excellent' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'} border-0`}>
                              {property.investmentRating}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mt-3">
                          <span className="flex items-center"><Bed className="w-4 h-4 mr-1" />{property.beds} beds</span>
                          <span className="flex items-center"><Bath className="w-4 h-4 mr-1" />{property.baths} baths</span>
                          <span className="flex items-center"><Ruler className="w-4 h-4 mr-1" />{property.sqft} sqft</span>
                        </div>
                        <div className="flex items-center space-x-3 mt-4">
                          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white" onClick={() => { setSelectedProperty(property); setShowReportModal(true); }}>
                            <FileText className="w-4 h-4 mr-2" />
                            {property.reportPurchased ? 'View Report' : 'Get Report'}
                          </Button>
                          <Button variant="outline" onClick={() => toggleCompare(property.id)}>
                            <GitCompare className="w-4 h-4 mr-2" />
                            Compare
                          </Button>
                          <Button variant="ghost" onClick={() => toggleSaveProperty(property.id)}>
                            <HeartOff className="w-4 h-4 mr-2" />
                            Remove
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      case 'reports':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">My Reports</h2>
                <p className="text-gray-500">Property reports you've purchased</p>
              </div>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white" onClick={() => setActiveTab('discover')}>
                <Plus className="w-4 h-4 mr-2" />
                Buy New Report
              </Button>
            </div>

            {/* Report Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <FileText className="w-6 h-6 text-blue-200 mb-2" />
                  <p className="text-3xl font-bold">{mockPurchasedReports.length}</p>
                  <p className="text-blue-200">Reports Purchased</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4">
                  <PoundSterling className="w-6 h-6 text-purple-200 mb-2" />
                  <p className="text-3xl font-bold">£{mockPurchasedReports.reduce((s, r) => s + r.price, 0).toFixed(2)}</p>
                  <p className="text-purple-200">Total Spent</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Crown className="w-6 h-6 text-amber-500 mb-2" />
                  <p className="text-3xl font-bold">{mockPurchasedReports.filter(r => r.type === 'Premium Report').length}</p>
                  <p className="text-gray-500">Premium Reports</p>
                </CardContent>
              </Card>
            </div>

            {/* Purchased Reports */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Purchased Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPurchasedReports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          report.type === 'Premium Report' ? 'bg-gradient-to-br from-amber-400 to-amber-500' :
                          report.type === 'Standard Report' ? 'bg-gradient-to-br from-blue-400 to-blue-500' :
                          'bg-gradient-to-br from-gray-400 to-gray-500'
                        } text-white`}>
                          {report.type === 'Premium Report' ? <Crown className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                        </div>
                        <div>
                          <p className="font-semibold">{report.property}</p>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Badge variant="outline">{report.type}</Badge>
                            <span>•</span>
                            <span>{report.purchaseDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <p className="font-semibold">£{report.price}</p>
                        <Button className="bg-blue-600 text-white">
                          <Eye className="w-4 h-4 mr-2" />
                          View Report
                        </Button>
                        <Button variant="outline">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Report Pricing */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Report Options</CardTitle>
                <CardDescription>Choose the right report for your needs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(reportPricing).map(([key, report]) => (
                    <div key={key} className={`p-6 rounded-xl border-2 ${key === 'premium' ? 'border-amber-400 bg-amber-50' : key === 'standard' ? 'border-blue-400 bg-blue-50' : 'border-gray-200'}`}>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg">{report.name}</h3>
                        {key === 'premium' && <Crown className="w-5 h-5 text-amber-500" />}
                      </div>
                      <p className="text-3xl font-bold mb-4">£{report.price}</p>
                      <ul className="space-y-2">
                        {report.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'compare':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Compare Properties</h2>
                <p className="text-gray-500">Compare up to 3 properties side-by-side</p>
              </div>
              {compareList.length > 0 && (
                <Button variant="outline" onClick={() => setCompareList([])}>
                  <X className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              )}
            </div>

            {/* Selection Area */}
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardContent className="p-6">
                <div className="grid grid-cols-3 gap-4">
                  {[0, 1, 2].map((slot) => {
                    const propertyId = compareList[slot];
                    const property = propertyId ? mockProperties.find(p => p.id === propertyId) : null;
                    
                    return (
                      <div key={slot} className={`p-4 rounded-xl border-2 border-dashed ${property ? 'border-blue-400 bg-white' : 'border-gray-300 bg-white/50'}`}>
                        {property ? (
                          <div>
                            <div className="relative mb-3">
                              <img src={property.image} alt="" className="w-full h-32 object-cover rounded-lg" />
                              <button 
                                onClick={() => toggleCompare(property.id)}
                                className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="font-semibold text-sm">{property.address.split(',')[0]}</p>
                            <p className="text-lg font-bold text-blue-600">£{(property.price / 1000).toFixed(0)}k</p>
                          </div>
                        ) : (
                          <div className="text-center py-8">
                            <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-500">Add Property {slot + 1}</p>
                            <Button variant="link" className="text-blue-600" onClick={() => setActiveTab('discover')}>
                              Browse Properties
                            </Button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Comparison Table */}
            {compareList.length >= 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Detailed Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-4 px-4 font-semibold text-gray-600 w-48">Metric</th>
                          {compareList.map(id => {
                            const property = mockProperties.find(p => p.id === id);
                            return (
                              <th key={id} className="text-left py-4 px-4">
                                <p className="font-semibold">{property?.address.split(',')[0]}</p>
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { label: 'Price', key: 'price', format: (v) => `£${(v / 1000).toFixed(0)}k`, highlight: 'low' },
                          { label: 'AI Score', key: 'aiScore', format: (v) => v, highlight: 'high' },
                          { label: 'Investment Rating', key: 'investmentRating' },
                          { label: 'Bedrooms', key: 'beds' },
                          { label: 'Bathrooms', key: 'baths' },
                          { label: 'Size (sqft)', key: 'sqft', highlight: 'high' },
                          { label: 'Property Type', key: 'type' },
                          { label: 'Year Built', key: 'yearBuilt' },
                          { label: 'Area Score', key: 'areaScore', format: (v) => `${v}/100`, highlight: 'high' },
                          { label: 'Price/sqft', key: 'pricePerSqft', format: (v, p) => `£${Math.round(p.price / p.sqft)}` },
                        ].map((row, idx) => {
                          const values = compareList.map(id => mockProperties.find(p => p.id === id)?.[row.key]);
                          const bestIdx = row.highlight === 'high' ? values.indexOf(Math.max(...values.filter(v => typeof v === 'number'))) :
                                          row.highlight === 'low' ? values.indexOf(Math.min(...values.filter(v => typeof v === 'number'))) : -1;
                          
                          return (
                            <tr key={idx} className="border-b">
                              <td className="py-4 px-4 text-gray-600 font-medium">{row.label}</td>
                              {compareList.map((id, colIdx) => {
                                const property = mockProperties.find(p => p.id === id);
                                const value = property?.[row.key];
                                const displayValue = row.format ? row.format(value, property) : value;
                                const isBest = colIdx === bestIdx;
                                
                                return (
                                  <td key={id} className={`py-4 px-4 font-medium ${isBest ? 'text-green-600 bg-green-50' : ''}`}>
                                    <div className="flex items-center">
                                      {displayValue}
                                      {isBest && <CheckCircle2 className="w-4 h-4 ml-2 text-green-500" />}
                                    </div>
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* AI Recommendation */}
            {compareList.length >= 2 && (
              <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white">
                      <Brain className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">AI Recommendation</h3>
                      <p className="text-gray-600 mb-4">
                        Based on our analysis, <strong className="text-purple-600">{mockProperties.find(p => p.id === compareList[0])?.address.split(',')[0]}</strong> offers 
                        the best overall value considering price per sqft, location score, and investment potential. 
                        It has a higher AI score of {mockProperties.find(p => p.id === compareList[0])?.aiScore} and is rated as "{mockProperties.find(p => p.id === compareList[0])?.investmentRating}".
                      </p>
                      <div className="flex items-center space-x-3">
                        <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                          <FileText className="w-4 h-4 mr-2" />
                          Get Detailed AI Analysis
                        </Button>
                        <Button variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Export Comparison
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 'ai-advisor':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">AI Property Advisor</h2>
                <p className="text-gray-500">Get intelligent insights to make smarter decisions</p>
              </div>
              <Badge className="bg-purple-100 text-purple-700 border-0">Powered by AI</Badge>
            </div>

            {/* AI Query Box */}
            <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-4">
                  <Sparkles className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">Ask Me Anything</h3>
                </div>
                <p className="text-purple-100 mb-6">Get AI-powered advice on properties, market trends, and investment decisions</p>
                <div className="flex space-x-3">
                  <Input 
                    placeholder="E.g., Is 42 Primrose Hill worth the asking price? What's the best area for families under £600k?"
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    className="flex-1 bg-white text-gray-900 border-0 py-4"
                  />
                  <Button className="bg-white text-purple-600 hover:bg-purple-50 px-6">
                    <Send className="w-4 h-4 mr-2" />
                    Ask AI
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {['Should I buy now or wait?', 'Best areas for investment', 'Compare my saved properties', 'Price prediction for NW3'].map((q, idx) => (
                    <Badge key={idx} className="bg-white/20 text-white cursor-pointer hover:bg-white/30">{q}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Insights for Saved Properties */}
            <div className="grid grid-cols-2 gap-6">
              {savedProperties.filter(p => mockAIAnalysis[p.id]).map((property) => {
                const analysis = mockAIAnalysis[property.id];
                return (
                  <Card key={property.id} className="overflow-hidden">
                    <div className="flex">
                      <img src={property.image} alt="" className="w-40 h-full object-cover" />
                      <CardContent className="flex-1 p-5">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold">{property.address.split(',')[0]}</h3>
                          <Badge className={`${analysis.verdict === 'STRONG BUY' ? 'bg-green-500' : analysis.verdict === 'BUY' ? 'bg-blue-500' : 'bg-amber-500'} text-white border-0`}>
                            {analysis.verdict}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{analysis.summary}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center text-sm">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-purple-500 rounded-full" style={{ width: `${analysis.confidence}%` }} />
                              </div>
                              <span className="ml-2 text-gray-600">{analysis.confidence}% confidence</span>
                            </div>
                          </div>
                          <Button variant="link" className="text-purple-600 p-0">Full Analysis →</Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Detailed AI Analysis */}
            {savedProperties.length > 0 && mockAIAnalysis[savedProperties[0]?.id] && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center">
                    <Brain className="w-5 h-5 mr-2 text-purple-600" />
                    Detailed Analysis: {savedProperties[0]?.address.split(',')[0]}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    {/* Pros */}
                    <div>
                      <h4 className="font-semibold text-green-700 flex items-center mb-3">
                        <ThumbsUp className="w-4 h-4 mr-2" />
                        Pros
                      </h4>
                      <ul className="space-y-2">
                        {mockAIAnalysis[savedProperties[0].id].pros.map((pro, idx) => (
                          <li key={idx} className="flex items-start text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* Cons */}
                    <div>
                      <h4 className="font-semibold text-red-700 flex items-center mb-3">
                        <ThumbsDown className="w-4 h-4 mr-2" />
                        Cons
                      </h4>
                      <ul className="space-y-2">
                        {mockAIAnalysis[savedProperties[0].id].cons.map((con, idx) => (
                          <li key={idx} className="flex items-start text-sm">
                            <AlertCircle className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-purple-50 rounded-xl">
                    <h4 className="font-semibold text-purple-700 mb-2">Price Prediction</h4>
                    <p className="text-lg font-bold text-purple-600">{mockAIAnalysis[savedProperties[0].id].prediction}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 'calculator':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Affordability Calculator</h2>
              <p className="text-gray-500">Calculate how much you can afford and estimated monthly costs</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Input Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Your Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Annual Income</label>
                    <div className="relative mt-1">
                      <PoundSterling className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <Input defaultValue="75000" className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Deposit Available</label>
                    <div className="relative mt-1">
                      <PoundSterling className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <Input defaultValue="100000" className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Monthly Expenses</label>
                    <div className="relative mt-1">
                      <PoundSterling className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <Input defaultValue="1500" className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Mortgage Term (Years)</label>
                    <select className="w-full mt-1 border rounded-lg px-3 py-2">
                      <option>25 years</option>
                      <option>30 years</option>
                      <option>35 years</option>
                    </select>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    <Calculator className="w-4 h-4 mr-2" />
                    Calculate
                  </Button>
                </CardContent>
              </Card>

              {/* Results Section */}
              <div className="space-y-4">
                <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                  <CardContent className="p-6">
                    <p className="text-green-100 mb-1">You Could Afford</p>
                    <p className="text-4xl font-bold">£437,500</p>
                    <p className="text-green-100 mt-2">Based on 4.5x your income + deposit</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">Estimated Monthly Costs</h3>
                    <div className="space-y-3">
                      {[
                        { label: 'Mortgage Payment', value: '£1,456', icon: Home },
                        { label: 'Stamp Duty (est.)', value: '£8,750', note: 'one-time', icon: Receipt },
                        { label: 'Insurance', value: '£45', icon: Shield },
                        { label: 'Council Tax', value: '£180', icon: Building2 },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b last:border-0">
                          <div className="flex items-center space-x-3">
                            <item.icon className="w-4 h-4 text-gray-400" />
                            <span>{item.label}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-semibold">{item.value}</span>
                            {item.note && <span className="text-xs text-gray-500 ml-1">({item.note})</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Monthly</span>
                        <span className="text-blue-600">£1,681</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900">AI Tip</p>
                        <p className="text-sm text-blue-700">Based on your budget, we recommend looking at areas like Manchester M20, Bristol BS1, or Brighton BN1 for the best value.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case 'alerts':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Price Alerts</h2>
                <p className="text-gray-500">Get notified when prices change on properties you're watching</p>
              </div>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Alert
              </Button>
            </div>

            {/* Active Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Active Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {savedProperties.map((property) => (
                    <div key={property.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center space-x-4">
                        <img src={property.image} alt="" className="w-16 h-12 rounded-lg object-cover" />
                        <div>
                          <p className="font-semibold">{property.address.split(',')[0]}</p>
                          <p className="text-sm text-gray-500">Current: £{(property.price / 1000).toFixed(0)}k</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Alert if price drops below</p>
                          <p className="font-semibold text-green-600">£{((property.price * 0.95) / 1000).toFixed(0)}k</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Bell className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Price Changes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Price Changes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { property: '42 Primrose Hill', change: -25000, percentage: -1.7, date: '2 days ago' },
                    { property: '18 Kensington Gardens', change: 50000, percentage: 2.2, date: '1 week ago' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <p className="font-semibold">{item.property}</p>
                        <p className="text-sm text-gray-500">{item.date}</p>
                      </div>
                      <div className={`flex items-center ${item.change < 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {item.change < 0 ? <ArrowDownRight className="w-4 h-4 mr-1" /> : <ArrowUpRight className="w-4 h-4 mr-1" />}
                        <span className="font-semibold">£{Math.abs(item.change / 1000).toFixed(0)}k ({item.percentage}%)</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Full Name</label>
                    <Input defaultValue={user?.fullName || ''} className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <Input defaultValue={user?.email || ''} className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Phone</label>
                    <Input defaultValue="" placeholder="Optional" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Location</label>
                    <Input defaultValue="" placeholder="Your area" className="mt-1" />
                  </div>
                </div>
                <Button>Save Changes</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { label: 'Price drop alerts', desc: 'Get notified when saved properties reduce in price' },
                    { label: 'New property matches', desc: 'Properties matching your saved searches' },
                    { label: 'Market insights', desc: 'Weekly AI-powered market updates' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-3 border-b last:border-0">
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  // Report Purchase Modal
  const ReportModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowReportModal(false)}>
      <Card className="w-full max-w-2xl mx-4" onClick={(e) => e.stopPropagation()}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Get Property Report</CardTitle>
              <CardDescription>{selectedProperty?.address}</CardDescription>
            </div>
            <button onClick={() => setShowReportModal(false)} className="text-gray-400 hover:text-gray-600">
              <X className="w-6 h-6" />
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {Object.entries(reportPricing).map(([key, report]) => (
              <div 
                key={key}
                onClick={() => setSelectedReportType(key)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedReportType === key 
                    ? key === 'premium' ? 'border-amber-400 bg-amber-50' : 'border-blue-400 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm font-medium ${selectedReportType === key ? 'text-blue-600' : ''}`}>{report.name}</span>
                  {key === 'premium' && <Crown className="w-4 h-4 text-amber-500" />}
                </div>
                <p className="text-2xl font-bold mb-3">£{report.price}</p>
                <ul className="space-y-1">
                  {report.features.slice(0, 3).map((f, idx) => (
                    <li key={idx} className="text-xs text-gray-600 flex items-center">
                      <CheckCircle2 className="w-3 h-3 text-green-500 mr-1" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 text-lg">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Purchase {reportPricing[selectedReportType].name} - £{reportPricing[selectedReportType].price}
          </Button>
          <p className="text-center text-sm text-gray-500 mt-3">
            <Lock className="w-4 h-4 inline mr-1" />
            Secure payment • Instant access
          </p>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-full mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_3d4a1e1b-9065-4daa-8435-ea7c470b2878/artifacts/a21qal8t_Brickkey%20Logo.webp" 
                alt="Brickkey Logo" 
                className="h-10 w-auto"
              />
              <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">Buyer</Badge>
            </Link>
            <div className="flex items-center space-x-4">
              {compareList.length > 0 && (
                <Button variant="outline" onClick={() => setActiveTab('compare')} className="relative">
                  <GitCompare className="w-4 h-4 mr-2" />
                  Compare ({compareList.length})
                </Button>
              )}
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">2</span>
              </Button>
              <div className="flex items-center space-x-3 pl-4 border-l">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user?.fullName?.charAt(0) || 'U'}
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{user?.fullName || 'User'}</p>
                  <p className="text-xs text-gray-500">Property Buyer</p>
                </div>
                <Button size="sm" variant="outline" onClick={handleLogout} className="text-red-600 border-red-200 hover:bg-red-50">
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)] sticky top-16">
          <nav className="p-4 space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all ${
                  activeTab === item.id 
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 font-medium' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-blue-600' : 'text-gray-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <Badge className="bg-blue-100 text-blue-700 border-0">{item.badge}</Badge>
                )}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {renderContent()}
        </main>
      </div>

      {/* Report Modal */}
      {showReportModal && <ReportModal />}
    </div>
  );
};

export default BuyerDashboard;
