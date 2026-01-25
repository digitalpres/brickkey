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
  CreditCard, History, BookOpen, PenLine, Save
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Mock data for professional dashboard
const mockSearchHistory = [
  { id: 1, address: '42 Primrose Hill, London NW3 3AB', date: '2024-02-15', type: 'Full Report', cost: 29.99, status: 'completed' },
  { id: 2, address: '18 Kensington Gardens, London W2 4BH', date: '2024-02-14', type: 'Valuation', cost: 19.99, status: 'completed' },
  { id: 3, address: '7 Richmond Terrace, Brighton BN1 4EF', date: '2024-02-13', type: 'Full Report', cost: 29.99, status: 'completed' },
  { id: 4, address: '23 Oak Lane, Manchester M20 3LP', date: '2024-02-12', type: 'Comparables', cost: 14.99, status: 'completed' },
  { id: 5, address: '156 High Street, Bristol BS1 2AW', date: '2024-02-10', type: 'Full Report', cost: 29.99, status: 'completed' },
];

const mockBillingHistory = [
  { id: 1, date: '2024-02-01', description: 'Monthly Subscription - Professional', amount: 49.00, status: 'paid' },
  { id: 2, date: '2024-02-15', description: 'Full Report - 42 Primrose Hill', amount: 29.99, status: 'paid' },
  { id: 3, date: '2024-02-14', description: 'Valuation Report - 18 Kensington', amount: 19.99, status: 'paid' },
  { id: 4, date: '2024-01-01', description: 'Monthly Subscription - Professional', amount: 49.00, status: 'paid' },
];

const mockAdPerformance = {
  overview: {
    totalViews: 8420,
    totalClicks: 945,
    clickRate: 11.2,
    enquiries: 156,
    replied: 142,
    responseRate: 91.0,
    clientsWon: 28,
    conversionRate: 17.9,
  },
  recentEnquiries: [
    { id: 1, name: 'Sarah Mitchell', project: 'Property Valuation', area: 'London SW', date: '3 hours ago', status: 'new', type: 'Residential' },
    { id: 2, name: 'James Cooper', project: 'Survey Report', area: 'Surrey', date: '1 day ago', status: 'replied', type: 'Commercial' },
    { id: 3, name: 'Lisa Brown', project: 'Investment Analysis', area: 'London E', date: '2 days ago', status: 'won', type: 'Residential' },
  ]
};

const mockServices = [
  { id: 1, name: 'Property Valuations', active: true, enquiries: 52, avgFee: '£450' },
  { id: 2, name: 'RICS Surveys', active: true, enquiries: 38, avgFee: '£650' },
  { id: 3, name: 'Investment Analysis', active: true, enquiries: 24, avgFee: '£350' },
  { id: 4, name: 'Portfolio Review', active: false, enquiries: 12, avgFee: '£800' },
];

const mockSavedProperties = [
  { id: 1, address: '42 Primrose Hill, London NW3 3AB', value: 1450000, type: 'Terraced', beds: 4, notes: 'Good investment potential' },
  { id: 2, address: '18 Kensington Gardens, London W2 4BH', value: 2350000, type: 'Semi-Detached', beds: 5, notes: 'Premium location' },
  { id: 3, address: '7 Richmond Terrace, Brighton BN1 4EF', value: 520000, type: 'Flat', beds: 2, notes: 'Coastal location, rental yield 5.2%' },
];

const mockAIInsights = [
  { id: 1, type: 'trend', title: 'Market Trend Alert', description: 'London NW3 prices up 4.2% in last quarter', impact: 'positive' },
  { id: 2, type: 'opportunity', title: 'Investment Opportunity', description: 'Brighton coastal properties showing strong rental yields', impact: 'positive' },
  { id: 3, type: 'warning', title: 'Risk Assessment', description: 'Manchester M20 showing signs of price correction', impact: 'warning' },
];

const ProfessionalDashboard = () => {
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

  // Calculate stats
  const totalSpent = mockBillingHistory.reduce((sum, b) => sum + b.amount, 0);
  const totalSearches = mockSearchHistory.length;
  const thisMonthSearches = mockSearchHistory.filter(s => s.date.startsWith('2024-02')).length;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <CardTitle>Professional Portal</CardTitle>
            <CardDescription>Please sign in to access your dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/get-started">
              <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white">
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
              <Button className="bg-gradient-to-r from-purple-600 to-blue-500 text-white">
                <Search className="w-4 h-4 mr-2" />
                New Property Search
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-5 gap-4">
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4">
                  <FileSearch className="w-5 h-5 text-purple-200 mb-2" />
                  <p className="text-2xl font-bold">{totalSearches}</p>
                  <p className="text-sm text-purple-200">Total Searches</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <Calendar className="w-5 h-5 text-blue-200 mb-2" />
                  <p className="text-2xl font-bold">{thisMonthSearches}</p>
                  <p className="text-sm text-blue-200">This Month</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <PoundSterling className="w-5 h-5 text-green-200 mb-2" />
                  <p className="text-2xl font-bold">£{totalSpent.toFixed(0)}</p>
                  <p className="text-sm text-green-200">Total Spent</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Layers className="w-5 h-5 text-amber-500 mb-2" />
                  <p className="text-2xl font-bold">{mockSavedProperties.length}</p>
                  <p className="text-sm text-gray-500">Saved Properties</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Trophy className="w-5 h-5 text-red-500 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.clientsWon}</p>
                  <p className="text-sm text-gray-500">Clients Won</p>
                </CardContent>
              </Card>
            </div>

            {/* AI Insights Quick View */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Brain className="w-5 h-5 text-purple-600" />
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

            {/* Recent Searches & Saved Properties */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Recent Searches</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockSearchHistory.slice(0, 4).map((search) => (
                      <div key={search.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Home className="w-5 h-5 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{search.address.split(',')[0]}</p>
                            <p className="text-xs text-gray-500">{search.type} • {search.date}</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-700 border-0">£{search.cost}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Saved Properties</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockSavedProperties.map((property) => (
                      <div key={property.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{property.address.split(',')[0]}</p>
                            <p className="text-xs text-gray-500">{property.type} • {property.beds} beds</p>
                          </div>
                        </div>
                        <p className="font-semibold text-green-600">£{(property.value / 1000000).toFixed(2)}M</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'searches':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Property Searches</h2>
              <div className="flex items-center space-x-3">
                <div className="relative w-80">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input placeholder="Search by address..." className="pl-10" />
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-500 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Search
                </Button>
              </div>
            </div>

            {/* Search Stats */}
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Total Searches</p>
                  <p className="text-2xl font-bold">{totalSearches}</p>
                </CardContent>
              </Card>
              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-4">
                  <p className="text-sm text-purple-600">Full Reports</p>
                  <p className="text-2xl font-bold text-purple-700">{mockSearchHistory.filter(s => s.type === 'Full Report').length}</p>
                </CardContent>
              </Card>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <p className="text-sm text-blue-600">Valuations</p>
                  <p className="text-2xl font-bold text-blue-700">{mockSearchHistory.filter(s => s.type === 'Valuation').length}</p>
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
                    <div key={search.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium">{search.address}</p>
                          <p className="text-sm text-gray-500">{search.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge className="bg-purple-100 text-purple-700 border-0">{search.type}</Badge>
                        <p className="font-semibold">£{search.cost}</p>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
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
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white col-span-2">
                <CardContent className="p-6">
                  <p className="text-sm text-purple-200">Current Plan</p>
                  <p className="text-3xl font-bold mt-1">Professional</p>
                  <p className="text-lg text-purple-200 mt-2">£49/month</p>
                  <Button className="mt-4 bg-white text-purple-600 hover:bg-purple-50">
                    Upgrade Plan
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-gray-600">This Month</p>
                  <p className="text-3xl font-bold mt-1">£{mockBillingHistory.filter(b => b.date.startsWith('2024-02')).reduce((s, b) => s + b.amount, 0).toFixed(2)}</p>
                  <p className="text-sm text-gray-500 mt-2">3 reports purchased</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-gray-600">Total Spent</p>
                  <p className="text-3xl font-bold mt-1">£{totalSpent.toFixed(2)}</p>
                  <p className="text-sm text-gray-500 mt-2">All time</p>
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
                    { name: 'Full Reports', used: 3, included: 5, extra: 0 },
                    { name: 'Valuations', used: 1, included: 10, extra: 0 },
                    { name: 'Comparables', used: 1, included: 20, extra: 0 },
                    { name: 'AI Queries', used: 15, included: 50, extra: 0 },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{item.name}</span>
                          <span className="text-sm text-gray-500">{item.used} / {item.included}</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-purple-500 rounded-full"
                            style={{ width: `${(item.used / item.included) * 100}%` }}
                          />
                        </div>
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
              <div className="flex items-center space-x-3">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-500 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Analysis
                </Button>
              </div>
            </div>

            {/* Market Overview */}
            <div className="grid grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <TrendingUp className="w-5 h-5 text-green-200 mb-2" />
                  <p className="text-2xl font-bold">+4.2%</p>
                  <p className="text-sm text-green-200">Avg Price Change (3m)</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <Home className="w-5 h-5 text-blue-200 mb-2" />
                  <p className="text-2xl font-bold">£485,000</p>
                  <p className="text-sm text-blue-200">Avg Property Value</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Clock className="w-5 h-5 text-amber-500 mb-2" />
                  <p className="text-2xl font-bold">34 days</p>
                  <p className="text-sm text-gray-500">Avg Time on Market</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Calculator className="w-5 h-5 text-purple-500 mb-2" />
                  <p className="text-2xl font-bold">5.1%</p>
                  <p className="text-sm text-gray-500">Avg Rental Yield</p>
                </CardContent>
              </Card>
            </div>

            {/* Area Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Area Price Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { area: 'London NW3', avgPrice: 1250000, change: 5.2, transactions: 45 },
                    { area: 'London W2', avgPrice: 1850000, change: 3.8, transactions: 32 },
                    { area: 'Brighton BN1', avgPrice: 485000, change: 4.5, transactions: 78 },
                    { area: 'Manchester M20', avgPrice: 320000, change: -1.2, transactions: 124 },
                    { area: 'Bristol BS1', avgPrice: 425000, change: 2.9, transactions: 56 },
                  ].map((area, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium">{area.area}</p>
                          <p className="text-sm text-gray-500">{area.transactions} transactions</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <p className="font-semibold">£{(area.avgPrice / 1000).toFixed(0)}k</p>
                          <p className="text-xs text-gray-500">Avg price</p>
                        </div>
                        <div className={`flex items-center ${area.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {area.change >= 0 ? (
                            <ArrowUpRight className="w-4 h-4 mr-1" />
                          ) : (
                            <ArrowDownRight className="w-4 h-4 mr-1" />
                          )}
                          <span className="font-semibold">{Math.abs(area.change)}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Property Type Analysis */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">By Property Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { type: 'Detached', avgPrice: 650000, share: 25 },
                      { type: 'Semi-Detached', avgPrice: 420000, share: 30 },
                      { type: 'Terraced', avgPrice: 350000, share: 28 },
                      { type: 'Flat', avgPrice: 280000, share: 17 },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-sm">{item.type}</span>
                        <div className="flex items-center space-x-4">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${item.share}%` }} />
                          </div>
                          <span className="text-sm font-medium w-20 text-right">£{(item.avgPrice / 1000).toFixed(0)}k</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">By Bedroom Count</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { beds: '1 Bed', avgPrice: 220000, share: 15 },
                      { beds: '2 Bed', avgPrice: 320000, share: 30 },
                      { beds: '3 Bed', avgPrice: 450000, share: 35 },
                      { beds: '4+ Bed', avgPrice: 680000, share: 20 },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-sm">{item.beds}</span>
                        <div className="flex items-center space-x-4">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${item.share}%` }} />
                          </div>
                          <span className="text-sm font-medium w-20 text-right">£{(item.avgPrice / 1000).toFixed(0)}k</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'ai-insights':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">AI Insights</h2>
              <Badge className="bg-purple-100 text-purple-700 border-0">35 / 50 queries used this month</Badge>
            </div>

            {/* AI Query Input */}
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                  <h3 className="text-lg font-semibold">Ask AI About Properties</h3>
                </div>
                <div className="flex space-x-3">
                  <Input 
                    placeholder="E.g., What's the investment potential in London NW3 for 3-bed properties?"
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button className="bg-gradient-to-r from-purple-600 to-blue-500 text-white">
                    <Brain className="w-4 h-4 mr-2" />
                    Analyze
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge className="bg-white cursor-pointer hover:bg-purple-100">Market trends in London</Badge>
                  <Badge className="bg-white cursor-pointer hover:bg-purple-100">Best areas for rental yield</Badge>
                  <Badge className="bg-white cursor-pointer hover:bg-purple-100">Price predictions 2024</Badge>
                  <Badge className="bg-white cursor-pointer hover:bg-purple-100">Compare NW3 vs W2</Badge>
                </div>
              </CardContent>
            </Card>

            {/* AI Insights Cards */}
            <div className="grid grid-cols-3 gap-4">
              {mockAIInsights.map((insight) => (
                <Card 
                  key={insight.id}
                  className={`${
                    insight.impact === 'positive' ? 'bg-green-50 border-green-200' :
                    insight.impact === 'warning' ? 'bg-amber-50 border-amber-200' :
                    'bg-blue-50 border-blue-200'
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      {insight.impact === 'positive' ? (
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      ) : insight.impact === 'warning' ? (
                        <AlertCircle className="w-5 h-5 text-amber-600" />
                      ) : (
                        <Lightbulb className="w-5 h-5 text-blue-600" />
                      )}
                      <p className="font-semibold">{insight.title}</p>
                    </div>
                    <p className="text-sm text-gray-600">{insight.description}</p>
                    <Button variant="link" className="p-0 mt-3 text-purple-600">
                      Learn more →
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* AI Generated Report */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">AI Market Analysis Report</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">London NW3 Market Overview</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      Based on analysis of 245 transactions in the past 6 months, the NW3 postcode shows strong 
                      growth indicators with an average price increase of 4.2% quarter-on-quarter.
                    </p>
                    <h4 className="font-semibold mb-2">Key Findings:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• 3-4 bedroom properties showing highest demand (+12% transactions YoY)</li>
                      <li>• Average time on market reduced to 28 days (from 42 days last year)</li>
                      <li>• Premium for properties within 0.5mi of Primrose Hill park: +8-12%</li>
                      <li>• Rental yields averaging 4.8% for 2-bed flats</li>
                    </ul>
                    <h4 className="font-semibold mt-4 mb-2">Investment Recommendation:</h4>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium text-green-600">POSITIVE OUTLOOK</span> - The area presents 
                      good investment potential, particularly for family homes. Consider properties requiring 
                      modernization for best value uplift opportunities.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'compare':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Compare Properties</h2>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Comparison
              </Button>
            </div>

            {/* Property Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Select Properties to Compare</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {mockSavedProperties.map((property) => (
                    <div 
                      key={property.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        compareProperties.includes(property.id)
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                      onClick={() => {
                        if (compareProperties.includes(property.id)) {
                          setCompareProperties(compareProperties.filter(id => id !== property.id));
                        } else if (compareProperties.length < 3) {
                          setCompareProperties([...compareProperties, property.id]);
                        }
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Home className="w-5 h-5 text-purple-600" />
                        {compareProperties.includes(property.id) && (
                          <CheckCircle2 className="w-5 h-5 text-purple-600" />
                        )}
                      </div>
                      <p className="font-medium text-sm">{property.address.split(',')[0]}</p>
                      <p className="text-xs text-gray-500">{property.type} • {property.beds} beds</p>
                      <p className="text-lg font-bold text-green-600 mt-2">£{(property.value / 1000000).toFixed(2)}M</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Comparison Table */}
            {compareProperties.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Property Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Metric</th>
                          {compareProperties.map(id => {
                            const prop = mockSavedProperties.find(p => p.id === id);
                            return (
                              <th key={id} className="text-left py-3 px-4 font-medium">
                                {prop?.address.split(',')[0]}
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { label: 'Value', key: 'value', format: (v) => `£${(v / 1000000).toFixed(2)}M` },
                          { label: 'Type', key: 'type' },
                          { label: 'Bedrooms', key: 'beds' },
                          { label: 'Price/sqft', key: 'value', format: (v) => `£${Math.round(v / 1500)}` },
                          { label: 'Est. Rental', key: 'value', format: (v) => `£${Math.round(v * 0.004)}/mo` },
                          { label: 'Yield', key: 'value', format: () => `${(4.5 + Math.random()).toFixed(1)}%` },
                        ].map((row, idx) => (
                          <tr key={idx} className="border-b">
                            <td className="py-3 px-4 text-gray-600">{row.label}</td>
                            {compareProperties.map(id => {
                              const prop = mockSavedProperties.find(p => p.id === id);
                              const value = prop?.[row.key];
                              return (
                                <td key={id} className="py-3 px-4 font-medium">
                                  {row.format ? row.format(value) : value}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 'my-notes':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">My Notes & Reports</h2>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-500 text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Note
              </Button>
            </div>

            {/* Quick Note Input */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Note</CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  className="w-full h-32 p-3 border rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Add your notes, observations, or analysis..."
                  value={userNotes}
                  onChange={(e) => setUserNotes(e.target.value)}
                />
                <div className="flex justify-between items-center mt-3">
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Home className="w-4 h-4 mr-1" />
                      Link Property
                    </Button>
                    <Button variant="outline" size="sm">
                      <Upload className="w-4 h-4 mr-1" />
                      Attach File
                    </Button>
                  </div>
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                    <Save className="w-4 h-4 mr-2" />
                    Save Note
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Saved Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Saved Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: 1, title: 'NW3 Investment Analysis', date: '2024-02-15', property: '42 Primrose Hill', content: 'Strong growth potential, consider for portfolio expansion.' },
                    { id: 2, title: 'Client: Johnson Family', date: '2024-02-14', property: 'Multiple', content: 'Looking for 4-bed detached in W2, budget £2.5M.' },
                    { id: 3, title: 'Market Research Notes', date: '2024-02-10', property: null, content: 'Brighton coastal prices stabilizing after 18-month growth period.' },
                  ].map((note) => (
                    <div key={note.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <BookOpen className="w-5 h-5 text-purple-600" />
                          <div>
                            <p className="font-medium">{note.title}</p>
                            <p className="text-xs text-gray-500">{note.date} {note.property && `• ${note.property}`}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            <PenLine className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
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
              <div className="flex items-center space-x-3">
                <Button variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview Ad
                </Button>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-500 text-white">
                  <Zap className="w-4 h-4 mr-2" />
                  Boost Ad
                </Button>
              </div>
            </div>

            {/* Performance Cards */}
            <div className="grid grid-cols-5 gap-4">
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4">
                  <Eye className="w-5 h-5 text-purple-200 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.totalViews.toLocaleString()}</p>
                  <p className="text-sm text-purple-200">Views</p>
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
                  <Send className="w-5 h-5 text-green-200 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.replied}</p>
                  <p className="text-sm text-green-200">Replied</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
                <CardContent className="p-4">
                  <Trophy className="w-5 h-5 text-red-200 mb-2" />
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.clientsWon}</p>
                  <p className="text-sm text-red-200">Clients Won</p>
                </CardContent>
              </Card>
            </div>

            {/* Services & Enquiries */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Services Offered</CardTitle>
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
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
                            <p className="text-sm font-semibold text-purple-600">{service.enquiries} enquiries</p>
                            <p className="text-xs text-gray-500">Avg: {service.avgFee}</p>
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
                      <div key={enquiry.id} className={`p-3 rounded-lg border ${enquiry.status === 'new' ? 'bg-blue-50 border-blue-200' : enquiry.status === 'won' ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                              {enquiry.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{enquiry.name}</p>
                              <p className="text-xs text-gray-500">{enquiry.project}</p>
                            </div>
                          </div>
                          <Badge className={`text-xs ${enquiry.status === 'new' ? 'bg-blue-100 text-blue-700' : enquiry.status === 'won' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'} border-0`}>
                            {enquiry.status.charAt(0).toUpperCase() + enquiry.status.slice(1)}
                          </Badge>
                        </div>
                        {enquiry.status === 'new' && (
                          <Button size="sm" className="w-full h-8 text-xs bg-purple-600 text-white mt-2">Reply</Button>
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
                <CardTitle className="text-lg">Professional Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Company Name</label>
                    <Input defaultValue={user?.companyName || 'Property Valuations UK'} className="mt-1" />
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
                <div>
                  <label className="text-sm font-medium text-gray-700">Qualifications</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['RICS', 'MRICS', 'AssocRICS', 'FRICS'].map((qual) => (
                      <Badge key={qual} className="bg-purple-100 text-purple-700 border-0">{qual}</Badge>
                    ))}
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
              <Badge className="bg-purple-100 text-purple-700 border-0">Professional</Badge>
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-3 pl-4 border-l">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user?.fullName?.charAt(0) || 'P'}
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{user?.companyName || user?.fullName || 'Professional'}</p>
                  <p className="text-xs text-gray-500">Property Professional</p>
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
                    ? 'bg-purple-50 text-purple-600 font-medium' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-purple-600' : 'text-gray-500'}`} />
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

export default ProfessionalDashboard;
