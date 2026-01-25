import React, { useState } from 'react';
import { 
  Plus, Home, TrendingUp, MapPin, Upload, FileCheck, Camera, LogOut, User,
  FolderOpen, Hammer, Receipt, Brain, FileText, Image, Settings, Bell,
  ChevronRight, Calendar, Clock, CheckCircle2, AlertCircle, Eye, Download,
  PoundSterling, BarChart3, Lightbulb, ArrowUpRight, ArrowDownRight, X,
  Filter, Search, MoreVertical, Edit, Trash2, Building2, Mail, Send,
  FileSpreadsheet, Printer, Share2, CalendarDays, MessageSquare, Star,
  Phone, Globe, Award, Shield, Zap, Wrench, Droplets, Flame, ThermometerSun,
  PaintBucket, Drill, HardHat, FileSignature, Handshake, ChevronDown
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import { featuredProperties } from '../mock';
import { useAuth } from '../context/AuthContext';

// Contractor categories
const contractorCategories = [
  { id: 'builder', name: 'Builder', icon: HardHat },
  { id: 'plumber', name: 'Plumber', icon: Droplets },
  { id: 'electrician', name: 'Electrician', icon: Zap },
  { id: 'damp_proof', name: 'Damp Proofing', icon: ThermometerSun },
  { id: 'painter', name: 'Painter & Decorator', icon: PaintBucket },
  { id: 'carpenter', name: 'Carpenter', icon: Hammer },
  { id: 'roofer', name: 'Roofer', icon: Home },
  { id: 'heating', name: 'Heating Engineer', icon: Flame },
  { id: 'general', name: 'General Contractor', icon: Wrench },
];

// Mock contractors on the portal
const mockPortalContractors = [
  { id: 1, name: 'Smith Construction Ltd', category: 'builder', rating: 4.8, reviews: 127, location: 'London NW3', verified: true, price: '£££', phone: '020 7123 4567', completedJobs: 342, responseTime: '< 2 hours' },
  { id: 2, name: 'Premier Electrics', category: 'electrician', rating: 4.9, reviews: 89, location: 'London NW1', verified: true, price: '££', phone: '020 7234 5678', completedJobs: 215, responseTime: '< 1 hour' },
  { id: 3, name: 'PlumbRight Services', category: 'plumber', rating: 4.7, reviews: 156, location: 'London W2', verified: true, price: '££', phone: '020 7345 6789', completedJobs: 428, responseTime: '< 3 hours' },
  { id: 4, name: 'DampStop Solutions', category: 'damp_proof', rating: 4.6, reviews: 67, location: 'London NW3', verified: true, price: '£££', phone: '020 7456 7890', completedJobs: 156, responseTime: '< 4 hours' },
  { id: 5, name: 'Artisan Painters', category: 'painter', rating: 4.9, reviews: 203, location: 'London W1', verified: true, price: '££', phone: '020 7567 8901', completedJobs: 512, responseTime: '< 2 hours' },
  { id: 6, name: 'RoofMasters UK', category: 'roofer', rating: 4.5, reviews: 45, location: 'London NW2', verified: true, price: '£££', phone: '020 7678 9012', completedJobs: 98, responseTime: '< 6 hours' },
  { id: 7, name: 'HeatWise Installations', category: 'heating', rating: 4.8, reviews: 112, location: 'London N1', verified: true, price: '££', phone: '020 7789 0123', completedJobs: 276, responseTime: '< 2 hours' },
  { id: 8, name: 'Woodcraft Carpentry', category: 'carpenter', rating: 4.7, reviews: 78, location: 'London NW3', verified: false, price: '££', phone: '020 7890 1234', completedJobs: 189, responseTime: '< 4 hours' },
];

// Mock messages for project communication
const mockMessages = [
  { id: 1, sender: 'contractor', name: 'John Smith', message: 'Hi! Thanks for reaching out. I can come by tomorrow to assess the work. What time suits you?', time: '10:30 AM', date: 'Today' },
  { id: 2, sender: 'customer', name: 'You', message: 'Great! How about 2pm? Also, could you provide a rough estimate before the visit?', time: '10:45 AM', date: 'Today' },
  { id: 3, sender: 'contractor', name: 'John Smith', message: 'Based on your photos, I estimate £8,000-10,000 for the kitchen renovation. I can give you an exact quote after the site visit. 2pm works perfectly!', time: '11:15 AM', date: 'Today' },
  { id: 4, sender: 'customer', name: 'You', message: 'That sounds reasonable. Looking forward to meeting you tomorrow.', time: '11:30 AM', date: 'Today' },
];

// Mock data for different sections
const mockProjects = [
  { id: 1, name: 'Kitchen Renovation', property: '42 Primrose Hill', status: 'in_progress', progress: 65, budget: 45000, spent: 32000, startDate: '2024-01-15', builder: 'Smith Construction Ltd', contractorId: 1, hasContract: true },
  { id: 2, name: 'Bathroom Refurbishment', property: '42 Primrose Hill', status: 'completed', progress: 100, budget: 12000, spent: 11500, startDate: '2023-09-01', builder: 'Premier Bathrooms', contractorId: null, hasContract: true },
  { id: 3, name: 'Loft Conversion', property: '18 Kensington Gardens', status: 'planning', progress: 15, budget: 68000, spent: 5000, startDate: '2024-03-01', builder: 'TBD', contractorId: null, hasContract: false },
];

const mockInvoices = [
  { id: 1, vendor: 'Smith Construction Ltd', description: 'Kitchen units installation', amount: 8500, date: '2024-01-20', status: 'paid', project: 'Kitchen Renovation' },
  { id: 2, vendor: 'Premier Electrics', description: 'Electrical rewiring', amount: 3200, date: '2024-01-25', status: 'paid', project: 'Kitchen Renovation' },
  { id: 3, vendor: 'PlumbRight Services', description: 'Plumbing work', amount: 2800, date: '2024-02-01', status: 'pending', project: 'Kitchen Renovation' },
  { id: 4, vendor: 'Tile Masters', description: 'Floor tiling', amount: 4500, date: '2024-02-10', status: 'pending', project: 'Kitchen Renovation' },
  { id: 5, vendor: 'Premier Bathrooms', description: 'Full bathroom suite', amount: 6500, date: '2023-09-15', status: 'paid', project: 'Bathroom Refurbishment' },
];

const mockInsights = [
  { id: 1, type: 'value_increase', title: 'Property Value Up', description: 'Your kitchen renovation has increased estimated value by £35,000', impact: '+£35,000', trend: 'up' },
  { id: 2, type: 'market_trend', title: 'Market Hot in NW3', description: 'Properties in your area selling 15% above asking price', impact: '+15%', trend: 'up' },
  { id: 3, type: 'recommendation', title: 'Loft Conversion ROI', description: 'Adding a loft conversion could increase value by £80-120k', impact: 'High ROI', trend: 'up' },
  { id: 4, type: 'alert', title: 'EPC Rating', description: 'Improving EPC from D to C could add £8,000 to value', impact: '+£8,000', trend: 'up' },
];

const mockDocuments = [
  { id: 1, name: 'Land Registry Title - 42 Primrose Hill', type: 'ownership', date: '2023-08-15', size: '1.2 MB' },
  { id: 2, name: 'EPC Certificate', type: 'certificate', date: '2023-10-12', size: '0.8 MB' },
  { id: 3, name: 'Planning Permission - Extension', type: 'planning', date: '2024-01-05', size: '2.4 MB' },
  { id: 4, name: 'Building Regulations Approval', type: 'certificate', date: '2024-01-20', size: '1.5 MB' },
  { id: 5, name: 'Kitchen Invoice - Smith Construction', type: 'invoice', date: '2024-01-20', size: '0.3 MB' },
];

const mockImages = [
  { id: 1, name: 'Kitchen Before', category: 'before', date: '2024-01-10', url: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=400&h=300&fit=crop' },
  { id: 2, name: 'Kitchen After', category: 'after', date: '2024-02-15', url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=300&fit=crop' },
  { id: 3, name: 'Bathroom Before', category: 'before', date: '2023-09-01', url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=300&fit=crop' },
  { id: 4, name: 'Bathroom After', category: 'after', date: '2023-09-20', url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=300&fit=crop' },
  { id: 5, name: 'Front Exterior', category: 'exterior', date: '2024-01-01', url: 'https://images.unsplash.com/photo-1764416166529-99edb0e405a6?w=400&h=300&fit=crop' },
  { id: 6, name: 'Living Room', category: 'interior', date: '2024-01-01', url: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&h=300&fit=crop' },
];

// Mock rental statements data
const mockRentalStatements = [
  { 
    id: 1, 
    property: '42 Primrose Hill, London NW3 3AB',
    tenant: 'James & Sarah Wilson',
    period: 'January 2024',
    rentAmount: 2800,
    received: 2800,
    status: 'paid',
    dueDate: '2024-01-01',
    paidDate: '2024-01-01',
    paymentMethod: 'Bank Transfer'
  },
  { 
    id: 2, 
    property: '42 Primrose Hill, London NW3 3AB',
    tenant: 'James & Sarah Wilson',
    period: 'February 2024',
    rentAmount: 2800,
    received: 2800,
    status: 'paid',
    dueDate: '2024-02-01',
    paidDate: '2024-02-01',
    paymentMethod: 'Bank Transfer'
  },
  { 
    id: 3, 
    property: '42 Primrose Hill, London NW3 3AB',
    tenant: 'James & Sarah Wilson',
    period: 'March 2024',
    rentAmount: 2800,
    received: 0,
    status: 'pending',
    dueDate: '2024-03-01',
    paidDate: null,
    paymentMethod: '-'
  },
  { 
    id: 4, 
    property: '18 Kensington Gardens, London W2 4BH',
    tenant: 'Michael Thompson',
    period: 'January 2024',
    rentAmount: 3500,
    received: 3500,
    status: 'paid',
    dueDate: '2024-01-01',
    paidDate: '2024-01-02',
    paymentMethod: 'Standing Order'
  },
  { 
    id: 5, 
    property: '18 Kensington Gardens, London W2 4BH',
    tenant: 'Michael Thompson',
    period: 'February 2024',
    rentAmount: 3500,
    received: 3500,
    status: 'paid',
    dueDate: '2024-02-01',
    paidDate: '2024-02-01',
    paymentMethod: 'Standing Order'
  },
];

const mockAccountants = [
  { id: 1, name: 'John Peters', email: 'john.peters@taxwise.co.uk', firm: 'TaxWise Accountants' },
  { id: 2, name: 'Sarah Mitchell', email: 'sarah@mitchellaccounting.com', firm: 'Mitchell Accounting Ltd' },
];

const sidebarItems = [
  { id: 'properties', label: 'My Properties', icon: Home },
  { id: 'projects', label: 'Projects', icon: Hammer },
  { id: 'costings', label: 'Costings & Invoices', icon: Receipt },
  { id: 'rental', label: 'Rental Statements', icon: FileSpreadsheet },
  { id: 'insights', label: 'AI Insights', icon: Brain },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'images', label: 'Images & Gallery', icon: Image },
  { id: 'activity', label: 'Activity Log', icon: Clock },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const MyProperties = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('properties');
  const [selectedProperty, setSelectedProperty] = useState(featuredProperties[0]);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [selectedStatements, setSelectedStatements] = useState([]);
  const [accountantEmail, setAccountantEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  
  // Project management states
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showContractorModal, setShowContractorModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [showContractModal, setShowContractModal] = useState(false);
  const [projectStep, setProjectStep] = useState(1);
  const [selectedContractorCategory, setSelectedContractorCategory] = useState(null);
  const [selectedContractor, setSelectedContractor] = useState(null);
  const [contractorSource, setContractorSource] = useState('portal'); // 'portal' or 'own'
  const [newMessage, setNewMessage] = useState('');
  const [agreedPrice, setAgreedPrice] = useState('');
  const [contractGenerated, setContractGenerated] = useState(false);
  const [projects, setProjects] = useState(mockProjects);
  const [newProject, setNewProject] = useState({
    name: '',
    property: '',
    description: '',
    budget: '',
    startDate: ''
  });
  const [ownContractor, setOwnContractor] = useState({
    name: '',
    phone: '',
    email: '',
    category: ''
  });

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Project handlers
  const handleCreateProject = () => {
    setShowNewProjectModal(true);
    setProjectStep(1);
    setNewProject({ name: '', property: '', description: '', budget: '', startDate: '' });
    setSelectedContractor(null);
    setOwnContractor({ name: '', phone: '', email: '', category: '' });
    setContractorSource('portal');
    setAgreedPrice('');
    setContractGenerated(false);
  };

  const handleAddNewProject = () => {
    const contractorName = contractorSource === 'portal' 
      ? selectedContractor?.name 
      : ownContractor.name;
    
    const newProjectData = {
      id: projects.length + 1,
      name: newProject.name || 'New Project',
      property: newProject.property || featuredProperties[0].address,
      status: 'planning',
      progress: 0,
      budget: parseInt(agreedPrice) || parseInt(newProject.budget) || 0,
      spent: 0,
      startDate: newProject.startDate || new Date().toISOString().split('T')[0],
      builder: contractorName || 'TBD',
      contractorId: selectedContractor?.id || null,
      hasContract: contractGenerated,
      description: newProject.description
    };

    setProjects([newProjectData, ...projects]);
    setShowNewProjectModal(false);
    setProjectStep(1);
    setContractGenerated(false);
    setNewProject({ name: '', property: '', description: '', budget: '', startDate: '' });
    setSelectedContractor(null);
    setOwnContractor({ name: '', phone: '', email: '', category: '' });
    setAgreedPrice('');
  };

  const handleProjectNext = () => {
    if (projectStep < 3) {
      setProjectStep(projectStep + 1);
    }
  };

  const handleSelectContractor = (contractor) => {
    setSelectedContractor(contractor);
  };

  const handleOpenChat = (contractor) => {
    setSelectedContractor(contractor);
    setShowChatModal(true);
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In real app, would send message to backend
      setNewMessage('');
    }
  };

  const handleGenerateContract = () => {
    setContractGenerated(true);
  };

  const handleSelectStatement = (id) => {
    setSelectedStatements(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleSelectAllStatements = () => {
    if (selectedStatements.length === mockRentalStatements.length) {
      setSelectedStatements([]);
    } else {
      setSelectedStatements(mockRentalStatements.map(s => s.id));
    }
  };

  const handleSendToAccountant = () => {
    // Simulate sending email
    setEmailSent(true);
    setTimeout(() => {
      setShowEmailModal(false);
      setEmailSent(false);
      setSelectedStatements([]);
      setAccountantEmail('');
    }, 2000);
  };

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <CardTitle>Please Sign In</CardTitle>
            <CardDescription>You need to be logged in to view your properties</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/get-started">
              <Button className="w-full bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                Get Started
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const userTypeLabels = {
    homeowner: 'Homeowner',
    builder: 'Builder / Contractor',
    professional: 'Property Professional',
    agent: 'Estate Agent'
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'in_progress': return 'bg-blue-100 text-blue-700';
      case 'planning': return 'bg-amber-100 text-amber-700';
      case 'paid': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-amber-100 text-amber-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'properties':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">My Properties</h2>
                <p className="text-gray-600">Manage your property portfolio</p>
              </div>
              <div className="flex space-x-3">
                <Link to="/verify-ownership">
                  <Button variant="outline">
                    <FileCheck className="w-4 h-4 mr-2" />
                    Verify Ownership
                  </Button>
                </Link>
                <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Property
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Properties</p>
                      <p className="text-2xl font-bold">3</p>
                    </div>
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Home className="w-5 h-5 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Value</p>
                      <p className="text-2xl font-bold">£4.32M</p>
                    </div>
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <PoundSterling className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Value Change</p>
                      <p className="text-2xl font-bold text-green-600">+£285K</p>
                    </div>
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Projects</p>
                      <p className="text-2xl font-bold">2</p>
                    </div>
                    <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                      <Hammer className="w-5 h-5 text-amber-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Property Cards */}
            <div className="grid gap-4">
              {featuredProperties.map((property) => (
                <Card 
                  key={property.id} 
                  className={`cursor-pointer transition-all hover:shadow-lg ${selectedProperty?.id === property.id ? 'ring-2 ring-blue-500' : ''}`}
                  onClick={() => setSelectedProperty(property)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={property.image} 
                        alt={property.address}
                        className="w-32 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-lg">{property.address}</h3>
                          <Badge className="bg-green-100 text-green-700 border-0">Verified</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{property.propertyType} • {property.bedrooms} beds • {property.bathrooms} baths</p>
                        <div className="flex items-center space-x-6 mt-3">
                          <div>
                            <p className="text-xs text-gray-500">Estimated Value</p>
                            <p className="font-semibold text-lg">£{(property.estimatedValue / 1000).toFixed(0)}K</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Last Sold</p>
                            <p className="font-medium">£{(property.lastSoldPrice / 1000).toFixed(0)}K</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Passport ID</p>
                            <p className="font-mono text-sm text-blue-600">{property.passportId}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <Link to={`/property/${property.id}`}>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="space-y-6">
            {/* New Project Modal */}
            {showNewProjectModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <Card className="w-full max-w-4xl mx-4 max-h-[90vh] overflow-auto">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">Create New Project</CardTitle>
                        <CardDescription>Step {projectStep} of 3</CardDescription>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => {
                        setShowNewProjectModal(false);
                        setProjectStep(1);
                        setSelectedContractor(null);
                        setContractorSource('portal');
                      }}>
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                    {/* Progress Bar */}
                    <div className="flex space-x-2 mt-4">
                      {[1, 2, 3].map((step) => (
                        <div key={step} className={`flex-1 h-2 rounded-full ${projectStep >= step ? 'bg-blue-600' : 'bg-gray-200'}`} />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Step 1: Project Details */}
                    {projectStep === 1 && (
                      <div className="space-y-6">
                        <h3 className="font-semibold text-lg">Project Details</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-700 block mb-2">Project Name</label>
                            <Input 
                              placeholder="e.g., Kitchen Renovation"
                              value={newProject.name}
                              onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700 block mb-2">Property</label>
                            <select 
                              className="w-full h-10 px-3 border border-gray-300 rounded-md"
                              value={newProject.property}
                              onChange={(e) => setNewProject({...newProject, property: e.target.value})}
                            >
                              <option value="">Select property</option>
                              {featuredProperties.map(p => (
                                <option key={p.id} value={p.address}>{p.address}</option>
                              ))}
                            </select>
                          </div>
                          <div className="col-span-2">
                            <label className="text-sm font-medium text-gray-700 block mb-2">Description</label>
                            <textarea 
                              className="w-full px-3 py-2 border border-gray-300 rounded-md"
                              rows={3}
                              placeholder="Describe the work required..."
                              value={newProject.description}
                              onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700 block mb-2">Estimated Budget</label>
                            <Input 
                              placeholder="£"
                              value={newProject.budget}
                              onChange={(e) => setNewProject({...newProject, budget: e.target.value})}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700 block mb-2">Target Start Date</label>
                            <Input 
                              type="date"
                              value={newProject.startDate}
                              onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                            />
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <Button onClick={handleProjectNext} className="bg-blue-600 hover:bg-blue-700 text-white">
                            Next: Select Contractor
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Select Contractor */}
                    {projectStep === 2 && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-lg">Select Contractor</h3>
                          <div className="flex bg-gray-100 rounded-lg p-1">
                            <button
                              onClick={() => setContractorSource('portal')}
                              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                                contractorSource === 'portal' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                              }`}
                            >
                              Browse Portal
                            </button>
                            <button
                              onClick={() => setContractorSource('own')}
                              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                                contractorSource === 'own' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                              }`}
                            >
                              Add Your Own
                            </button>
                          </div>
                        </div>

                        {contractorSource === 'portal' ? (
                          <>
                            {/* Category Filter */}
                            <div>
                              <label className="text-sm font-medium text-gray-700 block mb-3">Select Trade Category</label>
                              <div className="flex flex-wrap gap-2">
                                {contractorCategories.map((cat) => (
                                  <button
                                    key={cat.id}
                                    onClick={() => setSelectedContractorCategory(selectedContractorCategory === cat.id ? null : cat.id)}
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-full border transition-all ${
                                      selectedContractorCategory === cat.id 
                                        ? 'bg-blue-50 border-blue-500 text-blue-700' 
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                  >
                                    <cat.icon className="w-4 h-4" />
                                    <span className="text-sm">{cat.name}</span>
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Contractor List */}
                            <div className="space-y-3 max-h-96 overflow-auto">
                              {mockPortalContractors
                                .filter(c => !selectedContractorCategory || c.category === selectedContractorCategory)
                                .map((contractor) => (
                                  <div 
                                    key={contractor.id}
                                    onClick={() => handleSelectContractor(contractor)}
                                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                                      selectedContractor?.id === contractor.id 
                                        ? 'border-blue-500 bg-blue-50' 
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                  >
                                    <div className="flex items-start justify-between">
                                      <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                          <HardHat className="w-6 h-6 text-gray-600" />
                                        </div>
                                        <div>
                                          <div className="flex items-center space-x-2">
                                            <h4 className="font-semibold">{contractor.name}</h4>
                                            {contractor.verified && (
                                              <Badge className="bg-green-100 text-green-700 border-0 text-xs">
                                                <Shield className="w-3 h-3 mr-1" />
                                                Verified
                                              </Badge>
                                            )}
                                          </div>
                                          <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                                            <span className="flex items-center">
                                              <Star className="w-4 h-4 text-amber-500 mr-1" />
                                              {contractor.rating} ({contractor.reviews} reviews)
                                            </span>
                                            <span className="flex items-center">
                                              <MapPin className="w-4 h-4 mr-1" />
                                              {contractor.location}
                                            </span>
                                            <span>{contractor.price}</span>
                                          </div>
                                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                                            <span>{contractor.completedJobs} jobs completed</span>
                                            <span>Response: {contractor.responseTime}</span>
                                          </div>
                                        </div>
                                      </div>
                                      {selectedContractor?.id === contractor.id && (
                                        <CheckCircle2 className="w-6 h-6 text-blue-600" />
                                      )}
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </>
                        ) : (
                          /* Add Own Contractor Form */
                          <div className="space-y-4">
                            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                              <div className="flex items-start space-x-2">
                                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                                <p className="text-sm text-amber-800">
                                  Adding your own contractor means they won't be verified by Brickkey. 
                                  We recommend using our portal contractors for added protection.
                                </p>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="text-sm font-medium text-gray-700 block mb-2">Contractor/Company Name</label>
                                <Input 
                                  placeholder="e.g., ABC Builders"
                                  value={ownContractor.name}
                                  onChange={(e) => setOwnContractor({...ownContractor, name: e.target.value})}
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium text-gray-700 block mb-2">Trade Category</label>
                                <select 
                                  className="w-full h-10 px-3 border border-gray-300 rounded-md"
                                  value={ownContractor.category}
                                  onChange={(e) => setOwnContractor({...ownContractor, category: e.target.value})}
                                >
                                  <option value="">Select category</option>
                                  {contractorCategories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="text-sm font-medium text-gray-700 block mb-2">Phone Number</label>
                                <Input 
                                  placeholder="e.g., 020 7123 4567"
                                  value={ownContractor.phone}
                                  onChange={(e) => setOwnContractor({...ownContractor, phone: e.target.value})}
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium text-gray-700 block mb-2">Email Address</label>
                                <Input 
                                  placeholder="e.g., contact@builder.com"
                                  value={ownContractor.email}
                                  onChange={(e) => setOwnContractor({...ownContractor, email: e.target.value})}
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="flex justify-between">
                          <Button variant="outline" onClick={() => setProjectStep(1)}>
                            Back
                          </Button>
                          <Button 
                            onClick={handleProjectNext} 
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                            disabled={contractorSource === 'portal' ? !selectedContractor : !ownContractor.name}
                          >
                            Next: Communication
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Communication & Contract */}
                    {projectStep === 3 && (
                      <div className="space-y-6">
                        <h3 className="font-semibold text-lg">Communicate & Generate Contract</h3>
                        
                        {/* Selected Contractor Info */}
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <HardHat className="w-5 h-5 text-blue-600" />
                              </div>
                              <div>
                                <p className="font-semibold">{selectedContractor?.name || ownContractor.name}</p>
                                <p className="text-sm text-gray-600">{selectedContractor?.location || 'Your contractor'}</p>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm" onClick={() => setShowChatModal(true)}>
                                <MessageSquare className="w-4 h-4 mr-1" />
                                Chat
                              </Button>
                              <Button variant="outline" size="sm">
                                <Phone className="w-4 h-4 mr-1" />
                                Call
                              </Button>
                            </div>
                          </div>
                        </div>

                        {/* Quick Chat Preview */}
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">Recent Messages</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3 max-h-48 overflow-auto">
                              {mockMessages.slice(-3).map((msg) => (
                                <div key={msg.id} className={`flex ${msg.sender === 'customer' ? 'justify-end' : 'justify-start'}`}>
                                  <div className={`max-w-[70%] p-3 rounded-lg ${
                                    msg.sender === 'customer' 
                                      ? 'bg-blue-600 text-white' 
                                      : 'bg-gray-100 text-gray-900'
                                  }`}>
                                    <p className="text-sm">{msg.message}</p>
                                    <p className={`text-xs mt-1 ${msg.sender === 'customer' ? 'text-blue-200' : 'text-gray-500'}`}>
                                      {msg.time}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                            <Button variant="outline" className="w-full mt-3" onClick={() => setShowChatModal(true)}>
                              Open Full Chat
                            </Button>
                          </CardContent>
                        </Card>

                        {/* Contract Generation */}
                        <Card className="border-2 border-dashed border-gray-300">
                          <CardHeader>
                            <CardTitle className="text-base flex items-center">
                              <FileSignature className="w-5 h-5 mr-2 text-blue-600" />
                              Smart Contract
                            </CardTitle>
                            <CardDescription>
                              Once you agree on the price, generate a legally binding smart contract
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            {!contractGenerated ? (
                              <div className="space-y-4">
                                <div>
                                  <label className="text-sm font-medium text-gray-700 block mb-2">Agreed Price (£)</label>
                                  <Input 
                                    placeholder="Enter agreed amount"
                                    value={agreedPrice}
                                    onChange={(e) => setAgreedPrice(e.target.value)}
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="text-sm font-medium text-gray-700 block mb-2">Start Date</label>
                                    <Input type="date" />
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium text-gray-700 block mb-2">Completion Date</label>
                                    <Input type="date" />
                                  </div>
                                </div>
                                <Button 
                                  className="w-full bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white"
                                  onClick={handleGenerateContract}
                                  disabled={!agreedPrice}
                                >
                                  <Handshake className="w-4 h-4 mr-2" />
                                  Generate Smart Contract
                                </Button>
                              </div>
                            ) : (
                              <div className="text-center py-6">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                                </div>
                                <h4 className="font-semibold text-lg text-gray-900">Contract Generated!</h4>
                                <p className="text-gray-600 mt-1">Contract #BK-2024-00127</p>
                                <div className="flex justify-center space-x-3 mt-4">
                                  <Button variant="outline" size="sm">
                                    <Eye className="w-4 h-4 mr-1" />
                                    View Contract
                                  </Button>
                                  <Button variant="outline" size="sm">
                                    <Download className="w-4 h-4 mr-1" />
                                    Download PDF
                                  </Button>
                                </div>
                              </div>
                            )}
                          </CardContent>
                        </Card>

                        <div className="flex justify-between">
                          <Button variant="outline" onClick={() => setProjectStep(2)}>
                            Back
                          </Button>
                          <Button 
                            onClick={handleAddNewProject} 
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Create Project
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Chat Modal */}
            {showChatModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <Card className="w-full max-w-2xl mx-4 h-[600px] flex flex-col">
                  <CardHeader className="border-b">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <HardHat className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{selectedContractor?.name || 'Contractor'}</CardTitle>
                          <p className="text-sm text-green-600">● Online</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setShowChatModal(false)}>
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 overflow-auto p-4">
                    <div className="space-y-4">
                      {mockMessages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'customer' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[70%] p-3 rounded-lg ${
                            msg.sender === 'customer' 
                              ? 'bg-blue-600 text-white' 
                              : 'bg-gray-100 text-gray-900'
                          }`}>
                            <p className="text-sm">{msg.message}</p>
                            <p className={`text-xs mt-1 ${msg.sender === 'customer' ? 'text-blue-200' : 'text-gray-500'}`}>
                              {msg.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <div className="p-4 border-t">
                    <div className="flex space-x-2">
                      <Input 
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      />
                      <Button onClick={handleSendMessage} className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
                <p className="text-gray-600">Manage renovation and improvement projects</p>
              </div>
              <div className="flex space-x-3">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button className="px-4 py-2 rounded-md text-sm font-medium bg-white text-gray-900 shadow-sm">
                    All Projects
                  </button>
                  <button className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900">
                    By Property
                  </button>
                </div>
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white"
                  onClick={handleCreateProject}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </div>
            </div>

            {/* Cost Overview Dashboard */}
            <div className="grid grid-cols-5 gap-4">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-blue-100">Total Budget</p>
                  <p className="text-3xl font-bold">£{(projects.reduce((sum, p) => sum + p.budget, 0)).toLocaleString()}</p>
                  <p className="text-xs text-blue-200 mt-1">{projects.length} projects</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-green-100">Total Spent</p>
                  <p className="text-3xl font-bold">£{(projects.reduce((sum, p) => sum + p.spent, 0)).toLocaleString()}</p>
                  <p className="text-xs text-green-200 mt-1">{Math.round((projects.reduce((sum, p) => sum + p.spent, 0) / projects.reduce((sum, p) => sum + p.budget, 0)) * 100)}% of budget</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-amber-100">Remaining</p>
                  <p className="text-3xl font-bold">£{(projects.reduce((sum, p) => sum + (p.budget - p.spent), 0)).toLocaleString()}</p>
                  <p className="text-xs text-amber-200 mt-1">Across all projects</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Active</p>
                  <p className="text-3xl font-bold text-blue-600">{projects.filter(p => p.status === 'in_progress').length}</p>
                  <p className="text-xs text-gray-500 mt-1">In progress</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-3xl font-bold text-green-600">{projects.filter(p => p.status === 'completed').length}</p>
                  <p className="text-xs text-gray-500 mt-1">This year</p>
                </CardContent>
              </Card>
            </div>

            {/* Property-wise Cost Breakdown */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Cost Breakdown by Property</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[...new Set(projects.map(p => p.property))].map((property) => {
                    const propertyProjects = projects.filter(p => p.property === property);
                    const totalBudget = propertyProjects.reduce((sum, p) => sum + p.budget, 0);
                    const totalSpent = propertyProjects.reduce((sum, p) => sum + p.spent, 0);
                    const progress = Math.round((totalSpent / totalBudget) * 100);
                    
                    return (
                      <div key={property} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Home className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{property}</p>
                              <p className="text-sm text-gray-500">{propertyProjects.length} project(s)</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">£{totalSpent.toLocaleString()} <span className="text-gray-400 font-normal">/ £{totalBudget.toLocaleString()}</span></p>
                            <p className="text-sm text-gray-500">{progress}% spent</p>
                          </div>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${progress > 90 ? 'bg-red-500' : progress > 70 ? 'bg-amber-500' : 'bg-blue-500'}`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Active Contractors - Quick Communication */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Your Contractors</CardTitle>
                  <Badge className="bg-green-100 text-green-700 border-0">{new Set(projects.map(p => p.builder).filter(b => b !== 'TBD')).size} Active</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {[...new Set(projects.map(p => p.builder).filter(b => b !== 'TBD'))].map((builder, idx) => {
                    const contractor = mockPortalContractors.find(c => c.name === builder);
                    const builderProjects = projects.filter(p => p.builder === builder);
                    
                    return (
                      <div key={idx} className="p-4 border rounded-lg hover:shadow-md transition-all">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                              <HardHat className="w-5 h-5 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{builder}</p>
                              {contractor && (
                                <div className="flex items-center space-x-1 text-xs text-gray-500">
                                  <Star className="w-3 h-3 text-amber-500" />
                                  <span>{contractor.rating}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-3">{builderProjects.length} project(s)</p>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs"
                            onClick={() => {
                              setSelectedContractor(contractor || { name: builder });
                              setShowChatModal(true);
                            }}
                          >
                            <MessageSquare className="w-3 h-3 mr-1" />
                            Chat
                          </Button>
                          <Button size="sm" variant="outline" className="text-xs">
                            <Phone className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                  
                  {/* Add Contractor Card */}
                  <div 
                    className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer flex flex-col items-center justify-center"
                    onClick={handleCreateProject}
                  >
                    <Plus className="w-8 h-8 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">Add Contractor</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Projects List - Grouped by Property */}
            <div className="space-y-6">
              {[...new Set(projects.map(p => p.property))].map((property) => {
                const propertyProjects = projects.filter(p => p.property === property);
                
                return (
                  <Card key={property}>
                    <CardHeader className="pb-2 bg-gray-50 rounded-t-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Home className="w-5 h-5 text-blue-600" />
                          <div>
                            <CardTitle className="text-base">{property}</CardTitle>
                            <CardDescription>{propertyProjects.length} project(s)</CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-sm text-gray-500">Total Budget</p>
                            <p className="font-semibold">£{propertyProjects.reduce((sum, p) => sum + p.budget, 0).toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500">Spent</p>
                            <p className="font-semibold text-blue-600">£{propertyProjects.reduce((sum, p) => sum + p.spent, 0).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="divide-y divide-gray-100">
                        {propertyProjects.map((project) => (
                          <div key={project.id} className="p-4 hover:bg-gray-50 transition-all">
                            <div className="flex items-center justify-between">
                              {/* Project Info */}
                              <div className="flex items-center space-x-4 flex-1">
                                <div className={`w-2 h-12 rounded-full ${
                                  project.status === 'completed' ? 'bg-green-500' :
                                  project.status === 'in_progress' ? 'bg-blue-500' :
                                  'bg-amber-500'
                                }`} />
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2">
                                    <h4 className="font-semibold">{project.name}</h4>
                                    <Badge className={`text-xs ${getStatusColor(project.status)}`}>
                                      {project.status.replace('_', ' ').toUpperCase()}
                                    </Badge>
                                    {project.hasContract && (
                                      <Badge className="bg-purple-100 text-purple-700 border-0 text-xs">
                                        <FileSignature className="w-3 h-3 mr-1" />
                                        Contract
                                      </Badge>
                                    )}
                                    {project.id > 3 && (
                                      <Badge className="bg-green-100 text-green-700 border-0 text-xs">NEW</Badge>
                                    )}
                                  </div>
                                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                                    <span className="flex items-center">
                                      <Building2 className="w-4 h-4 mr-1" />
                                      {project.builder}
                                    </span>
                                    <span className="flex items-center">
                                      <Calendar className="w-4 h-4 mr-1" />
                                      {project.startDate}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Cost Tracking */}
                              <div className="flex items-center space-x-6">
                                <div className="w-32">
                                  <div className="flex justify-between text-xs mb-1">
                                    <span className="text-gray-500">Progress</span>
                                    <span className="font-medium">{project.progress}%</span>
                                  </div>
                                  <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                    <div 
                                      className={`h-full rounded-full ${project.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                                      style={{ width: `${project.progress}%` }}
                                    />
                                  </div>
                                </div>
                                
                                <div className="text-right min-w-[100px]">
                                  <p className="text-xs text-gray-500">Budget</p>
                                  <p className="font-semibold">£{project.budget.toLocaleString()}</p>
                                </div>
                                
                                <div className="text-right min-w-[100px]">
                                  <p className="text-xs text-gray-500">Spent</p>
                                  <p className="font-semibold text-blue-600">£{project.spent.toLocaleString()}</p>
                                </div>
                                
                                <div className="text-right min-w-[100px]">
                                  <p className="text-xs text-gray-500">Remaining</p>
                                  <p className={`font-semibold ${(project.budget - project.spent) < 0 ? 'text-red-600' : 'text-green-600'}`}>
                                    £{(project.budget - project.spent).toLocaleString()}
                                  </p>
                                </div>

                                {/* Quick Actions */}
                                <div className="flex items-center space-x-2">
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    className="text-blue-600 border-blue-200 hover:bg-blue-50"
                                    onClick={() => {
                                      const contractor = mockPortalContractors.find(c => c.id === project.contractorId) || { name: project.builder };
                                      setSelectedContractor(contractor);
                                      setShowChatModal(true);
                                    }}
                                  >
                                    <MessageSquare className="w-4 h-4" />
                                  </Button>
                                  <Button size="sm" variant="ghost">
                                    <MoreVertical className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Find More Contractors */}
            <Card className="border-dashed border-2">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Search className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Find More Contractors</h3>
                      <p className="text-sm text-gray-600">Browse verified professionals in your area</p>
                    </div>
                  </div>
                  <Button variant="outline">
                    Browse Contractors
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'costings':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Costings & Invoices</h2>
                <p className="text-gray-600">Track all renovation expenses and invoices</p>
              </div>
              <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Invoice
              </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Total Spent</p>
                  <p className="text-2xl font-bold">£25,500</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-amber-600">£7,300</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">This Month</p>
                  <p className="text-2xl font-bold">£4,500</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Invoices</p>
                  <p className="text-2xl font-bold">{mockInvoices.length}</p>
                </CardContent>
              </Card>
            </div>

            {/* Invoices Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Recent Invoices</CardTitle>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <Input placeholder="Search invoices..." className="pl-9 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-1" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockInvoices.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Receipt className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{invoice.vendor}</p>
                          <p className="text-sm text-gray-600">{invoice.description}</p>
                          <p className="text-xs text-gray-500">{invoice.project}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <p className="font-semibold">£{invoice.amount.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">{invoice.date}</p>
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
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'rental':
        return (
          <div className="space-y-6">
            {/* Email Modal */}
            {showEmailModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <Card className="w-full max-w-lg mx-4">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Send to Accountant</CardTitle>
                      <Button variant="ghost" size="sm" onClick={() => setShowEmailModal(false)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <CardDescription>
                      Send {selectedStatements.length} rental statement(s) to your accountant
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {emailSent ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <CheckCircle2 className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">Email Sent!</h3>
                        <p className="text-gray-600 mt-1">Statements have been sent successfully</p>
                      </div>
                    ) : (
                      <>
                        <div>
                          <label className="text-sm font-medium text-gray-700 block mb-2">
                            Select Accountant
                          </label>
                          <div className="space-y-2">
                            {mockAccountants.map((acc) => (
                              <div 
                                key={acc.id}
                                onClick={() => setAccountantEmail(acc.email)}
                                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                                  accountantEmail === acc.email 
                                    ? 'border-blue-500 bg-blue-50' 
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                              >
                                <p className="font-medium">{acc.name}</p>
                                <p className="text-sm text-gray-600">{acc.firm}</p>
                                <p className="text-sm text-blue-600">{acc.email}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium text-gray-700 block mb-2">
                            Or enter email manually
                          </label>
                          <Input 
                            type="email"
                            placeholder="accountant@email.com"
                            value={accountantEmail}
                            onChange={(e) => setAccountantEmail(e.target.value)}
                          />
                        </div>

                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="text-sm font-medium text-gray-700 mb-2">Statements to send:</p>
                          <div className="space-y-1 max-h-32 overflow-auto">
                            {mockRentalStatements
                              .filter(s => selectedStatements.includes(s.id))
                              .map(s => (
                                <p key={s.id} className="text-sm text-gray-600">
                                  • {s.property} - {s.period}
                                </p>
                              ))
                            }
                          </div>
                        </div>

                        <div className="flex space-x-3">
                          <Button 
                            variant="outline" 
                            className="flex-1"
                            onClick={() => setShowEmailModal(false)}
                          >
                            Cancel
                          </Button>
                          <Button 
                            className="flex-1 bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white"
                            onClick={handleSendToAccountant}
                            disabled={!accountantEmail || selectedStatements.length === 0}
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Send Email
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Rental Statements</h2>
                <p className="text-gray-600">Track rental income and send statements to your accountant</p>
              </div>
              <div className="flex space-x-3">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export All
                </Button>
                <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Statement
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Total Rental Income</p>
                  <p className="text-2xl font-bold">£15,400</p>
                  <p className="text-xs text-gray-500 mt-1">This year</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Monthly Average</p>
                  <p className="text-2xl font-bold">£6,300</p>
                  <p className="text-xs text-gray-500 mt-1">2 properties</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Outstanding</p>
                  <p className="text-2xl font-bold text-amber-600">£2,800</p>
                  <p className="text-xs text-gray-500 mt-1">1 pending payment</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Statements</p>
                  <p className="text-2xl font-bold">{mockRentalStatements.length}</p>
                  <p className="text-xs text-gray-500 mt-1">Total records</p>
                </CardContent>
              </Card>
            </div>

            {/* Action Bar */}
            {selectedStatements.length > 0 && (
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-blue-900">
                      {selectedStatements.length} statement(s) selected
                    </p>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="bg-white">
                        <Download className="w-4 h-4 mr-1" />
                        Download PDF
                      </Button>
                      <Button variant="outline" size="sm" className="bg-white">
                        <Printer className="w-4 h-4 mr-1" />
                        Print
                      </Button>
                      <Button 
                        size="sm" 
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => setShowEmailModal(true)}
                      >
                        <Mail className="w-4 h-4 mr-1" />
                        Email to Accountant
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Statements Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Rental Statements</CardTitle>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <Input placeholder="Search statements..." className="pl-9 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-1" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <CalendarDays className="w-4 h-4 mr-1" />
                      Date Range
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Table Header */}
                <div className="flex items-center p-3 bg-gray-100 rounded-t-lg text-sm font-medium text-gray-700">
                  <div className="w-8">
                    <input 
                      type="checkbox"
                      checked={selectedStatements.length === mockRentalStatements.length}
                      onChange={handleSelectAllStatements}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                  </div>
                  <div className="flex-1">Property / Tenant</div>
                  <div className="w-32">Period</div>
                  <div className="w-28 text-right">Amount</div>
                  <div className="w-24 text-center">Status</div>
                  <div className="w-32">Payment Date</div>
                  <div className="w-24 text-center">Actions</div>
                </div>

                {/* Table Rows */}
                <div className="divide-y divide-gray-100">
                  {mockRentalStatements.map((statement) => (
                    <div 
                      key={statement.id} 
                      className={`flex items-center p-3 hover:bg-gray-50 transition-all ${
                        selectedStatements.includes(statement.id) ? 'bg-blue-50' : ''
                      }`}
                    >
                      <div className="w-8">
                        <input 
                          type="checkbox"
                          checked={selectedStatements.includes(statement.id)}
                          onChange={() => handleSelectStatement(statement.id)}
                          className="w-4 h-4 rounded border-gray-300"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{statement.property}</p>
                        <p className="text-sm text-gray-600">{statement.tenant}</p>
                      </div>
                      <div className="w-32">
                        <p className="font-medium">{statement.period}</p>
                      </div>
                      <div className="w-28 text-right">
                        <p className="font-semibold">£{statement.rentAmount.toLocaleString()}</p>
                      </div>
                      <div className="w-24 text-center">
                        <Badge className={getStatusColor(statement.status)}>
                          {statement.status.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="w-32">
                        <p className="text-sm text-gray-600">
                          {statement.paidDate || '-'}
                        </p>
                        <p className="text-xs text-gray-400">{statement.paymentMethod}</p>
                      </div>
                      <div className="w-24 flex justify-center space-x-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Saved Accountants */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Saved Accountants</CardTitle>
                  <Button variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-1" />
                    Add Accountant
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {mockAccountants.map((acc) => (
                    <div key={acc.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{acc.name}</p>
                          <p className="text-sm text-gray-600">{acc.firm}</p>
                          <p className="text-sm text-blue-600">{acc.email}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Mail className="w-4 h-4 mr-1" />
                        Send
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'insights':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">AI Insights</h2>
                <p className="text-gray-600">Smart recommendations to maximize your property value</p>
              </div>
              <Badge className="bg-purple-100 text-purple-700 border-0 px-3 py-1">
                <Brain className="w-4 h-4 mr-1 inline" />
                Powered by AI
              </Badge>
            </div>

            {/* Insights Cards */}
            <div className="grid grid-cols-2 gap-4">
              {mockInsights.map((insight) => (
                <Card key={insight.id} className="hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          insight.type === 'value_increase' ? 'bg-green-100' :
                          insight.type === 'market_trend' ? 'bg-blue-100' :
                          insight.type === 'recommendation' ? 'bg-purple-100' :
                          'bg-amber-100'
                        }`}>
                          {insight.type === 'value_increase' && <TrendingUp className="w-5 h-5 text-green-600" />}
                          {insight.type === 'market_trend' && <BarChart3 className="w-5 h-5 text-blue-600" />}
                          {insight.type === 'recommendation' && <Lightbulb className="w-5 h-5 text-purple-600" />}
                          {insight.type === 'alert' && <AlertCircle className="w-5 h-5 text-amber-600" />}
                        </div>
                        <div>
                          <h3 className="font-semibold">{insight.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 text-green-600">
                        <ArrowUpRight className="w-4 h-4" />
                        <span className="font-semibold">{insight.impact}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Value Projection Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Property Value Projection</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-blue-400 mx-auto mb-2" />
                    <p className="text-gray-500">Interactive value projection chart</p>
                    <p className="text-sm text-gray-400">Based on market trends and improvements</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'documents':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Documents</h2>
                <p className="text-gray-600">All your property documents in one place</p>
              </div>
              <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                <Upload className="w-4 h-4 mr-2" />
                Upload Document
              </Button>
            </div>

            {/* Document Categories */}
            <div className="grid grid-cols-4 gap-4">
              <Card className="cursor-pointer hover:shadow-lg transition-all">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <FileCheck className="w-6 h-6 text-blue-600" />
                  </div>
                  <p className="font-medium">Ownership</p>
                  <p className="text-sm text-gray-500">2 docs</p>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:shadow-lg transition-all">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <FileText className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="font-medium">Certificates</p>
                  <p className="text-sm text-gray-500">3 docs</p>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:shadow-lg transition-all">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Receipt className="w-6 h-6 text-amber-600" />
                  </div>
                  <p className="font-medium">Invoices</p>
                  <p className="text-sm text-gray-500">5 docs</p>
                </CardContent>
              </Card>
              <Card className="cursor-pointer hover:shadow-lg transition-all">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <FolderOpen className="w-6 h-6 text-purple-600" />
                  </div>
                  <p className="font-medium">Planning</p>
                  <p className="text-sm text-gray-500">1 doc</p>
                </CardContent>
              </Card>
            </div>

            {/* Documents List */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">All Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-sm text-gray-500">{doc.date} • {doc.size}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className="bg-gray-100 text-gray-700 border-0">{doc.type}</Badge>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'images':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Images & Gallery</h2>
                <p className="text-gray-600">Property and renovation photos</p>
              </div>
              <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                <Camera className="w-4 h-4 mr-2" />
                Upload Photos
              </Button>
            </div>

            {/* Filter Tabs */}
            <div className="flex space-x-2">
              {['All', 'Before', 'After', 'Exterior', 'Interior'].map((filter) => (
                <Button key={filter} variant="outline" size="sm" className="rounded-full">
                  {filter}
                </Button>
              ))}
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-3 gap-4">
              {mockImages.map((image) => (
                <Card key={image.id} className="overflow-hidden cursor-pointer hover:shadow-lg transition-all group">
                  <div className="relative">
                    <img 
                      src={image.url} 
                      alt={image.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                      <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
                    <Badge className={`absolute top-2 right-2 ${
                      image.category === 'before' ? 'bg-red-500' :
                      image.category === 'after' ? 'bg-green-500' :
                      'bg-blue-500'
                    } text-white border-0`}>
                      {image.category}
                    </Badge>
                  </div>
                  <CardContent className="p-3">
                    <p className="font-medium text-sm">{image.name}</p>
                    <p className="text-xs text-gray-500">{image.date}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'activity':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Activity Log</h2>
              <p className="text-gray-600">Recent activity across your properties</p>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="space-y-6">
                  {[
                    { action: 'Document uploaded', detail: 'Kitchen Invoice - Smith Construction', time: '2 hours ago', icon: Upload },
                    { action: 'Project updated', detail: 'Kitchen Renovation progress: 65%', time: '5 hours ago', icon: Hammer },
                    { action: 'AI Insight generated', detail: 'New market trend analysis available', time: '1 day ago', icon: Brain },
                    { action: 'Invoice paid', detail: 'Premier Electrics - £3,200', time: '2 days ago', icon: CheckCircle2 },
                    { action: 'Photo uploaded', detail: 'Kitchen After - renovation complete', time: '3 days ago', icon: Camera },
                    { action: 'Ownership verified', detail: '42 Primrose Hill, London NW3 3AB', time: '1 week ago', icon: FileCheck },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{item.action}</p>
                        <p className="text-sm text-gray-600">{item.detail}</p>
                        <p className="text-xs text-gray-400 mt-1">{item.time}</p>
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
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
              <p className="text-gray-600">Manage your account and preferences</p>
            </div>

            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Profile Information</CardTitle>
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
                  </div>
                  <Button>Save Changes</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {['Email notifications for AI insights', 'Project status updates', 'Market trend alerts', 'Invoice reminders'].map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span>{item}</span>
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-red-200">
                <CardHeader>
                  <CardTitle className="text-lg text-red-600">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="text-red-600 border-red-300 hover:bg-red-50">
                    Delete Account
                  </Button>
                </CardContent>
              </Card>
            </div>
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
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-3 pl-4 border-l">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-red-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user?.fullName?.charAt(0) || 'U'}
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{user?.fullName || user?.email}</p>
                  <p className="text-xs text-gray-500">{userTypeLabels[user?.userType] || 'User'}</p>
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
                    ? 'bg-blue-50 text-blue-600 font-medium' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-blue-600' : 'text-gray-500'}`} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Quick Stats in Sidebar */}
          <div className="p-4 border-t border-gray-200 mt-4">
            <div className="bg-gradient-to-br from-blue-50 to-red-50 rounded-lg p-4">
              <p className="text-xs text-gray-600 mb-1">Portfolio Value</p>
              <p className="text-xl font-bold text-gray-900">£4.32M</p>
              <div className="flex items-center mt-1 text-green-600 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>+6.6% this month</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default MyProperties;
