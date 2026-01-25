import React from 'react';
import { Plus, Home, TrendingUp, MapPin, Upload, FileCheck, Camera, LogOut, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import { featuredProperties } from '../mock';
import { useAuth } from '../context/AuthContext';

const MyProperties = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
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
              <Link to="/search" className="text-gray-700 hover:text-gray-900">Search</Link>
              <Link to="/my-properties" className="text-blue-600 font-semibold">My Properties</Link>
              <Link to="/" className="text-gray-700 hover:text-gray-900">Pricing</Link>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-gray-700">{user?.fullName || user?.email}</span>
                </div>
                <Button size="sm" variant="outline" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* User Info Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-red-500 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold">{user?.fullName || 'Welcome'}</p>
                <p className="text-sm text-white/80">{userTypeLabels[user?.userType] || user?.userType} {user?.companyName && `• ${user.companyName}`}</p>
              </div>
            </div>
            <Badge className="bg-white/20 text-white border-0">
              {user?.email}
            </Badge>
          </div>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">My Properties</h1>
              <p className="text-xl text-gray-600">Manage and track your property portfolio</p>
            </div>
            <div className="flex space-x-3">
              <Link to="/verify-ownership">
                <Button size="lg" variant="outline" className="border-blue-300 text-blue-600 hover:bg-blue-50">
                  <FileCheck className="w-5 h-5 mr-2" />
                  Verify Ownership
                </Button>
              </Link>
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                <Plus className="w-5 h-5 mr-2" />
                Add Property
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="border-2 border-gray-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Total Properties</div>
                  <div className="text-3xl font-bold text-gray-900">3</div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Home className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-2 border-gray-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Total Value</div>
                  <div className="text-3xl font-bold text-gray-900">£4.2M</div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-2 border-gray-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Renovations</div>
                  <div className="text-3xl font-bold text-gray-900">8</div>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <Upload className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-2 border-gray-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Verified Docs</div>
                  <div className="text-3xl font-bold text-gray-900">24</div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <FileCheck className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Properties List */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Properties</h2>
          
          {featuredProperties.map((property) => (
            <Link to={`/property/${property.id}`} key={property.id}>
              <Card className="border-2 border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-6">
                    <img 
                      src={property.image} 
                      alt={property.address}
                      className="w-48 h-32 object-cover rounded-xl"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded inline-block mb-2">
                            ID: {property.passportId}
                          </div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{property.address}</h3>
                          <div className="flex items-center text-gray-600 mb-2">
                            <MapPin className="w-4 h-4 mr-1" />
                            <span>{property.propertyType}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600 mb-1">Current Value</div>
                          <div className="text-3xl font-bold text-gray-900">£{property.estimatedValue.toLocaleString()}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="flex items-center space-x-6">
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Camera className="w-5 h-5" />
                            <span>12 photos</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-600">
                            <FileCheck className="w-5 h-5" />
                            <span>5 documents</span>
                          </div>
                          <Badge className="bg-green-100 text-green-700 border-0">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            +16% value
                          </Badge>
                        </div>
                        <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyProperties;