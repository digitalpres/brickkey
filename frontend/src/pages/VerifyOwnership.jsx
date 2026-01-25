import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Upload, FileText, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, 
  Home, Shield, Camera, CreditCard, User, Building2, MapPin, Search,
  FileCheck, Clock, X, Eye, Loader2, BadgeCheck, Lock
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';
import { featuredProperties } from '../mock';

const requiredDocuments = [
  {
    id: 'title_deed',
    name: 'Title Deed / Land Registry',
    description: 'Official land registry document showing property ownership',
    icon: FileText,
    required: true
  },
  {
    id: 'proof_address',
    name: 'Proof of Address',
    description: 'Utility bill or council tax statement (within last 3 months)',
    icon: Home,
    required: true
  },
  {
    id: 'photo_id',
    name: 'Photo ID',
    description: 'Passport or driving licence',
    icon: CreditCard,
    required: true
  },
  {
    id: 'mortgage_statement',
    name: 'Mortgage Statement',
    description: 'Recent mortgage statement (if applicable)',
    icon: Building2,
    required: false
  }
];

const VerifyOwnership = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [uploadedDocs, setUploadedDocs] = useState({});
  const [verificationStatus, setVerificationStatus] = useState('pending'); // pending, verifying, verified, failed
  const [isVerifying, setIsVerifying] = useState(false);
  const [demoMode, setDemoMode] = useState(false);

  // Demo function to simulate the full verification flow
  const runDemo = () => {
    setDemoMode(true);
    setSelectedProperty(featuredProperties[0]);
    setUploadedDocs({
      title_deed: { name: 'Land_Registry_Title.pdf', size: 1245678, type: 'application/pdf', uploadedAt: new Date().toISOString() },
      proof_address: { name: 'Council_Tax_Statement.pdf', size: 856432, type: 'application/pdf', uploadedAt: new Date().toISOString() },
      photo_id: { name: 'Passport_Scan.jpg', size: 2345678, type: 'image/jpeg', uploadedAt: new Date().toISOString() }
    });
    setStep(3);
    setIsVerifying(true);
    setVerificationStatus('verifying');

    setTimeout(() => {
      setVerificationStatus('verified');
      setIsVerifying(false);
    }, 3000);
  };

  // Redirect if not authenticated or not a homeowner
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <CardTitle>Please Sign In</CardTitle>
            <CardDescription>You need to be logged in to verify property ownership</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/get-started">
              <Button className="w-full bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                Get Started
              </Button>
            </Link>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">Or</span>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="w-full border-amber-300 text-amber-700 hover:bg-amber-50"
              onClick={runDemo}
              data-testid="demo-btn"
            >
              View Demo of Digital ID Creation
            </Button>
          </CardContent>
        </Card>
      </div>
    );
          </CardContent>
        </Card>
      </div>
    );
  }

  const handlePropertySearch = (e) => {
    e.preventDefault();
    // In real app, this would search the database
  };

  const handleSelectProperty = (property) => {
    setSelectedProperty(property);
    setStep(2);
  };

  const handleFileUpload = (docId, file) => {
    if (file) {
      setUploadedDocs(prev => ({
        ...prev,
        [docId]: {
          name: file.name,
          size: file.size,
          type: file.type,
          uploadedAt: new Date().toISOString()
        }
      }));
    }
  };

  const handleRemoveFile = (docId) => {
    setUploadedDocs(prev => {
      const newDocs = { ...prev };
      delete newDocs[docId];
      return newDocs;
    });
  };

  const canProceedToVerification = () => {
    const requiredIds = requiredDocuments.filter(d => d.required).map(d => d.id);
    return requiredIds.every(id => uploadedDocs[id]);
  };

  const handleStartVerification = () => {
    setStep(3);
    setIsVerifying(true);
    setVerificationStatus('verifying');

    // Simulate verification process
    setTimeout(() => {
      setVerificationStatus('verified');
      setIsVerifying(false);
    }, 4000);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-red-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_3d4a1e1b-9065-4daa-8435-ea7c470b2878/artifacts/a21qal8t_Brickkey%20Logo.webp" 
                alt="Brickkey Logo" 
                className="h-12 w-auto"
              />
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/my-properties" className="text-gray-700 hover:text-gray-900">My Properties</Link>
              <Link to="/search" className="text-gray-700 hover:text-gray-900">Search</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              {step > 1 ? <CheckCircle2 className="w-5 h-5" /> : '1'}
            </div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              {step > 2 ? <CheckCircle2 className="w-5 h-5" /> : '2'}
            </div>
            <div className={`w-16 h-1 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              3
            </div>
          </div>
        </div>

        {/* Step Labels */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-12 text-sm">
            <span className={step === 1 ? 'text-blue-600 font-semibold' : 'text-gray-500'}>Find Property</span>
            <span className={step === 2 ? 'text-blue-600 font-semibold' : 'text-gray-500'}>Upload Documents</span>
            <span className={step === 3 ? 'text-blue-600 font-semibold' : 'text-gray-500'}>Verification</span>
          </div>
        </div>

        {/* Step 1: Find Property */}
        {step === 1 && (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Home className="w-8 h-8 text-blue-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Property</h1>
              <p className="text-gray-600">Search for your property to begin the ownership verification process</p>
            </div>

            {/* Search Box */}
            <Card className="border-2 border-gray-200 mb-8">
              <CardContent className="pt-6">
                <form onSubmit={handlePropertySearch} className="flex space-x-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Enter your property address or postcode..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-12"
                    />
                  </div>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-6">
                    Search
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Sample Properties */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Select your property:</h3>
              {featuredProperties.map((property) => (
                <Card 
                  key={property.id}
                  onClick={() => handleSelectProperty(property)}
                  className="border-2 border-gray-200 hover:border-blue-400 cursor-pointer transition-all"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={property.image} 
                        alt={property.address}
                        className="w-24 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{property.address}</h4>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                          <span>{property.propertyType}</span>
                          <span>•</span>
                          <span>{property.bedrooms} beds</span>
                          <span>•</span>
                          <span>{property.bathrooms} baths</span>
                        </div>
                        <Badge className="mt-2 bg-gray-100 text-gray-700 border-0 text-xs">
                          ID: {property.passportId}
                        </Badge>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-800">Can't find your property?</p>
                  <p className="text-sm text-amber-700 mt-1">
                    If your property isn't listed, you can add it manually. We'll verify it against Land Registry records.
                  </p>
                  <Button variant="outline" size="sm" className="mt-2 text-amber-700 border-amber-300 hover:bg-amber-100">
                    Add Property Manually
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Step 2: Upload Documents */}
        {step === 2 && selectedProperty && (
          <>
            <Button 
              variant="ghost" 
              onClick={() => setStep(1)}
              className="mb-6"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to property selection
            </Button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-blue-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Ownership Documents</h1>
              <p className="text-gray-600">Provide documents to verify you are the owner of this property</p>
            </div>

            {/* Selected Property Card */}
            <Card className="border-2 border-blue-200 bg-blue-50 mb-8">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <img 
                    src={selectedProperty.image} 
                    alt={selectedProperty.address}
                    className="w-20 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-gray-900">{selectedProperty.address}</h4>
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    </div>
                    <Badge className="mt-1 bg-blue-100 text-blue-700 border-0 text-xs">
                      {selectedProperty.passportId}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Document Upload Section */}
            <div className="space-y-4 mb-8">
              {requiredDocuments.map((doc) => {
                const isUploaded = uploadedDocs[doc.id];
                const IconComponent = doc.icon;

                return (
                  <Card 
                    key={doc.id}
                    className={`border-2 transition-all ${
                      isUploaded 
                        ? 'border-green-300 bg-green-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          isUploaded ? 'bg-green-100' : 'bg-gray-100'
                        }`}>
                          {isUploaded ? (
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          ) : (
                            <IconComponent className="w-6 h-6 text-gray-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-semibold text-gray-900">{doc.name}</h4>
                            {doc.required && (
                              <Badge className="bg-red-100 text-red-700 border-0 text-xs">Required</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
                          
                          {isUploaded ? (
                            <div className="mt-3 flex items-center justify-between bg-white rounded-lg p-3 border border-green-200">
                              <div className="flex items-center space-x-3">
                                <FileText className="w-5 h-5 text-green-600" />
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{uploadedDocs[doc.id].name}</p>
                                  <p className="text-xs text-gray-500">{formatFileSize(uploadedDocs[doc.id].size)}</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-red-500 hover:text-red-700"
                                  onClick={() => handleRemoveFile(doc.id)}
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="mt-3">
                              <label className="cursor-pointer">
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 hover:bg-blue-50 transition-all">
                                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                                  <p className="text-sm text-gray-600">
                                    <span className="text-blue-600 font-medium">Click to upload</span> or drag and drop
                                  </p>
                                  <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG up to 10MB</p>
                                </div>
                                <input
                                  type="file"
                                  className="hidden"
                                  accept=".pdf,.jpg,.jpeg,.png"
                                  onChange={(e) => handleFileUpload(doc.id, e.target.files[0])}
                                />
                              </label>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Progress Summary */}
            <Card className="border-2 border-gray-200 mb-8">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Upload Progress</p>
                    <p className="text-sm text-gray-600">
                      {Object.keys(uploadedDocs).length} of {requiredDocuments.filter(d => d.required).length} required documents uploaded
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {requiredDocuments.filter(d => d.required).map((doc) => (
                      <div 
                        key={doc.id}
                        className={`w-3 h-3 rounded-full ${
                          uploadedDocs[doc.id] ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Continue Button */}
            <Button 
              size="lg"
              onClick={handleStartVerification}
              disabled={!canProceedToVerification()}
              className="w-full bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white h-14 text-lg disabled:opacity-50"
            >
              Start Verification
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </>
        )}

        {/* Step 3: Verification */}
        {step === 3 && selectedProperty && (
          <>
            <div className="text-center mb-8">
              {verificationStatus === 'verifying' ? (
                <>
                  <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-6">
                    <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Verifying Your Documents</h1>
                  <p className="text-gray-600">Please wait while we verify your ownership documents...</p>
                </>
              ) : verificationStatus === 'verified' ? (
                <>
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <BadgeCheck className="w-10 h-10 text-green-600" />
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Ownership Verified!</h1>
                  <p className="text-gray-600">Your property ownership has been successfully verified</p>
                </>
              ) : (
                <>
                  <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
                    <X className="w-10 h-10 text-red-600" />
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Verification Failed</h1>
                  <p className="text-gray-600">We couldn't verify your ownership. Please check your documents.</p>
                </>
              )}
            </div>

            {verificationStatus === 'verifying' && (
              <Card className="border-2 border-blue-200 bg-blue-50 mb-8">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">Documents received</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                      <span className="text-gray-700">Checking Land Registry records...</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-400">Verifying identity documents</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-400">Creating digital property passport</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {verificationStatus === 'verified' && (
              <>
                {/* Digital Property Passport */}
                <Card className="border-2 border-green-300 bg-gradient-to-br from-green-50 to-white mb-8 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-600 to-red-500 p-4 text-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Shield className="w-8 h-8" />
                        <div>
                          <p className="text-sm opacity-80">Verified Property Passport</p>
                          <p className="font-bold text-lg">BRICKKEY.AI</p>
                        </div>
                      </div>
                      <BadgeCheck className="w-10 h-10" />
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-6">
                      <img 
                        src={selectedProperty.image} 
                        alt={selectedProperty.address}
                        className="w-32 h-24 object-cover rounded-lg border-2 border-gray-200"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900">{selectedProperty.address}</h3>
                        <p className="text-gray-600 mt-1">{selectedProperty.propertyType} • {selectedProperty.bedrooms} beds • {selectedProperty.bathrooms} baths</p>
                        
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">DIGITAL PASSPORT ID</p>
                          <p className="text-lg font-mono font-bold text-blue-600">{selectedProperty.passportId}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4">
                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                          <span className="text-sm font-medium text-green-800">Ownership Verified</span>
                        </div>
                        <p className="text-xs text-green-700 mt-1">Land Registry Confirmed</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center space-x-2">
                          <User className="w-5 h-5 text-blue-600" />
                          <span className="text-sm font-medium text-blue-800">Owner</span>
                        </div>
                        <p className="text-xs text-blue-700 mt-1">{demoMode ? 'John Smith' : (user?.fullName || user?.email)}</p>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Lock className="w-5 h-5 text-amber-600" />
                        <p className="text-sm text-amber-800">
                          This passport is cryptographically secured and linked to your verified identity.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Next Steps */}
                <Card className="border-2 border-gray-200 mb-8">
                  <CardHeader>
                    <CardTitle className="text-lg">What's Next?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Camera className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Upload Renovation Photos</p>
                        <p className="text-sm text-gray-600">Document improvements to increase your valuation</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                        <FileCheck className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Add Builder Verification</p>
                        <p className="text-sm text-gray-600">Get your renovations confirmed by contractors</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <Link to={`/property/${selectedProperty.id}`} className="flex-1">
                    <Button variant="outline" size="lg" className="w-full h-14">
                      View Property Details
                    </Button>
                  </Link>
                  <Link to="/my-properties" className="flex-1">
                    <Button size="lg" className="w-full bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white h-14">
                      Go to My Properties
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyOwnership;
