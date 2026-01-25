import React, { useState } from 'react';
import { 
  Search, Home, TrendingUp, Calendar, Clock, CheckCircle2, AlertCircle, 
  Eye, Download, PoundSterling, BarChart3, Plus, X, Upload, 
  MessageSquare, FileText, Star, MapPin, User, Building2, Filter,
  ChevronRight, Send, Receipt, Image, Briefcase, Award, Target, 
  ArrowUpRight, ArrowDownRight, LogOut, Bell, Settings, Megaphone, 
  MousePointer, Trophy, ToggleLeft, ToggleRight, Zap, Brain, 
  LineChart, PieChart, TrendingDown, FileSearch, Lightbulb, 
  ClipboardList, Calculator, Layers, GitCompare, Sparkles, 
  CreditCard, History, BookOpen, PenLine, Save, Users, Phone,
  Mail, Key, DollarSign, Percent, Tag
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Mock data for estate agent dashboard
const mockListings = [
  { id: 1, address: '42 Primrose Hill, London NW3 3AB', price: 1450000, status: 'active', views: 1250, enquiries: 24, type: 'For Sale', beds: 4, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200' },
  { id: 2, address: '18 Kensington Gardens, London W2 4BH', price: 2350000, status: 'under-offer', views: 980, enquiries: 18, type: 'For Sale', beds: 5, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200' },
  { id: 3, address: '7 Richmond Terrace, Brighton BN1 4EF', price: 1850, status: 'active', views: 420, enquiries: 12, type: 'To Let', beds: 2, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=200' },
  { id: 4, address: '23 Oak Lane, Manchester M20 3LP', price: 485000, status: 'sold', views: 2100, enquiries: 45, type: 'For Sale', beds: 3, image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=200' },
];

const mockSearchHistory = [
  { id: 1, address: '56 Park Avenue, London SW1', date: '2024-02-15', type: 'Valuation Report', cost: 29.99, status: 'completed' },
  { id: 2, address: '12 River Road, Oxford OX1', date: '2024-02-14', type: 'Market Analysis', cost: 19.99, status: 'completed' },
  { id: 3, address: '89 High Street, Cambridge CB2', date: '2024-02-12', type: 'Comparables', cost: 14.99, status: 'completed' },
];

const mockBillingHistory = [
  { id: 1, date: '2024-02-01', description: 'Monthly Subscription - Agent Pro', amount: 79.00, status: 'paid' },
  { id: 2, date: '2024-02-15', description: 'Valuation Report - 56 Park Avenue', amount: 29.99, status: 'paid' },
  { id: 3, date: '2024-01-01', description: 'Monthly Subscription - Agent Pro', amount: 79.00, status: 'paid' },
];

const mockAdPerformance = {
  overview: {
    totalViews: 15840,
    totalClicks: 1945,
    clickRate: 12.3,
    enquiries: 287,
    replied: 268,
    responseRate: 93.4,
    viewings: 84,
    deals: 12,
  },
  recentEnquiries: [
    { id: 1, name: 'James Wilson', property: '42 Primrose Hill', date: '1 hour ago', status: 'new', type: 'Viewing Request' },
    { id: 2, name: 'Sophie Clark', property: '18 Kensington Gardens', date: '3 hours ago', status: 'replied', type: 'Price Enquiry' },
    { id: 3, name: 'Robert Hughes', property: '7 Richmond Terrace', date: '1 day ago', status: 'viewing-booked', type: 'Viewing Request' },
    { id: 4, name: 'Emily Brown', property: '42 Primrose Hill', date: '2 days ago', status: 'offer', type: 'Offer Submitted' },
  ]
};

const mockServices = [
  { id: 1, name: 'Property Sales', active: true, listings: 28, avgCommission: '1.5%' },
  { id: 2, name: 'Lettings', active: true, listings: 15, avgCommission: '10%' },
  { id: 3, name: 'Property Management', active: true, properties: 42, avgFee: '12%' },
  { id: 4, name: 'Commercial', active: false, listings: 5, avgCommission: '2%' },
];

const mockAIInsights = [
  { id: 1, type: 'pricing', title: 'Pricing Recommendation', description: '42 Primrose Hill may be overpriced by 3-5% based on recent comparables', impact: 'warning' },
  { id: 2, type: 'opportunity', title: 'Hot Lead Alert', description: 'James Wilson has viewed 3 similar properties - high intent buyer', impact: 'positive' },
  { id: 3, type: 'market', title: 'Market Insight', description: 'London W2 demand up 15% this month - consider increasing marketing', impact: 'positive' },
];

const mockSavedProperties = [
  { id: 1, address: '42 Primrose Hill, London NW3', value: 1450000, type: 'Terraced', beds: 4, notes: 'Prime listing - vendor motivated' },
  { id: 2, address: '18 Kensington Gardens, London W2', value: 2350000, type: 'Semi-Detached', beds: 5, notes: 'Offer received - awaiting response' },
  { id: 3, address: '7 Richmond Terrace, Brighton BN1', value: 520000, type: 'Flat', beds: 2, notes: 'Rental - reliable tenant' },
];

const AgentDashboard = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [compareProperties, setCompareProperties] = useState([]);
  const [aiQuery, setAiQuery] = useState('');
  const [userNotes, setUserNotes] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const totalSpent = mockBillingHistory.reduce((sum, b) => sum + b.amount, 0);
  const totalSearches = mockSearchHistory.length;
  const activeListings = mockListings.filter(l => l.status === 'active').length;
  const soldListings = mockListings.filter(l => l.status === 'sold').length;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <CardTitle>Estate Agent Portal</CardTitle>
            <CardDescription>Please sign in to access your dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/get-started">
              <Button className="w-full bg-gradient-to-r from-teal-600 to-blue-500 hover:from-teal-700 hover:to-blue-600 text-white">
                Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'listings', label: 'My Listings', icon: Home },
    { id: 'searches', label: 'Property Searches', icon: FileSearch },
    { id: 'billing', label: 'Billing & Usage', icon: CreditCard },
    { id: 'data-analysis', label: 'Data Analysis', icon: PieChart },
    { id: 'ai-insights', label: 'AI Insights', icon: Brain },
    { id: 'compare', label: 'Compare Properties', icon: GitCompare },
    { id: 'my-notes', label: 'My Notes', icon: PenLine },
    { id: 'manage-ad', label: 'Manage Ad', icon: Megaphone },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
              <div className="flex space-x-3">
                <Button variant="outline">
                  <Search className="w-4 h-4 mr-2" />
                  Property Search
                </Button>
                <Button className="bg-gradient-to-r from-teal-600 to-blue-500 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Listing
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-6 gap-4">
              <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white">
                <CardContent className="p-4">
                  <Home className="w-5 h-5 text-teal-200 mb-2" />
                  <p className="text-2xl font-bold">{mockListings.length}</p>
                  <p className="text-sm text-teal-200">Total Listings</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <CheckCircle2 className="w-5 h-5 text-green-200 mb-2" />
                  <p className="text-2xl font-bold">{activeListings}</p>
                  <p className="text-sm text-green-200">Active</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white">
                <CardContent className="p-4">
                  <Clock className="w-5 h-5 text-amber-200 mb-2" />
                  <p className="text-2xl font-bold">{mockListings.filter(l => l.status === 'under-offer').length}</p>
                  <p className="text-sm text-amber-200">Under Offer</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4">
                  <Trophy className="w-5 h-5 text-purple-200 mb-2" />
                  <p className="text-2xl font-bold">{soldListings}</p>
                  <p className="text-sm text-purple-200">Sold/Let</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Eye className="w-5 h-5 text-blue-500 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.totalViews.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Total Views</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <MessageSquare className="w-5 h-5 text-red-500 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.enquiries}</p>
                  <p className="text-sm text-gray-500">Enquiries</p>
                </CardContent>
              </Card>
            </div>

            {/* AI Insights Quick View */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Brain className="w-5 h-5 text-teal-600" />
                    <CardTitle className="text-base">AI Market Insights</CardTitle>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('ai-insights')}>
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {mockAIInsights.map((insight) => (
                    <div 
                      key={insight.id}
                      className={`p-4 rounded-lg border-2 ${
                        insight.impact === 'positive' ? 'bg-green-50 border-green-200' :
                        insight.impact === 'warning' ? 'bg-amber-50 border-amber-200' :
                        'bg-blue-50 border-blue-200'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        {insight.impact === 'positive' ? (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        ) : insight.impact === 'warning' ? (
                          <AlertCircle className="w-4 h-4 text-amber-600" />
                        ) : (
                          <Lightbulb className="w-4 h-4 text-blue-600" />
                        )}
                        <p className="font-medium text-sm">{insight.title}</p>
                      </div>
                      <p className="text-sm text-gray-600">{insight.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Listings & Enquiries */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">My Listings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockListings.slice(0, 4).map((listing) => (
                      <div key={listing.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <img src={listing.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <p className="font-medium text-sm">{listing.address.split(',')[0]}</p>
                            <p className="text-xs text-gray-500">{listing.beds} beds • {listing.views} views</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">
                            {listing.type === 'To Let' ? `£${listing.price}/mo` : `£${(listing.price / 1000).toFixed(0)}k`}
                          </p>
                          <Badge className={`text-xs ${
                            listing.status === 'active' ? 'bg-green-100 text-green-700' :
                            listing.status === 'under-offer' ? 'bg-amber-100 text-amber-700' :
                            'bg-purple-100 text-purple-700'
                          } border-0`}>
                            {listing.status === 'under-offer' ? 'Under Offer' : listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Recent Enquiries</CardTitle>
                    <Badge className="bg-red-100 text-red-700 border-0">1 New</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockAdPerformance.recentEnquiries.map((enquiry) => (
                      <div key={enquiry.id} className={`p-3 rounded-lg border ${enquiry.status === 'new' ? 'bg-blue-50 border-blue-200' : enquiry.status === 'offer' ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                              {enquiry.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{enquiry.name}</p>
                              <p className="text-xs text-gray-500">{enquiry.property}</p>
                            </div>
                          </div>
                          <Badge className={`text-xs ${
                            enquiry.status === 'new' ? 'bg-blue-100 text-blue-700' :
                            enquiry.status === 'offer' ? 'bg-green-100 text-green-700' :
                            enquiry.status === 'viewing-booked' ? 'bg-purple-100 text-purple-700' :
                            'bg-gray-100 text-gray-700'
                          } border-0`}>
                            {enquiry.type}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'listings':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">My Listings</h2>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                  {['All', 'Active', 'Under Offer', 'Sold'].map((filter) => (
                    <button key={filter} className="px-3 py-1 text-sm rounded-md hover:bg-white transition-all">
                      {filter}
                    </button>
                  ))}
                </div>
                <Button className="bg-gradient-to-r from-teal-600 to-blue-500 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Listing
                </Button>
              </div>
            </div>

            {/* Listings Grid */}
            <div className="grid grid-cols-2 gap-6">
              {mockListings.map((listing) => (
                <Card key={listing.id} className="overflow-hidden">
                  <div className="relative h-48">
                    <img src={listing.image} alt="" className="w-full h-full object-cover" />
                    <Badge className={`absolute top-3 left-3 ${
                      listing.status === 'active' ? 'bg-green-500' :
                      listing.status === 'under-offer' ? 'bg-amber-500' :
                      'bg-purple-500'
                    } text-white border-0`}>
                      {listing.type}
                    </Badge>
                    <Badge className={`absolute top-3 right-3 ${
                      listing.status === 'active' ? 'bg-green-100 text-green-700' :
                      listing.status === 'under-offer' ? 'bg-amber-100 text-amber-700' :
                      'bg-purple-100 text-purple-700'
                    } border-0`}>
                      {listing.status === 'under-offer' ? 'Under Offer' : listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-1">{listing.address.split(',')[0]}</h3>
                    <p className="text-sm text-gray-500 mb-3">{listing.address.split(',').slice(1).join(',').trim()}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xl font-bold text-teal-600">
                        {listing.type === 'To Let' ? `£${listing.price}/mo` : `£${(listing.price / 1000000).toFixed(2)}M`}
                      </p>
                      <p className="text-sm text-gray-500">{listing.beds} beds</p>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center"><Eye className="w-4 h-4 mr-1" />{listing.views}</span>
                        <span className="flex items-center"><MessageSquare className="w-4 h-4 mr-1" />{listing.enquiries}</span>
                      </div>
                      <Button variant="outline" size="sm">Manage</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'searches':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Property Searches</h2>
              <Button className="bg-gradient-to-r from-teal-600 to-blue-500 text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Search
              </Button>
            </div>

            {/* Search Stats */}
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Total Searches</p>
                  <p className="text-2xl font-bold">{totalSearches}</p>
                </CardContent>
              </Card>
              <Card className="bg-teal-50 border-teal-200">
                <CardContent className="p-4">
                  <p className="text-sm text-teal-600">Reports Generated</p>
                  <p className="text-2xl font-bold text-teal-700">{mockSearchHistory.filter(s => s.type === 'Valuation Report').length}</p>
                </CardContent>
              </Card>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <p className="text-sm text-blue-600">Market Analyses</p>
                  <p className="text-2xl font-bold text-blue-700">{mockSearchHistory.filter(s => s.type === 'Market Analysis').length}</p>
                </CardContent>
              </Card>
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <p className="text-sm text-green-600">Total Spent</p>
                  <p className="text-2xl font-bold text-green-700">£{mockSearchHistory.reduce((s, r) => s + r.cost, 0).toFixed(2)}</p>
                </CardContent>
              </Card>
            </div>

            {/* Search History */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Search History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockSearchHistory.map((search) => (
                    <div key={search.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-teal-600" />
                        </div>
                        <div>
                          <p className="font-medium">{search.address}</p>
                          <p className="text-sm text-gray-500">{search.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge className="bg-teal-100 text-teal-700 border-0">{search.type}</Badge>
                        <p className="font-semibold">£{search.cost}</p>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'billing':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Billing & Usage</h2>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Invoice
              </Button>
            </div>

            {/* Billing Summary */}
            <div className="grid grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white col-span-2">
                <CardContent className="p-6">
                  <p className="text-sm text-teal-200">Current Plan</p>
                  <p className="text-3xl font-bold mt-1">Agent Pro</p>
                  <p className="text-lg text-teal-200 mt-2">£79/month</p>
                  <Button className="mt-4 bg-white text-teal-600 hover:bg-teal-50">
                    Upgrade Plan
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-gray-600">This Month</p>
                  <p className="text-3xl font-bold mt-1">£{mockBillingHistory.filter(b => b.date.startsWith('2024-02')).reduce((s, b) => s + b.amount, 0).toFixed(2)}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-gray-600">Commission YTD</p>
                  <p className="text-3xl font-bold mt-1">£24,500</p>
                </CardContent>
              </Card>
            </div>

            {/* Usage Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Usage Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Active Listings', used: 4, included: 25, extra: 0 },
                    { name: 'Valuation Reports', used: 3, included: 10, extra: 0 },
                    { name: 'Market Analyses', used: 1, included: 5, extra: 0 },
                    { name: 'AI Queries', used: 22, included: 100, extra: 0 },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-sm text-gray-500">{item.used} / {item.included}</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500 rounded-full" style={{ width: `${(item.used / item.included) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Billing History */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockBillingHistory.map((bill) => (
                    <div key={bill.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <Receipt className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">{bill.description}</p>
                          <p className="text-sm text-gray-500">{bill.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <p className="font-semibold">£{bill.amount.toFixed(2)}</p>
                        <Badge className="bg-green-100 text-green-700 border-0">Paid</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'data-analysis':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Data Analysis</h2>
              <Button className="bg-gradient-to-r from-teal-600 to-blue-500 text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Analysis
              </Button>
            </div>

            {/* Market Stats */}
            <div className="grid grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <TrendingUp className="w-5 h-5 text-green-200 mb-2" />
                  <p className="text-2xl font-bold">+3.8%</p>
                  <p className="text-sm text-green-200">Your Area Growth</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <PoundSterling className="w-5 h-5 text-blue-200 mb-2" />
                  <p className="text-2xl font-bold">£585k</p>
                  <p className="text-sm text-blue-200">Avg Listing Price</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Clock className="w-5 h-5 text-amber-500 mb-2" />
                  <p className="text-2xl font-bold">28 days</p>
                  <p className="text-sm text-gray-500">Avg Time to Sale</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Percent className="w-5 h-5 text-teal-500 mb-2" />
                  <p className="text-2xl font-bold">97.2%</p>
                  <p className="text-sm text-gray-500">Asking Price Achieved</p>
                </CardContent>
              </Card>
            </div>

            {/* Your Listings Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Your Listings Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockListings.map((listing) => (
                    <div key={listing.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img src={listing.image} alt="" className="w-16 h-12 rounded object-cover" />
                        <div>
                          <p className="font-medium">{listing.address.split(',')[0]}</p>
                          <p className="text-sm text-gray-500">{listing.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-8">
                        <div className="text-center">
                          <p className="text-lg font-bold">{listing.views}</p>
                          <p className="text-xs text-gray-500">Views</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold">{listing.enquiries}</p>
                          <p className="text-xs text-gray-500">Enquiries</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold">{((listing.enquiries / listing.views) * 100).toFixed(1)}%</p>
                          <p className="text-xs text-gray-500">Conv. Rate</p>
                        </div>
                        <Badge className={`${listing.status === 'active' ? 'bg-green-100 text-green-700' : listing.status === 'under-offer' ? 'bg-amber-100 text-amber-700' : 'bg-purple-100 text-purple-700'} border-0`}>
                          {listing.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'ai-insights':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">AI Insights</h2>
              <Badge className="bg-teal-100 text-teal-700 border-0">22 / 100 queries used</Badge>
            </div>

            {/* AI Query */}
            <Card className="bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="w-6 h-6 text-teal-600" />
                  <h3 className="text-lg font-semibold">Ask AI About Your Listings</h3>
                </div>
                <div className="flex space-x-3">
                  <Input 
                    placeholder="E.g., How should I price 42 Primrose Hill based on recent sales?"
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button className="bg-gradient-to-r from-teal-600 to-blue-500 text-white">
                    <Brain className="w-4 h-4 mr-2" />
                    Analyze
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge className="bg-white cursor-pointer hover:bg-teal-100">Pricing recommendation</Badge>
                  <Badge className="bg-white cursor-pointer hover:bg-teal-100">Market comparison</Badge>
                  <Badge className="bg-white cursor-pointer hover:bg-teal-100">Buyer analysis</Badge>
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <div className="grid grid-cols-3 gap-4">
              {mockAIInsights.map((insight) => (
                <Card key={insight.id} className={insight.impact === 'positive' ? 'bg-green-50 border-green-200' : insight.impact === 'warning' ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-200'}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      {insight.impact === 'positive' ? <TrendingUp className="w-5 h-5 text-green-600" /> : <AlertCircle className="w-5 h-5 text-amber-600" />}
                      <p className="font-semibold">{insight.title}</p>
                    </div>
                    <p className="text-sm text-gray-600">{insight.description}</p>
                    <Button variant="link" className="p-0 mt-3 text-teal-600">Learn more →</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'compare':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Compare Properties</h2>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Select Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4">
                  {mockListings.map((listing) => (
                    <div 
                      key={listing.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        compareProperties.includes(listing.id) ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-teal-300'
                      }`}
                      onClick={() => {
                        if (compareProperties.includes(listing.id)) {
                          setCompareProperties(compareProperties.filter(id => id !== listing.id));
                        } else if (compareProperties.length < 3) {
                          setCompareProperties([...compareProperties, listing.id]);
                        }
                      }}
                    >
                      <img src={listing.image} alt="" className="w-full h-20 rounded object-cover mb-2" />
                      <p className="font-medium text-sm">{listing.address.split(',')[0]}</p>
                      <p className="text-lg font-bold text-teal-600 mt-1">
                        {listing.type === 'To Let' ? `£${listing.price}/mo` : `£${(listing.price / 1000000).toFixed(2)}M`}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {compareProperties.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Metric</th>
                        {compareProperties.map(id => {
                          const listing = mockListings.find(l => l.id === id);
                          return <th key={id} className="text-left py-3 px-4">{listing?.address.split(',')[0]}</th>;
                        })}
                      </tr>
                    </thead>
                    <tbody>
                      {['price', 'beds', 'views', 'enquiries', 'status'].map((key) => (
                        <tr key={key} className="border-b">
                          <td className="py-3 px-4 text-gray-600 capitalize">{key}</td>
                          {compareProperties.map(id => {
                            const listing = mockListings.find(l => l.id === id);
                            let value = listing?.[key];
                            if (key === 'price') value = listing?.type === 'To Let' ? `£${value}/mo` : `£${(value / 1000).toFixed(0)}k`;
                            return <td key={id} className="py-3 px-4 font-medium">{value}</td>;
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 'my-notes':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">My Notes</h2>
              <Button className="bg-gradient-to-r from-teal-600 to-blue-500 text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Note
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Note</CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  className="w-full h-32 p-3 border rounded-lg resize-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Add notes about clients, properties, or market observations..."
                  value={userNotes}
                  onChange={(e) => setUserNotes(e.target.value)}
                />
                <div className="flex justify-end mt-3">
                  <Button className="bg-teal-600 text-white">
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Saved Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { title: 'Client: Wilson Family', date: '2024-02-15', content: 'Looking for 4-bed in NW3, budget £1.5M, motivated buyer' },
                    { title: '42 Primrose Hill - Vendor Notes', date: '2024-02-10', content: 'Vendor motivated, will accept £1.4M. Moving abroad.' },
                  ].map((note, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">{note.title}</p>
                        <p className="text-xs text-gray-500">{note.date}</p>
                      </div>
                      <p className="text-sm text-gray-600">{note.content}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'manage-ad':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Manage Your Ad</h2>
              <div className="flex space-x-3">
                <Button variant="outline"><Eye className="w-4 h-4 mr-2" />Preview</Button>
                <Button className="bg-gradient-to-r from-teal-600 to-blue-500 text-white">
                  <Zap className="w-4 h-4 mr-2" />
                  Boost Ad
                </Button>
              </div>
            </div>

            {/* Performance Cards */}
            <div className="grid grid-cols-5 gap-4">
              <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white">
                <CardContent className="p-4">
                  <Eye className="w-5 h-5 text-teal-200 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.totalViews.toLocaleString()}</p>
                  <p className="text-sm text-teal-200">Views</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <MousePointer className="w-5 h-5 text-blue-200 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.totalClicks}</p>
                  <p className="text-sm text-blue-200">Clicks</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white">
                <CardContent className="p-4">
                  <MessageSquare className="w-5 h-5 text-amber-200 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.enquiries}</p>
                  <p className="text-sm text-amber-200">Enquiries</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <Calendar className="w-5 h-5 text-green-200 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.viewings}</p>
                  <p className="text-sm text-green-200">Viewings</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4">
                  <Trophy className="w-5 h-5 text-purple-200 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.deals}</p>
                  <p className="text-sm text-purple-200">Deals</p>
                </CardContent>
              </Card>
            </div>

            {/* Services & Enquiries */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Services Offered</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockServices.map((service) => (
                      <div key={service.id} className={`p-3 rounded-lg border-2 ${service.active ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200 opacity-60'}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {service.active ? <ToggleRight className="w-5 h-5 text-green-500" /> : <ToggleLeft className="w-5 h-5 text-gray-400" />}
                            <span className="font-medium text-sm">{service.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-teal-600">{service.listings || service.properties} {service.listings ? 'listings' : 'properties'}</p>
                            <p className="text-xs text-gray-500">{service.avgCommission || service.avgFee}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Recent Enquiries</CardTitle>
                    <Badge className="bg-red-100 text-red-700 border-0">1 New</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockAdPerformance.recentEnquiries.map((enquiry) => (
                      <div key={enquiry.id} className={`p-3 rounded-lg border ${enquiry.status === 'new' ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                              {enquiry.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{enquiry.name}</p>
                              <p className="text-xs text-gray-500">{enquiry.property}</p>
                            </div>
                          </div>
                          <Badge className={`text-xs ${enquiry.status === 'new' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'} border-0`}>
                            {enquiry.type}
                          </Badge>
                        </div>
                        {enquiry.status === 'new' && (
                          <Button size="sm" className="w-full h-8 text-xs bg-teal-600 text-white mt-2">Reply</Button>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Agency Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Agency Name</label>
                    <Input defaultValue={user?.companyName || 'Premier Properties'} className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Contact Name</label>
                    <Input defaultValue={user?.fullName || ''} className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <Input defaultValue={user?.email || ''} className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Phone</label>
                    <Input defaultValue="020 7123 4567" className="mt-1" />
                  </div>
                </div>
                <Button>Save Changes</Button>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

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
              <Badge className="bg-teal-100 text-teal-700 border-0">Estate Agent</Badge>
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">2</span>
              </Button>
              <div className="flex items-center space-x-3 pl-4 border-l">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user?.fullName?.charAt(0) || 'A'}
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{user?.companyName || user?.fullName || 'Agent'}</p>
                  <p className="text-xs text-gray-500">Estate Agent</p>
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
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                  activeTab === item.id 
                    ? 'bg-teal-50 text-teal-600 font-medium' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-teal-600' : 'text-gray-500'}`} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AgentDashboard;
