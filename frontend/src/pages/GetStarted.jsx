import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Hammer, Briefcase, Users, FileText, ArrowRight, ArrowLeft, Mail, Lock, User, Building2, CheckCircle2, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth, TEST_CREDENTIALS } from '../context/AuthContext';

const userTypes = [
  {
    id: 'homeowner',
    title: 'Homeowner',
    description: 'Document renovations, track property value, and build your property passport',
    icon: Home,
    color: 'blue',
    benefits: ['Upload renovation documentation', 'Track property value changes', 'Get AI-verified improvements', 'Share with potential buyers']
  },
  {
    id: 'builder',
    title: 'Builder / Contractor',
    description: 'Verify your work, build trust with clients, and grow your reputation',
    icon: Hammer,
    color: 'red',
    benefits: ['Confirm completed projects', 'Build verified portfolio', 'Connect with homeowners', 'Increase client trust']
  },
  {
    id: 'professional',
    title: 'Property Professional',
    description: 'Access comprehensive property data for valuations and assessments',
    icon: Briefcase,
    color: 'purple',
    benefits: ['Detailed property reports', 'Historical price data', 'Renovation history access', 'Professional analytics']
  },
  {
    id: 'agent',
    title: 'Estate Agent',
    description: 'Get accurate valuations and verified property information for listings',
    icon: Users,
    color: 'green',
    benefits: ['Verified property passports', 'Accurate market valuations', 'Renovation documentation', 'Buyer confidence tools']
  },
  {
    id: 'buyer',
    title: 'Property Buyer',
    description: 'Looking to buy a property? Get AI insights, reports, and tools to make smarter decisions',
    icon: FileText,
    color: 'orange',
    benefits: ['AI property recommendations', 'Compare properties side-by-side', 'Affordability calculator', 'Purchase detailed reports']
  }
];

const colorClasses = {
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    hoverBorder: 'hover:border-blue-400',
    selectedBorder: 'border-blue-500',
    selectedBg: 'bg-blue-50',
    icon: 'text-blue-600',
    iconBg: 'bg-blue-100',
    badge: 'bg-blue-100 text-blue-700'
  },
  red: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    hoverBorder: 'hover:border-red-400',
    selectedBorder: 'border-red-500',
    selectedBg: 'bg-red-50',
    icon: 'text-red-600',
    iconBg: 'bg-red-100',
    badge: 'bg-red-100 text-red-700'
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    hoverBorder: 'hover:border-purple-400',
    selectedBorder: 'border-purple-500',
    selectedBg: 'bg-purple-50',
    icon: 'text-purple-600',
    iconBg: 'bg-purple-100',
    badge: 'bg-purple-100 text-purple-700'
  },
  green: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    hoverBorder: 'hover:border-green-400',
    selectedBorder: 'border-green-500',
    selectedBg: 'bg-green-50',
    icon: 'text-green-600',
    iconBg: 'bg-green-100',
    badge: 'bg-green-100 text-green-700'
  },
  orange: {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    hoverBorder: 'hover:border-orange-400',
    selectedBorder: 'border-orange-500',
    selectedBg: 'bg-orange-50',
    icon: 'text-orange-600',
    iconBg: 'bg-orange-100',
    badge: 'bg-orange-100 text-orange-700'
  }
};

const GetStarted = () => {
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState(null);
  const [authMode, setAuthMode] = useState('signup'); // 'signup' or 'login'
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    companyName: ''
  });

  const handleTypeSelect = (typeId) => {
    setSelectedType(typeId);
  };

  const handleContinue = () => {
    if (selectedType === 'buyer') {
      // Redirect to property search for buying reports
      navigate('/search');
    } else {
      setStep(2);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error on input change
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // Determine redirect path based on user type
    const getRedirectPath = (userType) => {
      switch (userType) {
        case 'builder':
          return '/contractor';
        case 'professional':
          return '/professional';
        case 'agent':
          return '/agent';
        case 'buyer':
          return '/buyer';
        case 'homeowner':
        default:
          return '/my-properties';
      }
    };
    
    if (authMode === 'login') {
      const result = login(formData.email, formData.password, selectedType);
      if (result.success) {
        const redirectPath = getRedirectPath(result.user.userType);
        navigate(redirectPath);
      } else {
        setError(result.error);
      }
    } else {
      // Signup
      const result = signup({
        ...formData,
        userType: selectedType
      });
      if (result.success) {
        const redirectPath = getRedirectPath(selectedType);
        navigate(redirectPath);
      } else {
        setError(result.error || 'Signup failed');
      }
    }
  };

  // Get test credentials based on selected user type
  const getTestCredentials = () => {
    switch (selectedType) {
      case 'homeowner':
        return { email: 'homeowner@brickkey.com', password: 'test123' };
      case 'builder':
        return { email: 'builder@brickkey.com', password: 'test123' };
      case 'professional':
        return { email: 'professional@brickkey.com', password: 'test123' };
      case 'agent':
        return { email: 'agent@brickkey.com', password: 'test123' };
      case 'buyer':
        return { email: 'buyer@brickkey.com', password: 'test123' };
      default:
        return { email: 'test@brickkey.com', password: 'test123' };
    }
  };

  const fillTestCredentials = () => {
    const creds = getTestCredentials();
    setFormData({
      ...formData,
      email: creds.email,
      password: creds.password
    });
  };

  const selectedTypeData = userTypes.find(t => t.id === selectedType);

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
              <Link to="/search" className="text-gray-700 hover:text-gray-900">Search Properties</Link>
              <Link to="/" className="text-gray-700 hover:text-gray-900">Pricing</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              1
            </div>
            <div className={`w-24 h-1 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              2
            </div>
          </div>
        </div>

        {step === 1 && (
          <>
            {/* Step 1: Select User Type */}
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-blue-100 text-blue-700 border-0 px-4 py-2">
                Step 1 of 2
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                How will you use Brickkey?
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Select the option that best describes you to get a personalized experience
              </p>
            </div>

            {/* User Type Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {userTypes.map((type) => {
                const colors = colorClasses[type.color];
                const isSelected = selectedType === type.id;
                const IconComponent = type.icon;
                
                return (
                  <Card 
                    key={type.id}
                    onClick={() => handleTypeSelect(type.id)}
                    className={`cursor-pointer transition-all duration-300 border-2 ${
                      isSelected 
                        ? `${colors.selectedBorder} ${colors.selectedBg} shadow-lg scale-[1.02]` 
                        : `border-gray-200 ${colors.hoverBorder} hover:shadow-md`
                    }`}
                    data-testid={`user-type-${type.id}`}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className={`w-14 h-14 rounded-xl ${colors.iconBg} flex items-center justify-center`}>
                          <IconComponent className={`w-7 h-7 ${colors.icon}`} />
                        </div>
                        {isSelected && (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        )}
                      </div>
                      <CardTitle className="text-xl mt-4">{type.title}</CardTitle>
                      <CardDescription className="text-base">
                        {type.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {type.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-center text-sm text-gray-600">
                            <CheckCircle2 className={`w-4 h-4 mr-2 ${colors.icon}`} />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Continue Button */}
            <div className="flex justify-center">
              <Button 
                size="lg"
                onClick={handleContinue}
                disabled={!selectedType}
                className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white px-12 py-6 text-lg rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="continue-btn"
              >
                {selectedType === 'buyer' ? 'Search Properties' : 'Continue'}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </>
        )}

        {step === 2 && selectedTypeData && (
          <>
            {/* Step 2: Create Account / Login */}
            <div className="max-w-lg mx-auto">
              <Button 
                variant="ghost" 
                onClick={() => setStep(1)}
                className="mb-6"
                data-testid="back-btn"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to selection
              </Button>

              <div className="text-center mb-8">
                <div className={`w-16 h-16 rounded-xl ${colorClasses[selectedTypeData.color].iconBg} flex items-center justify-center mx-auto mb-4`}>
                  <selectedTypeData.icon className={`w-8 h-8 ${colorClasses[selectedTypeData.color].icon}`} />
                </div>
                <Badge className={`mb-4 ${colorClasses[selectedTypeData.color].badge} border-0`}>
                  {selectedTypeData.title}
                </Badge>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {authMode === 'signup' ? 'Create your account' : 'Welcome back'}
                </h1>
                <p className="text-gray-600">
                  {authMode === 'signup' 
                    ? 'Get started with Brickkey in just a few steps' 
                    : 'Sign in to access your property dashboard'}
                </p>
              </div>

              {/* Auth Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
                <button
                  onClick={() => setAuthMode('signup')}
                  className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-all ${
                    authMode === 'signup' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  data-testid="signup-tab"
                >
                  Create Account
                </button>
                <button
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-all ${
                    authMode === 'login' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  data-testid="login-tab"
                >
                  Sign In
                </button>
              </div>

              {/* Test Credentials Box */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-amber-800">Test Credentials</p>
                    <p className="text-sm text-amber-700 mt-1">
                      Email: <code className="bg-amber-100 px-1 rounded">{getTestCredentials().email}</code><br/>
                      Password: <code className="bg-amber-100 px-1 rounded">test123</code>
                    </p>
                    <Button 
                      type="button"
                      variant="outline" 
                      size="sm" 
                      onClick={fillTestCredentials}
                      className="mt-2 text-amber-700 border-amber-300 hover:bg-amber-100"
                    >
                      Fill Test Credentials
                    </Button>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              )}

              {/* Auth Form */}
              <Card className="border-2 border-gray-200">
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {authMode === 'signup' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                              type="text"
                              name="fullName"
                              placeholder="John Smith"
                              value={formData.fullName}
                              onChange={handleInputChange}
                              className="pl-10 h-12"
                              required
                              data-testid="fullname-input"
                            />
                          </div>
                        </div>

                        {(selectedType === 'builder' || selectedType === 'professional' || selectedType === 'agent') && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Company Name
                            </label>
                            <div className="relative">
                              <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                              <Input
                                type="text"
                                name="companyName"
                                placeholder="Your Company Ltd"
                                value={formData.companyName}
                                onChange={handleInputChange}
                                className="pl-10 h-12"
                                data-testid="company-input"
                              />
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="pl-10 h-12"
                          required
                          data-testid="email-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12"
                          required
                          data-testid="password-input"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {authMode === 'login' && (
                      <div className="flex justify-end">
                        <button type="button" className="text-sm text-blue-600 hover:text-blue-700">
                          Forgot password?
                        </button>
                      </div>
                    )}

                    <Button 
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white h-12 text-lg"
                      data-testid="submit-btn"
                    >
                      {authMode === 'signup' ? 'Create Account' : 'Sign In'}
                    </Button>

                    {authMode === 'signup' && (
                      <p className="text-xs text-gray-500 text-center">
                        By creating an account, you agree to our{' '}
                        <a href="#" className="text-blue-600 hover:underline">Terms of Service</a>
                        {' '}and{' '}
                        <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
                      </p>
                    )}
                  </form>

                  {/* Social Login Divider */}
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-gray-500">Or continue with</span>
                    </div>
                  </div>

                  {/* Social Login Buttons */}
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="h-12" data-testid="google-btn">
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Google
                    </Button>
                    <Button variant="outline" className="h-12" data-testid="apple-btn">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                      Apple
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img 
                src="https://customer-assets.emergentagent.com/job_3d4a1e1b-9065-4daa-8435-ea7c470b2878/artifacts/a21qal8t_Brickkey%20Logo.webp" 
                alt="Brickkey Logo" 
                className="h-8 w-auto"
              />
            </div>
            <p className="text-gray-500 text-sm">
              © 2025 Brickkey. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GetStarted;
