import React, { useState } from 'react';
import { 
  Search, Home, TrendingUp, Calendar, Clock, CheckCircle2, AlertCircle, 
  Eye, Download, PoundSterling, BarChart3, Plus, X, Upload, Camera,
  MessageSquare, FileText, Star, MapPin, User, Building2, Filter,
  ChevronRight, ChevronDown, Send, Phone, Mail, Receipt, Image,
  CalendarDays, Briefcase, Award, Target, ArrowUpRight, ArrowDownRight,
  MoreVertical, Edit, Trash2, FileCheck, LogOut, Bell, Settings,
  Megaphone, MousePointer, Users, MessageCircle, Trophy, ToggleLeft, ToggleRight,
  TrendingDown, Zap, ExternalLink
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Mock data for contractor dashboard
const mockJobs = [
  { 
    id: 1, 
    projectName: 'Kitchen Renovation', 
    property: '42 Primrose Hill, London NW3 3AB',
    postcode: 'NW3 3AB',
    client: 'John Smith',
    status: 'in_progress',
    startDate: '2024-01-15',
    endDate: '2024-03-15',
    contractValue: 45000,
    invoiced: 32000,
    paid: 28000,
    progress: 65,
    lastActivity: '2 hours ago'
  },
  { 
    id: 2, 
    projectName: 'Bathroom Refurbishment', 
    property: '18 Kensington Gardens, London W2 4BH',
    postcode: 'W2 4BH',
    client: 'Sarah Johnson',
    status: 'completed',
    startDate: '2023-11-01',
    endDate: '2023-12-15',
    contractValue: 12000,
    invoiced: 12000,
    paid: 12000,
    progress: 100,
    lastActivity: '1 month ago'
  },
  { 
    id: 3, 
    projectName: 'Loft Conversion', 
    property: '7 Richmond Terrace, Brighton BN1 4EF',
    postcode: 'BN1 4EF',
    client: 'Michael Brown',
    status: 'pending',
    startDate: '2024-03-01',
    endDate: '2024-06-01',
    contractValue: 68000,
    invoiced: 0,
    paid: 0,
    progress: 0,
    lastActivity: '3 days ago'
  },
  { 
    id: 4, 
    projectName: 'Garden Landscaping', 
    property: '23 Oak Lane, Manchester M20 3LP',
    postcode: 'M20 3LP',
    client: 'Emma Wilson',
    status: 'in_progress',
    startDate: '2024-02-01',
    endDate: '2024-02-28',
    contractValue: 8500,
    invoiced: 4000,
    paid: 4000,
    progress: 45,
    lastActivity: '1 day ago'
  },
  { 
    id: 5, 
    projectName: 'Extension Build', 
    property: '156 High Street, Bristol BS1 2AW',
    postcode: 'BS1 2AW',
    client: 'David Taylor',
    status: 'completed',
    startDate: '2023-06-01',
    endDate: '2023-10-30',
    contractValue: 95000,
    invoiced: 95000,
    paid: 95000,
    progress: 100,
    lastActivity: '3 months ago'
  },
];

const mockInvoices = [
  { id: 1, jobId: 1, description: 'Kitchen units installation - Phase 1', amount: 15000, date: '2024-01-20', status: 'paid', dueDate: '2024-02-03' },
  { id: 2, jobId: 1, description: 'Electrical and plumbing work', amount: 8500, date: '2024-02-01', status: 'paid', dueDate: '2024-02-15' },
  { id: 3, jobId: 1, description: 'Worktops and appliances', amount: 8500, date: '2024-02-15', status: 'pending', dueDate: '2024-03-01' },
  { id: 4, jobId: 4, description: 'Garden clearance and prep', amount: 4000, date: '2024-02-05', status: 'paid', dueDate: '2024-02-19' },
  { id: 5, jobId: 2, description: 'Final payment - Bathroom complete', amount: 4000, date: '2023-12-15', status: 'paid', dueDate: '2023-12-29' },
];

const mockMessages = [
  { id: 1, jobId: 1, client: 'John Smith', message: 'Hi, when will the new worktops arrive?', time: '10:30 AM', date: 'Today', unread: true },
  { id: 2, jobId: 4, client: 'Emma Wilson', message: 'The patio looks great! Can we add some lighting?', time: '9:15 AM', date: 'Today', unread: true },
  { id: 3, jobId: 3, client: 'Michael Brown', message: 'Looking forward to starting next month!', time: 'Yesterday', date: 'Yesterday', unread: false },
];

const mockMonthlyStats = [
  { month: 'Jan', revenue: 28000, jobs: 2 },
  { month: 'Feb', revenue: 35000, jobs: 3 },
  { month: 'Mar', revenue: 42000, jobs: 2 },
  { month: 'Apr', revenue: 38000, jobs: 4 },
  { month: 'May', revenue: 51000, jobs: 3 },
  { month: 'Jun', revenue: 45000, jobs: 2 },
  { month: 'Jul', revenue: 62000, jobs: 4 },
  { month: 'Aug', revenue: 55000, jobs: 3 },
  { month: 'Sep', revenue: 48000, jobs: 3 },
  { month: 'Oct', revenue: 72000, jobs: 5 },
  { month: 'Nov', revenue: 58000, jobs: 4 },
  { month: 'Dec', revenue: 41000, jobs: 2 },
];

// Mock Reviews Data
const mockReviews = [
  {
    id: 1,
    client: 'Sarah Johnson',
    projectName: 'Bathroom Refurbishment',
    rating: 5,
    review: 'Absolutely fantastic work! The team was professional, tidy, and completed everything on time. Highly recommend!',
    date: '2023-12-20',
    avatar: 'S'
  },
  {
    id: 2,
    client: 'David Taylor',
    projectName: 'Extension Build',
    rating: 5,
    review: 'Excellent quality workmanship. Communication was great throughout the project. Very happy with the results.',
    date: '2023-11-05',
    avatar: 'D'
  },
  {
    id: 3,
    client: 'John Smith',
    projectName: 'Kitchen Renovation',
    rating: 4,
    review: 'Great work on the kitchen so far. Minor delays but the quality is excellent. Would use again.',
    date: '2024-02-10',
    avatar: 'J'
  },
  {
    id: 4,
    client: 'Emma Wilson',
    projectName: 'Garden Landscaping',
    rating: 5,
    review: 'Transformed our garden completely! Very creative ideas and beautiful execution.',
    date: '2024-02-15',
    avatar: 'E'
  },
];

// Mock Milestones Data
const mockMilestones = [
  {
    id: 1,
    jobId: 1,
    projectName: 'Kitchen Renovation',
    client: 'John Smith',
    milestones: [
      { id: 1, name: 'Initial deposit', amount: 9000, status: 'paid', dueDate: '2024-01-15', paidDate: '2024-01-15' },
      { id: 2, name: 'Demolition complete', amount: 6000, status: 'paid', dueDate: '2024-01-25', paidDate: '2024-01-26' },
      { id: 3, name: 'Plumbing & electrical', amount: 8500, status: 'paid', dueDate: '2024-02-05', paidDate: '2024-02-05' },
      { id: 4, name: 'Units installed', amount: 8500, status: 'pending', dueDate: '2024-02-20', paidDate: null },
      { id: 5, name: 'Final completion', amount: 13000, status: 'upcoming', dueDate: '2024-03-15', paidDate: null },
    ]
  },
  {
    id: 2,
    jobId: 4,
    projectName: 'Garden Landscaping',
    client: 'Emma Wilson',
    milestones: [
      { id: 1, name: 'Deposit', amount: 2500, status: 'paid', dueDate: '2024-02-01', paidDate: '2024-02-01' },
      { id: 2, name: 'Clearance complete', amount: 1500, status: 'paid', dueDate: '2024-02-08', paidDate: '2024-02-08' },
      { id: 3, name: 'Patio laid', amount: 2500, status: 'in_progress', dueDate: '2024-02-18', paidDate: null },
      { id: 4, name: 'Planting & finish', amount: 2000, status: 'upcoming', dueDate: '2024-02-28', paidDate: null },
    ]
  },
  {
    id: 3,
    jobId: 3,
    projectName: 'Loft Conversion',
    client: 'Michael Brown',
    milestones: [
      { id: 1, name: 'Contract signed', amount: 13600, status: 'upcoming', dueDate: '2024-03-01', paidDate: null },
      { id: 2, name: 'Structural work', amount: 20400, status: 'upcoming', dueDate: '2024-04-01', paidDate: null },
      { id: 3, name: 'First fix', amount: 17000, status: 'upcoming', dueDate: '2024-05-01', paidDate: null },
      { id: 4, name: 'Final completion', amount: 17000, status: 'upcoming', dueDate: '2024-06-01', paidDate: null },
    ]
  },
];

// Mock Ad Performance Data
const mockAdPerformance = {
  overview: {
    totalViews: 12847,
    totalClicks: 1543,
    clickRate: 12.0,
    enquiries: 287,
    replied: 264,
    responseRate: 92.0,
    jobsWon: 52,
    conversionRate: 18.1,
  },
  monthlyStats: [
    { month: 'Jan', views: 980, clicks: 124, enquiries: 23, jobsWon: 4 },
    { month: 'Feb', views: 1120, clicks: 156, enquiries: 28, jobsWon: 5 },
    { month: 'Mar', views: 1340, clicks: 178, enquiries: 32, jobsWon: 6 },
    { month: 'Apr', views: 1050, clicks: 132, enquiries: 24, jobsWon: 4 },
    { month: 'May', views: 1280, clicks: 168, enquiries: 31, jobsWon: 5 },
    { month: 'Jun', views: 1150, clicks: 142, enquiries: 26, jobsWon: 5 },
    { month: 'Jul', views: 1420, clicks: 185, enquiries: 34, jobsWon: 6 },
    { month: 'Aug', views: 1080, clicks: 128, enquiries: 22, jobsWon: 4 },
    { month: 'Sep', views: 950, clicks: 112, enquiries: 19, jobsWon: 3 },
    { month: 'Oct', views: 1180, clicks: 148, enquiries: 27, jobsWon: 5 },
    { month: 'Nov', views: 1050, clicks: 125, enquiries: 21, jobsWon: 4 },
    { month: 'Dec', views: 847, clicks: 95, enquiries: 18, jobsWon: 3 },
  ],
  recentEnquiries: [
    { id: 1, name: 'James Wilson', project: 'Kitchen Extension', area: 'London NW3', date: '2 hours ago', status: 'new', budget: '£40,000 - £60,000' },
    { id: 2, name: 'Sophie Clark', project: 'Bathroom Renovation', area: 'London W2', date: '5 hours ago', status: 'replied', budget: '£8,000 - £15,000' },
    { id: 3, name: 'Robert Hughes', project: 'Loft Conversion', area: 'Hertfordshire', date: '1 day ago', status: 'replied', budget: '£50,000 - £80,000' },
    { id: 4, name: 'Emily Thompson', project: 'Garden Landscaping', area: 'London N1', date: '2 days ago', status: 'won', budget: '£5,000 - £10,000' },
    { id: 5, name: 'Mark Davies', project: 'House Extension', area: 'London NW', date: '3 days ago', status: 'lost', budget: '£80,000 - £120,000' },
  ]
};

// Mock Services Data
const mockServices = [
  { id: 1, name: 'Kitchen Renovations', active: true, enquiries: 45, avgBudget: '£25,000', description: 'Complete kitchen redesign and installation' },
  { id: 2, name: 'Bathroom Refurbishment', active: true, enquiries: 38, avgBudget: '£12,000', description: 'Full bathroom renovation and fitting' },
  { id: 3, name: 'Extensions', active: true, enquiries: 32, avgBudget: '£65,000', description: 'Single and double storey home extensions' },
  { id: 4, name: 'Loft Conversions', active: true, enquiries: 28, avgBudget: '£55,000', description: 'Full loft conversion with planning' },
  { id: 5, name: 'General Building', active: true, enquiries: 22, avgBudget: '£18,000', description: 'Structural work and general construction' },
  { id: 6, name: 'Garden Landscaping', active: false, enquiries: 15, avgBudget: '£8,000', description: 'Garden design and landscaping services' },
  { id: 7, name: 'Roofing', active: false, enquiries: 8, avgBudget: '£6,000', description: 'Roof repairs and replacements' },
];

const ContractorDashboard = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [timeFilter, setTimeFilter] = useState('monthly'); // monthly, yearly, all
  const [searchQuery, setSearchQuery] = useState('');
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [newInvoice, setNewInvoice] = useState({ description: '', amount: '', dueDate: '' });
  const [uploadedImages, setUploadedImages] = useState([]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Filter jobs based on search
  const filteredJobs = mockJobs.filter(job => 
    job.property.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.postcode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.client.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate stats
  const totalRevenue = mockJobs.reduce((sum, job) => sum + job.paid, 0);
  const pendingPayments = mockJobs.reduce((sum, job) => sum + (job.invoiced - job.paid), 0);
  const activeJobs = mockJobs.filter(j => j.status === 'in_progress').length;
  const completedJobs = mockJobs.filter(j => j.status === 'completed').length;
  const totalContractValue = mockJobs.reduce((sum, job) => sum + job.contractValue, 0);

  // Monthly stats
  const currentMonthRevenue = mockMonthlyStats[new Date().getMonth()].revenue;
  const lastMonthRevenue = mockMonthlyStats[new Date().getMonth() - 1]?.revenue || 0;
  const revenueChange = lastMonthRevenue ? ((currentMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1) : 0;

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'in_progress': return 'bg-blue-100 text-blue-700';
      case 'pending': return 'bg-amber-100 text-amber-700';
      case 'paid': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleSubmitInvoice = () => {
    // Submit invoice logic
    setShowInvoiceModal(false);
    setNewInvoice({ description: '', amount: '', dueDate: '' });
  };

  const handleUploadImages = () => {
    // Upload images logic
    setShowUploadModal(false);
    setUploadedImages([]);
  };

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <CardTitle>Contractor Portal</CardTitle>
            <CardDescription>Please sign in to access your dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/get-started">
              <Button className="w-full bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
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
    { id: 'jobs', label: 'My Jobs', icon: Briefcase },
    { id: 'milestones', label: 'Milestones', icon: Target },
    { id: 'manage-ad', label: 'Manage Ad', icon: Megaphone },
    { id: 'invoices', label: 'Invoices', icon: Receipt },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: mockMessages.filter(m => m.unread).length },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'gallery', label: 'Work Gallery', icon: Image },
    { id: 'earnings', label: 'Earnings', icon: PoundSterling },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Time Filter */}
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
              <div className="flex bg-gray-100 rounded-lg p-1">
                {['monthly', 'yearly', 'all'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setTimeFilter(filter)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      timeFilter === filter ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-5 gap-4">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-blue-100">Total Revenue</p>
                  <p className="text-3xl font-bold">£{totalRevenue.toLocaleString()}</p>
                  <div className="flex items-center mt-1 text-sm">
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                    <span className="text-blue-100">+{revenueChange}% vs last month</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-green-100">This Month</p>
                  <p className="text-3xl font-bold">£{currentMonthRevenue.toLocaleString()}</p>
                  <p className="text-xs text-green-200 mt-1">{mockMonthlyStats[new Date().getMonth()].jobs} jobs</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-amber-100">Pending Payments</p>
                  <p className="text-3xl font-bold">£{pendingPayments.toLocaleString()}</p>
                  <p className="text-xs text-amber-200 mt-1">{mockInvoices.filter(i => i.status === 'pending').length} invoices</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Active Jobs</p>
                  <p className="text-3xl font-bold text-blue-600">{activeJobs}</p>
                  <p className="text-xs text-gray-500 mt-1">In progress</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-3xl font-bold text-green-600">{completedJobs}</p>
                  <p className="text-xs text-gray-500 mt-1">This year</p>
                </CardContent>
              </Card>
            </div>

            {/* Lifetime Stats */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Lifetime Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Award className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{mockJobs.length + 47}</p>
                    <p className="text-sm text-gray-600">Total Jobs</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <PoundSterling className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">£{(totalRevenue + 485000).toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Lifetime Earnings</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Star className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">4.8</p>
                    <p className="text-sm text-gray-600">Average Rating</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Target className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">98%</p>
                    <p className="text-sm text-gray-600">Completion Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Monthly Revenue Chart - Enhanced */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Monthly Revenue ({new Date().getFullYear()})</CardTitle>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded mr-2" />
                      <span className="text-gray-600">Current Month</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-200 rounded mr-2" />
                      <span className="text-gray-600">Other Months</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-end space-x-2 h-56">
                  {mockMonthlyStats.map((stat, idx) => {
                    const isCurrentMonth = idx === new Date().getMonth();
                    const barHeight = Math.max((stat.revenue / 80000) * 100, 8);
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center group cursor-pointer">
                        {/* Tooltip */}
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity mb-2 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                          £{stat.revenue.toLocaleString()} • {stat.jobs} jobs
                        </div>
                        {/* Bar */}
                        <div 
                          className={`w-full rounded-t-md transition-all duration-300 group-hover:opacity-80 ${
                            isCurrentMonth 
                              ? 'bg-gradient-to-t from-blue-600 to-blue-400 shadow-lg' 
                              : 'bg-gradient-to-t from-blue-300 to-blue-200'
                          }`}
                          style={{ height: `${barHeight}%`, minHeight: '20px' }}
                        />
                        {/* Label */}
                        <p className={`text-xs mt-2 ${isCurrentMonth ? 'font-bold text-blue-600' : 'text-gray-500'}`}>
                          {stat.month}
                        </p>
                        {/* Revenue label for current month */}
                        {isCurrentMonth && (
                          <p className="text-xs font-semibold text-blue-600">
                            £{(stat.revenue / 1000).toFixed(0)}k
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
                {/* Summary row */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">Total YTD:</span> £{mockMonthlyStats.reduce((sum, s) => sum + s.revenue, 0).toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">Avg Monthly:</span> £{Math.round(mockMonthlyStats.reduce((sum, s) => sum + s.revenue, 0) / 12).toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">Best Month:</span> {mockMonthlyStats.reduce((best, s) => s.revenue > best.revenue ? s : best).month} (£{mockMonthlyStats.reduce((best, s) => s.revenue > best.revenue ? s : best).revenue.toLocaleString()})
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Milestone Payments Overview */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Upcoming Milestone Payments</CardTitle>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('milestones')}>
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockMilestones.flatMap(project => 
                    project.milestones
                      .filter(m => m.status === 'pending' || m.status === 'in_progress')
                      .map(milestone => ({
                        ...milestone,
                        projectName: project.projectName,
                        client: project.client
                      }))
                  ).slice(0, 3).map((milestone, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          milestone.status === 'in_progress' ? 'bg-blue-100' : 'bg-amber-100'
                        }`}>
                          <Target className={`w-5 h-5 ${milestone.status === 'in_progress' ? 'text-blue-600' : 'text-amber-600'}`} />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{milestone.name}</p>
                          <p className="text-xs text-gray-500">{milestone.projectName} • {milestone.client}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">£{milestone.amount.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Due: {new Date(milestone.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Reviews */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <CardTitle className="text-base">Recent Reviews</CardTitle>
                    <div className="flex items-center bg-amber-100 px-2 py-1 rounded-full">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500 mr-1" />
                      <span className="text-sm font-semibold text-amber-700">4.8</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('reviews')}>
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockReviews.slice(0, 2).map((review) => (
                    <div key={review.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {review.avatar}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{review.client}</p>
                            <p className="text-xs text-gray-500">{review.projectName}</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-4 h-4 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 italic">"{review.review}"</p>
                      <p className="text-xs text-gray-400 mt-2">{new Date(review.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Messages & Active Jobs */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Recent Messages</CardTitle>
                    <Badge className="bg-red-100 text-red-700 border-0">{mockMessages.filter(m => m.unread).length} New</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockMessages.slice(0, 3).map((msg) => (
                      <div 
                        key={msg.id} 
                        className={`p-3 rounded-lg cursor-pointer transition-all ${msg.unread ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'}`}
                        onClick={() => {
                          setSelectedJob(mockJobs.find(j => j.id === msg.jobId));
                          setShowChatModal(true);
                        }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-sm">{msg.client}</p>
                          <span className="text-xs text-gray-500">{msg.time}</span>
                        </div>
                        <p className="text-sm text-gray-600 truncate">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Active Jobs</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockJobs.filter(j => j.status === 'in_progress').map((job) => (
                      <div key={job.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-sm">{job.projectName}</p>
                          <span className="text-xs text-gray-500">{job.progress}%</span>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">{job.property}</p>
                        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${job.progress}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'jobs':
        return (
          <div className="space-y-6">
            {/* Search & Filter */}
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">My Jobs</h2>
              <div className="flex items-center space-x-3">
                <div className="relative w-80">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input 
                    placeholder="Search by property, postcode, or client..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>

            {/* Job Stats */}
            <div className="grid grid-cols-4 gap-4">
              <Card className="cursor-pointer hover:shadow-md transition-all" onClick={() => setSearchQuery('')}>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">All Jobs</p>
                  <p className="text-2xl font-bold">{mockJobs.length}</p>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:shadow-md transition-all border-blue-200 bg-blue-50">
                <CardContent className="p-4">
                  <p className="text-sm text-blue-600">In Progress</p>
                  <p className="text-2xl font-bold text-blue-700">{activeJobs}</p>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:shadow-md transition-all border-amber-200 bg-amber-50">
                <CardContent className="p-4">
                  <p className="text-sm text-amber-600">Pending Start</p>
                  <p className="text-2xl font-bold text-amber-700">{mockJobs.filter(j => j.status === 'pending').length}</p>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:shadow-md transition-all border-green-200 bg-green-50">
                <CardContent className="p-4">
                  <p className="text-sm text-green-600">Completed</p>
                  <p className="text-2xl font-bold text-green-700">{completedJobs}</p>
                </CardContent>
              </Card>
            </div>

            {/* Jobs List */}
            <Card>
              <CardContent className="p-0">
                <div className="divide-y divide-gray-100">
                  {filteredJobs.map((job) => (
                    <div key={job.id} className="p-4 hover:bg-gray-50 transition-all">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          <div className={`w-2 h-16 rounded-full ${
                            job.status === 'completed' ? 'bg-green-500' :
                            job.status === 'in_progress' ? 'bg-blue-500' :
                            'bg-amber-500'
                          }`} />
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="font-semibold">{job.projectName}</h4>
                              <Badge className={`text-xs ${getStatusColor(job.status)}`}>
                                {job.status.replace('_', ' ').toUpperCase()}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {job.property}
                              </span>
                              <span className="flex items-center">
                                <User className="w-4 h-4 mr-1" />
                                {job.client}
                              </span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">Last activity: {job.lastActivity}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6">
                          {/* Progress */}
                          <div className="w-24">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-gray-500">Progress</span>
                              <span className="font-medium">{job.progress}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${job.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                                style={{ width: `${job.progress}%` }}
                              />
                            </div>
                          </div>

                          {/* Financials */}
                          <div className="text-right min-w-[100px]">
                            <p className="text-xs text-gray-500">Contract</p>
                            <p className="font-semibold">£{job.contractValue.toLocaleString()}</p>
                          </div>
                          <div className="text-right min-w-[100px]">
                            <p className="text-xs text-gray-500">Invoiced</p>
                            <p className="font-semibold text-blue-600">£{job.invoiced.toLocaleString()}</p>
                          </div>
                          <div className="text-right min-w-[100px]">
                            <p className="text-xs text-gray-500">Received</p>
                            <p className="font-semibold text-green-600">£{job.paid.toLocaleString()}</p>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setSelectedJob(job);
                                setShowChatModal(true);
                              }}
                            >
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setSelectedJob(job);
                                setShowInvoiceModal(true);
                              }}
                            >
                              <Receipt className="w-4 h-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setSelectedJob(job);
                                setShowUploadModal(true);
                              }}
                            >
                              <Camera className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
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
                <Button variant="outline" className="text-blue-600 border-blue-200">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview Ad
                </Button>
                <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                  <Zap className="w-4 h-4 mr-2" />
                  Boost Ad
                </Button>
              </div>
            </div>

            {/* Performance Overview Cards */}
            <div className="grid grid-cols-5 gap-4">
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Eye className="w-5 h-5 text-purple-200" />
                    <Badge className="bg-purple-400/30 text-white border-0 text-xs">+12%</Badge>
                  </div>
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.totalViews.toLocaleString()}</p>
                  <p className="text-sm text-purple-200">Total Views</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <MousePointer className="w-5 h-5 text-blue-200" />
                    <Badge className="bg-blue-400/30 text-white border-0 text-xs">{mockAdPerformance.overview.clickRate}%</Badge>
                  </div>
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.totalClicks.toLocaleString()}</p>
                  <p className="text-sm text-blue-200">Total Clicks</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <MessageCircle className="w-5 h-5 text-amber-200" />
                    <Badge className="bg-amber-400/30 text-white border-0 text-xs">{mockAdPerformance.overview.responseRate}% replied</Badge>
                  </div>
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.enquiries}</p>
                  <p className="text-sm text-amber-200">Enquiries</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Send className="w-5 h-5 text-green-200" />
                  </div>
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.replied}</p>
                  <p className="text-sm text-green-200">Replied</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Trophy className="w-5 h-5 text-red-200" />
                    <Badge className="bg-red-400/30 text-white border-0 text-xs">{mockAdPerformance.overview.conversionRate}%</Badge>
                  </div>
                  <p className="text-2xl font-bold">{mockAdPerformance.overview.jobsWon}</p>
                  <p className="text-sm text-red-200">Jobs Won</p>
                </CardContent>
              </Card>
            </div>

            {/* Performance Chart */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Ad Performance Over Time</CardTitle>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-purple-500 rounded mr-2" />
                      <span className="text-gray-600">Views</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded mr-2" />
                      <span className="text-gray-600">Clicks</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded mr-2" />
                      <span className="text-gray-600">Jobs Won</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-end space-x-4 h-48">
                  {mockAdPerformance.monthlyStats.map((stat, idx) => {
                    const maxViews = Math.max(...mockAdPerformance.monthlyStats.map(s => s.views));
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center group">
                        <div className="w-full flex flex-col items-center space-y-1">
                          {/* Views bar */}
                          <div 
                            className="w-full bg-gradient-to-t from-purple-500 to-purple-400 rounded-t opacity-60 group-hover:opacity-100 transition-opacity"
                            style={{ height: `${(stat.views / maxViews) * 120}px` }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">{stat.month}</p>
                        {/* Tooltip on hover */}
                        <div className="opacity-0 group-hover:opacity-100 absolute -mt-32 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
                          Views: {stat.views} | Clicks: {stat.clicks} | Won: {stat.jobsWon}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Services Offered & Recent Enquiries */}
            <div className="grid grid-cols-2 gap-6">
              {/* Services Offered */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Services Offered</CardTitle>
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-1" />
                      Add Service
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockServices.map((service) => (
                      <div 
                        key={service.id}
                        className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                          service.active 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-gray-50 border-gray-200 opacity-60'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <button className="text-gray-400 hover:text-gray-600">
                            {service.active ? (
                              <ToggleRight className="w-6 h-6 text-green-500" />
                            ) : (
                              <ToggleLeft className="w-6 h-6 text-gray-400" />
                            )}
                          </button>
                          <div>
                            <p className="font-medium text-sm">{service.name}</p>
                            <p className="text-xs text-gray-500">{service.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-blue-600">{service.enquiries} enquiries</p>
                          <p className="text-xs text-gray-500">Avg: {service.avgBudget}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Enquiries */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Recent Enquiries</CardTitle>
                    <Badge className="bg-red-100 text-red-700 border-0">
                      {mockAdPerformance.recentEnquiries.filter(e => e.status === 'new').length} New
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockAdPerformance.recentEnquiries.map((enquiry) => (
                      <div 
                        key={enquiry.id}
                        className={`p-3 rounded-lg border transition-all ${
                          enquiry.status === 'new' 
                            ? 'bg-blue-50 border-blue-200' 
                            : enquiry.status === 'won'
                            ? 'bg-green-50 border-green-200'
                            : enquiry.status === 'lost'
                            ? 'bg-red-50 border-red-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                              {enquiry.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{enquiry.name}</p>
                              <p className="text-xs text-gray-500">{enquiry.project}</p>
                            </div>
                          </div>
                          <Badge className={`text-xs ${
                            enquiry.status === 'new' ? 'bg-blue-100 text-blue-700' :
                            enquiry.status === 'replied' ? 'bg-amber-100 text-amber-700' :
                            enquiry.status === 'won' ? 'bg-green-100 text-green-700' :
                            'bg-red-100 text-red-700'
                          } border-0`}>
                            {enquiry.status.charAt(0).toUpperCase() + enquiry.status.slice(1)}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {enquiry.area}
                          </span>
                          <span>{enquiry.budget}</span>
                          <span>{enquiry.date}</span>
                        </div>
                        {enquiry.status === 'new' && (
                          <div className="flex space-x-2 mt-2">
                            <Button size="sm" className="flex-1 h-8 text-xs bg-blue-600 hover:bg-blue-700 text-white">
                              <MessageSquare className="w-3 h-3 mr-1" />
                              Reply
                            </Button>
                            <Button size="sm" variant="outline" className="h-8 text-xs">
                              View Details
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Conversion Funnel */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Conversion Funnel</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  {[
                    { label: 'Views', value: mockAdPerformance.overview.totalViews, icon: Eye, color: 'purple' },
                    { label: 'Clicks', value: mockAdPerformance.overview.totalClicks, icon: MousePointer, color: 'blue' },
                    { label: 'Enquiries', value: mockAdPerformance.overview.enquiries, icon: MessageCircle, color: 'amber' },
                    { label: 'Replied', value: mockAdPerformance.overview.replied, icon: Send, color: 'green' },
                    { label: 'Jobs Won', value: mockAdPerformance.overview.jobsWon, icon: Trophy, color: 'red' },
                  ].map((step, idx, arr) => (
                    <div key={idx} className="flex items-center">
                      <div className="text-center">
                        <div className={`w-16 h-16 mx-auto rounded-full bg-${step.color}-100 flex items-center justify-center mb-2`}>
                          <step.icon className={`w-8 h-8 text-${step.color}-600`} />
                        </div>
                        <p className="text-2xl font-bold">{step.value.toLocaleString()}</p>
                        <p className="text-sm text-gray-500">{step.label}</p>
                        {idx < arr.length - 1 && (
                          <p className="text-xs text-gray-400 mt-1">
                            {((arr[idx + 1].value / step.value) * 100).toFixed(1)}% →
                          </p>
                        )}
                      </div>
                      {idx < arr.length - 1 && (
                        <ChevronRight className="w-8 h-8 text-gray-300 mx-4" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'invoices':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Invoices</h2>
              <Button 
                className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white"
                onClick={() => setShowInvoiceModal(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                New Invoice
              </Button>
            </div>

            {/* Invoice Stats */}
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Total Invoiced</p>
                  <p className="text-2xl font-bold">£{mockInvoices.reduce((sum, i) => sum + i.amount, 0).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-4">
                  <p className="text-sm text-green-600">Paid</p>
                  <p className="text-2xl font-bold text-green-700">£{mockInvoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card className="border-amber-200 bg-amber-50">
                <CardContent className="p-4">
                  <p className="text-sm text-amber-600">Pending</p>
                  <p className="text-2xl font-bold text-amber-700">£{mockInvoices.filter(i => i.status === 'pending').reduce((sum, i) => sum + i.amount, 0).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">This Month</p>
                  <p className="text-2xl font-bold">£{mockInvoices.filter(i => i.date.startsWith('2024-02')).reduce((sum, i) => sum + i.amount, 0).toLocaleString()}</p>
                </CardContent>
              </Card>
            </div>

            {/* Invoice List */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">All Invoices</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Input placeholder="Search invoices..." className="w-64" />
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-1" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockInvoices.map((invoice) => {
                    const job = mockJobs.find(j => j.id === invoice.jobId);
                    return (
                      <div key={invoice.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            invoice.status === 'paid' ? 'bg-green-100' : 'bg-amber-100'
                          }`}>
                            <Receipt className={`w-5 h-5 ${invoice.status === 'paid' ? 'text-green-600' : 'text-amber-600'}`} />
                          </div>
                          <div>
                            <p className="font-medium">{invoice.description}</p>
                            <p className="text-sm text-gray-500">{job?.projectName} • {job?.client}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <p className="font-semibold">£{invoice.amount.toLocaleString()}</p>
                            <p className="text-xs text-gray-500">Due: {invoice.dueDate}</p>
                          </div>
                          <Badge className={getStatusColor(invoice.status)}>
                            {invoice.status.toUpperCase()}
                          </Badge>
                          <div className="flex space-x-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'messages':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Messages</h2>
            
            <div className="grid grid-cols-3 gap-6">
              {/* Conversations List */}
              <Card className="col-span-1">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Conversations</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-gray-100">
                    {mockJobs.map((job) => {
                      const jobMessages = mockMessages.filter(m => m.jobId === job.id);
                      const hasUnread = jobMessages.some(m => m.unread);
                      return (
                        <div 
                          key={job.id}
                          onClick={() => setSelectedJob(job)}
                          className={`p-4 cursor-pointer transition-all ${
                            selectedJob?.id === job.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                          } ${hasUnread ? 'border-l-4 border-blue-500' : ''}`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-medium text-sm">{job.client}</p>
                            {hasUnread && <div className="w-2 h-2 bg-blue-500 rounded-full" />}
                          </div>
                          <p className="text-xs text-gray-500">{job.projectName}</p>
                          <p className="text-xs text-gray-400 truncate mt-1">
                            {jobMessages[0]?.message || 'No messages yet'}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Chat Area */}
              <Card className="col-span-2">
                {selectedJob ? (
                  <>
                    <CardHeader className="border-b">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-base">{selectedJob.client}</CardTitle>
                          <CardDescription>{selectedJob.projectName} • {selectedJob.property}</CardDescription>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Phone className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            View Job
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="h-80 overflow-auto p-4">
                      <div className="space-y-4">
                        {mockMessages.filter(m => m.jobId === selectedJob.id).length > 0 ? (
                          mockMessages.filter(m => m.jobId === selectedJob.id).map((msg) => (
                            <div key={msg.id} className="flex justify-start">
                              <div className="max-w-[70%] p-3 rounded-lg bg-gray-100">
                                <p className="text-sm">{msg.message}</p>
                                <p className="text-xs text-gray-500 mt-1">{msg.time}</p>
                              </div>
                            </div>
                          ))
                        ) : (
                          <p className="text-center text-gray-500 py-8">No messages yet. Start the conversation!</p>
                        )}
                      </div>
                    </CardContent>
                    <div className="p-4 border-t">
                      <div className="flex space-x-2">
                        <Input placeholder="Type a message..." />
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <CardContent className="h-96 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>Select a conversation to view messages</p>
                    </div>
                  </CardContent>
                )}
              </Card>
            </div>
          </div>
        );

      case 'gallery':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Work Gallery</h2>
              <Button 
                className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white"
                onClick={() => setShowUploadModal(true)}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Photos
              </Button>
            </div>

            {/* Filter by Job */}
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="rounded-full">All Projects</Button>
              {mockJobs.slice(0, 4).map((job) => (
                <Button key={job.id} variant="outline" size="sm" className="rounded-full">
                  {job.projectName}
                </Button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-4 gap-4">
              {[
                { url: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=400&h=300&fit=crop', job: 'Kitchen Renovation', type: 'before' },
                { url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=300&fit=crop', job: 'Kitchen Renovation', type: 'after' },
                { url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=300&fit=crop', job: 'Bathroom Refurbishment', type: 'before' },
                { url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=300&fit=crop', job: 'Bathroom Refurbishment', type: 'after' },
                { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop', job: 'Extension Build', type: 'progress' },
                { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop', job: 'Extension Build', type: 'after' },
                { url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&h=300&fit=crop', job: 'Garden Landscaping', type: 'progress' },
                { url: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&h=300&fit=crop', job: 'Loft Conversion', type: 'planning' },
              ].map((img, idx) => (
                <Card key={idx} className="overflow-hidden cursor-pointer hover:shadow-lg transition-all group">
                  <div className="relative">
                    <img src={img.url} alt={img.job} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                    <Badge className={`absolute top-2 right-2 ${
                      img.type === 'before' ? 'bg-red-500' :
                      img.type === 'after' ? 'bg-green-500' :
                      img.type === 'progress' ? 'bg-blue-500' :
                      'bg-gray-500'
                    } text-white border-0`}>
                      {img.type}
                    </Badge>
                  </div>
                  <CardContent className="p-3">
                    <p className="font-medium text-sm">{img.job}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'earnings':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Earnings</h2>
              <div className="flex bg-gray-100 rounded-lg p-1">
                {['monthly', 'yearly'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setTimeFilter(filter)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      timeFilter === filter ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                    }`}
                  >
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Earnings Summary */}
            <div className="grid grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white col-span-2">
                <CardContent className="p-6">
                  <p className="text-sm text-green-100">Total Earnings ({timeFilter === 'monthly' ? 'This Month' : 'This Year'})</p>
                  <p className="text-4xl font-bold mt-2">£{timeFilter === 'monthly' ? currentMonthRevenue.toLocaleString() : totalRevenue.toLocaleString()}</p>
                  <div className="flex items-center mt-2 text-sm text-green-100">
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                    <span>+{revenueChange}% vs previous period</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-gray-600">Average Per Job</p>
                  <p className="text-3xl font-bold mt-2">£{Math.round(totalRevenue / mockJobs.length).toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-gray-600">Jobs Completed</p>
                  <p className="text-3xl font-bold mt-2">{completedJobs}</p>
                </CardContent>
              </Card>
            </div>

            {/* Monthly Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Monthly Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockMonthlyStats.map((stat, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <CalendarDays className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{stat.month} 2024</p>
                          <p className="text-sm text-gray-500">{stat.jobs} jobs completed</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(stat.revenue / 80000) * 100}%` }} />
                        </div>
                        <p className="font-semibold min-w-[100px] text-right">£{stat.revenue.toLocaleString()}</p>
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
                <CardTitle className="text-lg">Business Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Business Name</label>
                    <Input defaultValue={user?.companyName || 'Smith Construction Ltd'} className="mt-1" />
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

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Services & Areas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Services Offered</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['Building', 'Renovation', 'Extensions', 'Kitchens', 'Bathrooms', 'Loft Conversions'].map((service) => (
                      <Badge key={service} className="bg-blue-100 text-blue-700 border-0">{service}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Areas Covered</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['London NW', 'London W', 'London N', 'Hertfordshire'].map((area) => (
                      <Badge key={area} className="bg-green-100 text-green-700 border-0">{area}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'reviews':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Client Reviews</h2>
              <div className="flex items-center space-x-4">
                <div className="flex items-center bg-amber-100 px-4 py-2 rounded-full">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500 mr-2" />
                  <span className="text-lg font-bold text-amber-700">4.8</span>
                  <span className="text-sm text-amber-600 ml-1">/ 5.0</span>
                </div>
                <Badge className="bg-green-100 text-green-700 border-0">{mockReviews.length} Reviews</Badge>
              </div>
            </div>

            {/* Rating Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Rating Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map((rating) => {
                      const count = mockReviews.filter(r => r.rating === rating).length;
                      const percentage = (count / mockReviews.length) * 100;
                      return (
                        <div key={rating} className="flex items-center space-x-3">
                          <span className="text-sm font-medium w-8">{rating} ★</span>
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-amber-400 rounded-full" 
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-500 w-8">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <div className="text-6xl font-bold text-gray-900">4.8</div>
                    <div className="flex items-center mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-6 h-6 ${i < 5 ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-2">Based on {mockReviews.length} reviews</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* All Reviews */}
            <div className="space-y-4">
              {mockReviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-semibold">
                          {review.avatar}
                        </div>
                        <div>
                          <p className="font-semibold">{review.client}</p>
                          <p className="text-sm text-gray-500">{review.projectName}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center mb-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-5 h-5 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <p className="text-xs text-gray-500">
                          {new Date(review.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">"{review.review}"</p>
                    <div className="flex items-center space-x-4 mt-4 pt-4 border-t">
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Reply
                      </Button>
                      <Button variant="ghost" size="sm">
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'milestones':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Milestone Payments</h2>
              <div className="flex items-center space-x-3">
                <Badge className="bg-green-100 text-green-700 border-0">
                  £{mockMilestones.flatMap(p => p.milestones).filter(m => m.status === 'paid').reduce((sum, m) => sum + m.amount, 0).toLocaleString()} Received
                </Badge>
                <Badge className="bg-amber-100 text-amber-700 border-0">
                  £{mockMilestones.flatMap(p => p.milestones).filter(m => m.status === 'pending' || m.status === 'in_progress').reduce((sum, m) => sum + m.amount, 0).toLocaleString()} Pending
                </Badge>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-green-100">Milestones Completed</p>
                  <p className="text-3xl font-bold">{mockMilestones.flatMap(p => p.milestones).filter(m => m.status === 'paid').length}</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-blue-100">In Progress</p>
                  <p className="text-3xl font-bold">{mockMilestones.flatMap(p => p.milestones).filter(m => m.status === 'in_progress').length}</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-amber-100">Pending Payment</p>
                  <p className="text-3xl font-bold">{mockMilestones.flatMap(p => p.milestones).filter(m => m.status === 'pending').length}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Upcoming</p>
                  <p className="text-3xl font-bold">{mockMilestones.flatMap(p => p.milestones).filter(m => m.status === 'upcoming').length}</p>
                </CardContent>
              </Card>
            </div>

            {/* Projects with Milestones */}
            {mockMilestones.map((project) => {
              const totalValue = project.milestones.reduce((sum, m) => sum + m.amount, 0);
              const paidValue = project.milestones.filter(m => m.status === 'paid').reduce((sum, m) => sum + m.amount, 0);
              const progress = (paidValue / totalValue) * 100;
              
              return (
                <Card key={project.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{project.projectName}</CardTitle>
                        <CardDescription>{project.client}</CardDescription>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Total Contract</p>
                        <p className="text-xl font-bold">£{totalValue.toLocaleString()}</p>
                      </div>
                    </div>
                    {/* Progress bar */}
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Payment Progress</span>
                        <span className="font-medium">{progress.toFixed(0)}% (£{paidValue.toLocaleString()} received)</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {project.milestones.map((milestone, idx) => (
                        <div 
                          key={milestone.id}
                          className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                            milestone.status === 'paid' ? 'bg-green-50 border-green-200' :
                            milestone.status === 'in_progress' ? 'bg-blue-50 border-blue-200' :
                            milestone.status === 'pending' ? 'bg-amber-50 border-amber-200' :
                            'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <div className="flex items-center space-x-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              milestone.status === 'paid' ? 'bg-green-500 text-white' :
                              milestone.status === 'in_progress' ? 'bg-blue-500 text-white' :
                              milestone.status === 'pending' ? 'bg-amber-500 text-white' :
                              'bg-gray-300 text-gray-600'
                            }`}>
                              {milestone.status === 'paid' ? (
                                <CheckCircle2 className="w-5 h-5" />
                              ) : (
                                <span className="text-sm font-bold">{idx + 1}</span>
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{milestone.name}</p>
                              <p className="text-sm text-gray-500">
                                {milestone.status === 'paid' 
                                  ? `Paid on ${new Date(milestone.paidDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
                                  : `Due: ${new Date(milestone.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
                                }
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <p className={`text-lg font-bold ${
                              milestone.status === 'paid' ? 'text-green-600' :
                              milestone.status === 'pending' ? 'text-amber-600' :
                              'text-gray-600'
                            }`}>
                              £{milestone.amount.toLocaleString()}
                            </p>
                            <Badge className={`${
                              milestone.status === 'paid' ? 'bg-green-100 text-green-700' :
                              milestone.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                              milestone.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                              'bg-gray-100 text-gray-700'
                            } border-0`}>
                              {milestone.status === 'in_progress' ? 'In Progress' : milestone.status.charAt(0).toUpperCase() + milestone.status.slice(1)}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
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
              <Badge className="bg-red-100 text-red-700 border-0">Contractor</Badge>
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                {mockMessages.filter(m => m.unread).length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {mockMessages.filter(m => m.unread).length}
                  </span>
                )}
              </Button>
              <div className="flex items-center space-x-3 pl-4 border-l">
                <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user?.fullName?.charAt(0) || 'C'}
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{user?.companyName || user?.fullName || 'Contractor'}</p>
                  <p className="text-xs text-gray-500">Builder / Contractor</p>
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
                    ? 'bg-red-50 text-red-600 font-medium' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-red-600' : 'text-gray-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge > 0 && (
                  <Badge className="bg-red-500 text-white border-0 text-xs">{item.badge}</Badge>
                )}
              </button>
            ))}
          </nav>

          {/* Quick Stats */}
          <div className="p-4 border-t border-gray-200 mt-4">
            <div className="bg-gradient-to-br from-red-50 to-amber-50 rounded-lg p-4">
              <p className="text-xs text-gray-600 mb-1">This Month</p>
              <p className="text-xl font-bold text-gray-900">£{currentMonthRevenue.toLocaleString()}</p>
              <div className="flex items-center mt-1 text-green-600 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>+{revenueChange}%</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {renderContent()}
        </main>
      </div>

      {/* Invoice Modal */}
      {showInvoiceModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-lg mx-4">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Submit Invoice</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowInvoiceModal(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              {selectedJob && (
                <CardDescription>{selectedJob.projectName} • {selectedJob.client}</CardDescription>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Select Job</label>
                <select className="w-full h-10 px-3 border border-gray-300 rounded-md">
                  {mockJobs.map(job => (
                    <option key={job.id} value={job.id}>{job.projectName} - {job.client}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Description</label>
                <Input 
                  placeholder="e.g., Phase 1 completion - Kitchen units"
                  value={newInvoice.description}
                  onChange={(e) => setNewInvoice({...newInvoice, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Amount (£)</label>
                  <Input 
                    type="number"
                    placeholder="0.00"
                    value={newInvoice.amount}
                    onChange={(e) => setNewInvoice({...newInvoice, amount: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Due Date</label>
                  <Input 
                    type="date"
                    value={newInvoice.dueDate}
                    onChange={(e) => setNewInvoice({...newInvoice, dueDate: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Attach Documents</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Drop files here or click to upload</p>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowInvoiceModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-blue-600 to-red-500 text-white" onClick={handleSubmitInvoice}>
                  Submit Invoice
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-lg mx-4">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Upload Work Photos</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowUploadModal(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Select Job</label>
                <select className="w-full h-10 px-3 border border-gray-300 rounded-md">
                  {mockJobs.map(job => (
                    <option key={job.id} value={job.id}>{job.projectName} - {job.client}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Photo Type</label>
                <div className="flex space-x-2">
                  {['Before', 'Progress', 'After'].map((type) => (
                    <Button key={type} variant="outline" size="sm" className="flex-1">
                      {type}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Upload Photos</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Camera className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600 mb-1">Drop photos here or click to upload</p>
                  <p className="text-xs text-gray-400">JPG, PNG up to 10MB each</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Description</label>
                <Input placeholder="Brief description of the work shown..." />
              </div>
              <div className="flex space-x-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowUploadModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-blue-600 to-red-500 text-white" onClick={handleUploadImages}>
                  Upload Photos
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Chat Modal */}
      {showChatModal && selectedJob && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4 h-[600px] flex flex-col">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">{selectedJob.client}</CardTitle>
                  <CardDescription>{selectedJob.projectName} • {selectedJob.property}</CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowChatModal(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto p-4">
              <div className="space-y-4">
                {mockMessages.filter(m => m.jobId === selectedJob.id).map((msg) => (
                  <div key={msg.id} className="flex justify-start">
                    <div className="max-w-[70%] p-3 rounded-lg bg-gray-100">
                      <p className="text-sm">{msg.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <Input placeholder="Type a message..." />
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ContractorDashboard;
