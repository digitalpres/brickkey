import React, { useState } from 'react';
import { MapPin, TrendingUp, Bed, Bath, Home, Calendar, FileText, Upload, Camera, FileSignature, ShieldCheck, ArrowLeft, Download, Share2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Link, useParams } from 'react-router-dom';
import { featuredProperties } from '../mock';

const PropertyDetails = () => {
  const { id } = useParams();
  const property = featuredProperties.find(p => p.id === parseInt(id)) || featuredProperties[0];
  const [activeTab, setActiveTab] = useState('overview');

  const priceHistory = [
    { year: 2020, price: 1250000 },
    { year: 2021, price: 1300000 },
    { year: 2022, price: 1350000 },
    { year: 2023, price: 1400000 },
    { year: 2024, price: 1450000 }
  ];

  const renovations = [
    {
      id: 1,
      title: 'Kitchen Renovation',
      date: '2023-06-15',
      cost: 35000,
      status: 'Verified',
      builder: 'Premium Kitchen Co.',
      images: 2,
      documents: 3
    },
    {
      id: 2,
      title: 'Bathroom Extension',
      date: '2023-09-20',
      cost: 28000,
      status: 'Verified',
      builder: 'Elite Builders Ltd',
      images: 4,
      documents: 2
    }
  ];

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
              <Link to="/my-properties" className="text-gray-700 hover:text-gray-900">My Properties</Link>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">Sign In</Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Back Button */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/search" className="inline-flex items-center text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to search results
          </Link>
        </div>
      </div>

      {/* Property Hero */}
      <div className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Property Image */}
            <div className="relative">
              <img 
                src={property.image} 
                alt={property.address}
                className="w-full h-96 object-cover rounded-2xl"
              />
              <div className="absolute top-4 right-4 flex space-x-2">
                <Button size="sm" variant="outline" className="bg-white/90 backdrop-blur-sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button size="sm" variant="outline" className="bg-white/90 backdrop-blur-sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* Property Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Badge className="bg-blue-100 text-blue-700 border-0">{property.propertyType}</Badge>
                  <Badge className="bg-green-100 text-green-700 border-0">
                    <ShieldCheck className="w-4 h-4 mr-1" />
                    Verified
                  </Badge>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-3">{property.address}</h1>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-2" />
                  London, United Kingdom
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-red-50 rounded-2xl p-6">
                <div className="text-sm text-gray-600 mb-2">AI Estimated Value</div>
                <div className="text-5xl font-bold text-gray-900 mb-3">£{property.estimatedValue.toLocaleString()}</div>
                <div className="flex items-center space-x-2 text-green-600">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-semibold text-lg">+£200,000 (16%) since 2020</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Card className="border-2 border-gray-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-3">
                      <Bed className="w-6 h-6 text-blue-600" />
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{property.bedrooms}</div>
                        <div className="text-sm text-gray-600">Bedrooms</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-2 border-gray-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-3">
                      <Bath className="w-6 h-6 text-blue-600" />
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{property.bathrooms}</div>
                        <div className="text-sm text-gray-600">Bathrooms</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-2 border-gray-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-3">
                      <Home className="w-6 h-6 text-blue-600" />
                      <div>
                        <div className="text-2xl font-bold text-gray-900">96.8%</div>
                        <div className="text-sm text-gray-600">Confidence</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Button size="lg" className="w-full bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                <Upload className="w-5 h-5 mr-2" />
                Upload Renovation Documents
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 h-14 bg-white border-2 border-gray-200 rounded-xl">
            <TabsTrigger value="overview" className="text-base">Overview</TabsTrigger>
            <TabsTrigger value="history" className="text-base">Price History</TabsTrigger>
            <TabsTrigger value="renovations" className="text-base">Renovations</TabsTrigger>
            <TabsTrigger value="documents" className="text-base">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-8">
            <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle>Property Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-600">Beautiful {property.propertyType.toLowerCase()} in prime location. Recently renovated with modern amenities and excellent transport links.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Modern fitted kitchen</li>
                      <li>• Off-street parking</li>
                      <li>• Private garden</li>
                      <li>• Recently renovated</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Transaction History</h3>
                    <div className="space-y-2 text-gray-600">
                      <div>Last Sold: {new Date(property.lastSoldDate).toLocaleDateString()}</div>
                      <div>Last Price: £{property.lastSoldPrice.toLocaleString()}</div>
                      <div>Tenure: Freehold</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="mt-8">
            <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle>Price History</CardTitle>
                <CardDescription>Historical transaction data and valuation trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-end space-x-3 h-64">
                    {priceHistory.map((item, index) => {
                      const maxPrice = Math.max(...priceHistory.map(p => p.price));
                      const height = (item.price / maxPrice) * 100;
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <div className="w-full bg-blue-600 rounded-t-lg hover:bg-blue-700 transition-colors cursor-pointer" style={{ height: `${height}%` }} />
                          <div className="text-sm font-semibold text-gray-900 mt-3">{item.year}</div>
                          <div className="text-sm text-gray-600">£{(item.price / 1000).toFixed(0)}k</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="renovations" className="mt-8">
            <div className="space-y-6">
              {renovations.map((renovation) => (
                <Card key={renovation.id} className="border-2 border-gray-200">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="mb-2">{renovation.title}</CardTitle>
                        <CardDescription className="flex items-center space-x-4">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(renovation.date).toLocaleDateString()}
                          </span>
                          <span>Builder: {renovation.builder}</span>
                        </CardDescription>
                      </div>
                      <Badge className="bg-green-100 text-green-700 border-0">
                        <ShieldCheck className="w-4 h-4 mr-1" />
                        {renovation.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-4 gap-6">
                      <div className="bg-blue-50 rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Total Cost</div>
                        <div className="text-2xl font-bold text-gray-900">£{renovation.cost.toLocaleString()}</div>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Photos</div>
                        <div className="text-2xl font-bold text-gray-900 flex items-center">
                          <Camera className="w-6 h-6 mr-2 text-blue-600" />
                          {renovation.images}
                        </div>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Documents</div>
                        <div className="text-2xl font-bold text-gray-900 flex items-center">
                          <FileText className="w-6 h-6 mr-2 text-blue-600" />
                          {renovation.documents}
                        </div>
                      </div>
                      <div className="bg-green-50 rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Value Added</div>
                        <div className="text-2xl font-bold text-green-600">+£{(renovation.cost * 1.2).toLocaleString()}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="documents" className="mt-8">
            <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle>Upload Property Documents</CardTitle>
                <CardDescription>Add renovation photos, invoices, and contracts to increase your property value</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 bg-blue-50/50 hover:bg-blue-50 transition-colors cursor-pointer group text-center">
                  <Camera className="w-12 h-12 text-blue-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-gray-900 mb-2">Upload Photos</h3>
                  <p className="text-gray-600">Before & after renovation images</p>
                </div>
                <div className="border-2 border-dashed border-red-300 rounded-xl p-8 bg-red-50/50 hover:bg-red-50 transition-colors cursor-pointer group text-center">
                  <FileSignature className="w-12 h-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-gray-900 mb-2">Upload Invoices</h3>
                  <p className="text-gray-600">Builder invoices & receipts</p>
                </div>
                <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 bg-blue-50/50 hover:bg-blue-50 transition-colors cursor-pointer group text-center">
                  <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-gray-900 mb-2">Upload Contracts</h3>
                  <p className="text-gray-600">Building contracts & agreements</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PropertyDetails;