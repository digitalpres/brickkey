import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Home, Check, ArrowRight, Upload, ShieldCheck, AlertCircle, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { featuredProperties } from '../mock';

const ClaimProperty = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [verificationMethod, setVerificationMethod] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // Mock search - in real app would query database
    setSelectedProperty(featuredProperties[0]);
    setStep(2);
  };

  const handleClaim = () => {
    if (verificationMethod) {
      setStep(3);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_3d4a1e1b-9065-4daa-8435-ea7c470b2878/artifacts/a21qal8t_Brickkey%20Logo.webp" 
                alt="Brickkey Logo" 
                className="h-12 w-auto"
              />
            </Link>
            <Link to="/my-properties">
              <Button variant="outline">My Properties</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((i) => (
              <React.Fragment key={i}>
                <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                  step >= i ? 'bg-gradient-to-r from-blue-600 to-red-500 text-white' : 'bg-gray-200 text-gray-600'
                } font-bold text-lg`}>
                  {step > i ? <Check className="w-6 h-6" /> : i}
                </div>
                {i < 3 && (
                  <div className={`w-24 h-1 ${
                    step > i ? 'bg-gradient-to-r from-blue-600 to-red-500' : 'bg-gray-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-sm">
            <span className={step >= 1 ? 'text-gray-900 font-semibold' : 'text-gray-500'}>Find Property</span>
            <span className={step >= 2 ? 'text-gray-900 font-semibold' : 'text-gray-500'}>Verify Ownership</span>
            <span className={step >= 3 ? 'text-gray-900 font-semibold' : 'text-gray-500'}>Complete</span>
          </div>
        </div>

        {/* Step 1: Search Property */}
        {step === 1 && (
          <Card className="border-2 border-gray-200">
            <CardHeader>
              <CardTitle className="text-2xl">Find Your Property</CardTitle>
              <CardDescription>Enter your property address or Passport ID to claim ownership</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Property Address or Passport ID
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="e.g. 42 Primrose Hill, London or BK-UK-NW3-3AB-4271"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-14 text-lg border-2"
                      required
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white"
                >
                  Search Property
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>

              <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Don't see your property listed?</h4>
                <p className="text-sm text-gray-600 mb-3">
                  If your property isn't in our system yet, we'll create a new Digital Property Passport for you during the claiming process.
                </p>
                <Link to="/search">
                  <Button variant="outline" className="border-2">
                    Browse All Properties
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Verify Ownership */}
        {step === 2 && selectedProperty && (
          <Card className="border-2 border-gray-200">
            <CardHeader>
              <CardTitle className="text-2xl">Verify Your Ownership</CardTitle>
              <CardDescription>Confirm this is your property and choose how to verify</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Property Preview */}
              <div className="border-2 border-gray-200 rounded-lg p-4 flex items-center space-x-4">
                <img 
                  src={selectedProperty.image} 
                  alt={selectedProperty.address}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded inline-block mb-1">
                    {selectedProperty.passportId}
                  </div>
                  <h3 className="font-bold text-gray-900">{selectedProperty.address}</h3>
                  <p className="text-gray-600">{selectedProperty.propertyType} • {selectedProperty.bedrooms} bed • {selectedProperty.bathrooms} bath</p>
                </div>
              </div>

              {/* Verification Methods */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Choose Verification Method</h4>
                <div className="space-y-3">
                  <label className="flex items-start p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 transition-all">
                    <input 
                      type="radio" 
                      name="verification" 
                      value="council_tax"
                      checked={verificationMethod === 'council_tax'}
                      onChange={(e) => setVerificationMethod(e.target.value)}
                      className="mt-1 mr-3"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">Council Tax Bill</div>
                      <div className="text-sm text-gray-600 mt-1">Upload a recent council tax bill in your name</div>
                      <Badge className="bg-green-100 text-green-700 border-0 mt-2">Fastest</Badge>
                    </div>
                  </label>

                  <label className="flex items-start p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 transition-all">
                    <input 
                      type="radio" 
                      name="verification" 
                      value="utility_bill"
                      checked={verificationMethod === 'utility_bill'}
                      onChange={(e) => setVerificationMethod(e.target.value)}
                      className="mt-1 mr-3"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">Utility Bill</div>
                      <div className="text-sm text-gray-600 mt-1">Upload a gas, electric, or water bill</div>
                    </div>
                  </label>

                  <label className="flex items-start p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 transition-all">
                    <input 
                      type="radio" 
                      name="verification" 
                      value="title_deed"
                      checked={verificationMethod === 'title_deed'}
                      onChange={(e) => setVerificationMethod(e.target.value)}
                      className="mt-1 mr-3"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">Title Deed / Land Registry</div>
                      <div className="text-sm text-gray-600 mt-1">Upload official ownership documents</div>
                      <Badge className="bg-blue-100 text-blue-700 border-0 mt-2">Most Secure</Badge>
                    </div>
                  </label>

                  <label className="flex items-start p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 transition-all">
                    <input 
                      type="radio" 
                      name="verification" 
                      value="agent"
                      checked={verificationMethod === 'agent'}
                      onChange={(e) => setVerificationMethod(e.target.value)}
                      className="mt-1 mr-3"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">Estate Agent Confirmation</div>
                      <div className="text-sm text-gray-600 mt-1">We'll contact your estate agent to verify</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button 
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="flex-1 h-12 border-2"
                >
                  Back
                </Button>
                <Button 
                  onClick={handleClaim}
                  disabled={!verificationMethod}
                  className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white"
                >
                  Continue
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <Card className="border-2 border-green-200 bg-green-50">
            <CardContent className="pt-12 pb-12 text-center">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Property Claim Submitted!</h2>
              <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
                We're verifying your documents. This typically takes 24-48 hours. You'll receive an email once your claim is approved.
              </p>
              <div className="flex justify-center space-x-4">
                <Link to="/my-properties">
                  <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                    Go to My Properties
                  </Button>
                </Link>
                <Link to="/search">
                  <Button variant="outline" className="border-2">
                    Browse Properties
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ClaimProperty;