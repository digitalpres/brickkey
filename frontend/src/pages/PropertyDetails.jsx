import React, { useState } from 'react';
import { MapPin, TrendingUp, Bed, Bath, Home, Calendar, FileText, Upload, Camera, FileSignature, ShieldCheck, ArrowLeft, Download, Share2, Ruler, Building, Building2, CheckCircle2, XCircle, AlertCircle, Map, Image as ImageIcon, User, GraduationCap, Shield, ShoppingBag, Car, Train, Bus, Ambulance, Phone, ParkingCircle, Coins } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Link, useParams } from 'react-router-dom';
import { featuredProperties, areaComparables } from '../mock';

const PropertyDetails = () => {
  const { id } = useParams();
  const property = featuredProperties.find(p => p.id === parseInt(id)) || featuredProperties[0];

  const officialDocuments = [
    {
      id: 1,
      name: 'Energy Performance Certificate (EPC)',
      date: '12 Oct 2023',
      size: '1.2 MB',
      type: 'PDF'
    },
    {
      id: 2,
      name: 'Land Registry Title Plan',
      date: '05 Jan 2019',
      size: '0.8 MB',
      type: 'PDF'
    },
    {
      id: 3,
      name: 'Planning Permission Grant - Extension',
      date: '15 Mar 2022',
      size: '2.4 MB',
      type: 'PDF'
    },
    {
      id: 4,
      name: 'Building Regulations Completion',
      date: '20 Sep 2020',
      size: '1.5 MB',
      type: 'PDF'
    }
  ];

  const planningHistory = [
    {
      id: 1,
      description: 'Erection of single storey rear extension',
      reference: '20/0234/FULL',
      decided: '2020',
      status: 'Approved'
    },
    {
      id: 2,
      description: 'Loft conversion with rear dormer',
      reference: '15/06678/FULL',
      decided: '2015',
      status: 'Refused'
    }
  ];

  const localMarket = {
    avgSoldPrice: 2100000,
    pricePerSqFt: 1140,
    propertiesSold: 12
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
      <div className="bg-white py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Property Passport ID Banner */}
          <div className="mb-6 bg-gradient-to-r from-blue-600 to-red-500 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 rounded-lg backdrop-blur-sm flex items-center justify-center">
                  <ShieldCheck className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="text-sm text-white/80 mb-1">Property Passport ID</div>
                  <div className="text-3xl font-bold tracking-wider">{property.passportId}</div>
                  <div className="text-sm text-white/90 mt-1">Permanent • Transferable • Verified</div>
                </div>
              </div>
              <div className="text-right">
                <Button size="sm" className="bg-white text-blue-600 hover:bg-gray-100">
                  <Download className="w-4 h-4 mr-2" />
                  Download Passport
                </Button>
                <p className="text-xs text-white/80 mt-2">This ID remains with the property forever</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Property Image */}
            <div className="relative">
              <img 
                src={property.image} 
                alt={property.address}
                className="w-full h-96 object-cover rounded-2xl"
              />
            </div>

            {/* Property Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Badge className="bg-red-100 text-red-700 border-0 px-3 py-1">FOR SALE</Badge>
                  <span className="text-gray-600 text-sm flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Last sold: 2018
                  </span>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-3">{property.address}</h1>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-2" />
                  Notting Hill, London, W11 2QS
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Estimated Value</div>
                  <div className="text-5xl font-bold text-red-600">£{property.estimatedValue.toLocaleString()}</div>
                  <div className="flex items-center space-x-2 text-green-600 mt-2">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-semibold">+£2.2k last 12m</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="border-2">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button size="sm" variant="outline" className="border-2">
                    Save
                  </Button>
                  <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                    Contact Agent
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Property Stats */}
          <div className="grid grid-cols-4 gap-6 mt-8 pt-8 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                <Bed className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Bedrooms</div>
                <div className="text-2xl font-bold text-gray-900">{property.bedrooms}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                <Bath className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Bathrooms</div>
                <div className="text-2xl font-bold text-gray-900">{property.bathrooms}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                <Ruler className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Area</div>
                <div className="text-2xl font-bold text-gray-900">2,150 sq ft</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                <Building className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Built</div>
                <div className="text-2xl font-bold text-gray-900">1890</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content with Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Tabs */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="images" className="w-full">
              <TabsList className="grid w-full grid-cols-6 h-12 bg-white border-2 border-gray-200 rounded-lg">
                <TabsTrigger value="images">Images</TabsTrigger>
                <TabsTrigger value="area">Area Info</TabsTrigger>
                <TabsTrigger value="renovations">Renovations</TabsTrigger>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="history">Price History</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="images" className="mt-6 space-y-6">
                {/* Internal Property Images */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <ImageIcon className="w-5 h-5 mr-2" />
                      Property Images
                    </CardTitle>
                    <CardDescription>Interior and exterior views</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {property.internalImages && property.internalImages.map((img, index) => (
                        <div key={index} className="relative group cursor-pointer overflow-hidden rounded-lg">
                          <img 
                            src={img} 
                            alt={`Property view ${index + 1}`}
                            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Homeowner Renovation Images */}
                {property.renovationImages && property.renovationImages.length > 0 && (
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center">
                            <Camera className="w-5 h-5 mr-2" />
                            Homeowner Renovation Gallery
                          </CardTitle>
                          <CardDescription>Before & after images uploaded by property owner</CardDescription>
                        </div>
                        <Badge className="bg-green-100 text-green-700 border-0">
                          <ShieldCheck className="w-4 h-4 mr-1" />
                          Verified
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        {property.renovationImages.map((img) => (
                          <div key={img.id} className="space-y-3">
                            <div className="relative group cursor-pointer overflow-hidden rounded-lg border-2 border-gray-200">
                              <img 
                                src={img.image} 
                                alt={img.title}
                                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute top-3 right-3">
                                <Badge className={`${img.type === 'before' ? 'bg-blue-600' : 'bg-green-600'} text-white border-0`}>
                                  {img.type === 'before' ? 'Before' : 'After'}
                                </Badge>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <div className="font-semibold text-gray-900">{img.title}</div>
                              <div className="flex items-center text-sm text-gray-600">
                                <User className="w-4 h-4 mr-1" />
                                {img.uploadedBy}
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <Calendar className="w-4 h-4 mr-1" />
                                {new Date(img.date).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="area" className="mt-6 space-y-6">
                {/* Area Overview */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MapPin className="w-5 h-5 mr-2" />
                      About Notting Hill
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Notting Hill is one of London's most prestigious and vibrant neighborhoods, known for its beautiful Victorian townhouses, 
                      trendy boutiques, and the famous Portobello Road Market. The area offers excellent transport links, top-rated schools, 
                      and a perfect blend of urban convenience and residential charm.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Area Highlights</h4>
                        <ul className="space-y-1 text-gray-600 text-sm">
                          <li>• Prime West London location</li>
                          <li>• Excellent schools and amenities</li>
                          <li>• Strong property value growth</li>
                          <li>• Low crime rate for central London</li>
                          <li>• Outstanding transport connections</li>
                        </ul>
                      </div>
                      <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-3">Distance to City Centre</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600 text-sm">West End</span>
                            <span className="font-bold text-purple-600">2.1 mi</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600 text-sm">Oxford Circus</span>
                            <span className="font-bold text-purple-600">2.3 mi</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600 text-sm">Piccadilly Circus</span>
                            <span className="font-bold text-purple-600">2.8 mi</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-2">10-15 mins by tube</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Neighbors */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <User className="w-5 h-5 mr-2" />
                        Neighborhood Community
                      </span>
                      <Badge className="bg-green-100 text-green-700 border-0 text-base px-3 py-1">
                        8.5/10 Rating
                      </Badge>
                    </CardTitle>
                    <CardDescription>Based on 450+ resident reviews</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                      <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                        <div className="text-sm text-gray-600 mb-1">Friendliness</div>
                        <div className="text-2xl font-bold text-green-600">9.1/10</div>
                        <div className="text-xs text-gray-600 mt-1">Very Friendly</div>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                        <div className="text-sm text-gray-600 mb-1">Community Spirit</div>
                        <div className="text-2xl font-bold text-blue-600">8.7/10</div>
                        <div className="text-xs text-gray-600 mt-1">Strong Community</div>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                        <div className="text-sm text-gray-600 mb-1">Noise Level</div>
                        <div className="text-2xl font-bold text-purple-600">7.2/10</div>
                        <div className="text-xs text-gray-600 mt-1">Moderate</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Neighbor Profile</h4>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="bg-white border-2 border-gray-200 rounded-lg p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="w-5 h-5 text-blue-600" />
                              </div>
                              <h5 className="font-semibold text-gray-900">Demographics</h5>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Young Professionals</span>
                                <span className="font-semibold">45%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Families</span>
                                <span className="font-semibold">35%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Retirees</span>
                                <span className="font-semibold">12%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Students</span>
                                <span className="font-semibold">8%</span>
                              </div>
                            </div>
                          </div>

                          <div className="bg-white border-2 border-gray-200 rounded-lg p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <Home className="w-5 h-5 text-green-600" />
                              </div>
                              <h5 className="font-semibold text-gray-900">Lifestyle</h5>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center space-x-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <span className="text-gray-600">Pet-friendly area</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <span className="text-gray-600">Active social scene</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <span className="text-gray-600">Cultural diversity</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <span className="text-gray-600">Regular events</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                        <h5 className="font-semibold text-gray-900 mb-2">What Residents Say</h5>
                        <p className="text-sm text-gray-600 italic">
                          "Wonderful community with friendly neighbors. Great mix of families and professionals. 
                          Everyone looks out for each other, and there are regular street events. Perfect balance 
                          of urban living with a village feel."
                        </p>
                        <div className="text-xs text-gray-500 mt-2">- Resident review, March 2024</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Play Areas & Recreation */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Building2 className="w-5 h-5 mr-2" />
                      Play Areas & Recreation for Families
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { 
                          name: 'Kensington Memorial Park', 
                          distance: '0.4 mi', 
                          features: ['Playground', 'Sports Facilities', 'Picnic Areas'],
                          rating: '4.6/5'
                        },
                        { 
                          name: 'St Lukes Gardens', 
                          distance: '0.3 mi', 
                          features: ['Toddler Play Area', 'Tennis Courts', 'Green Space'],
                          rating: '4.4/5'
                        },
                        { 
                          name: 'Hyde Park', 
                          distance: '0.7 mi', 
                          features: ['Large Playground', 'Boating Lake', 'Cycling Paths'],
                          rating: '4.8/5'
                        },
                        { 
                          name: 'Holland Park Adventure Playground', 
                          distance: '0.6 mi', 
                          features: ['Adventure Play', 'Nature Areas', 'Zip Line'],
                          rating: '4.7/5'
                        }
                      ].map((park, index) => (
                        <div key={index} className="flex items-start justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50/30 transition-all">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h4 className="font-semibold text-gray-900">{park.name}</h4>
                              <Badge className="bg-yellow-100 text-yellow-700 border-0">
                                ★ {park.rating}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap gap-2 mb-2">
                              {park.features.map((feature, idx) => (
                                <span key={idx} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded border border-green-200">
                                  {feature}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="w-3 h-3 mr-1" />
                              {park.distance} away
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 bg-green-50 border-2 border-green-200 rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 mb-2">Family Facilities</h5>
                      <div className="grid md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600">Indoor Play Centres: 3 within 1 mi</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600">Swimming Pools: 2 within 0.8 mi</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600">Sports Clubs: Multiple options</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600">Kids Activities: Regular programs</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Crime & Safety */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Shield className="w-5 h-5 mr-2" />
                        Crime & Safety
                      </span>
                      <Badge className="bg-green-100 text-green-700 border-0">
                        Below Average Crime
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                        <div className="text-sm text-gray-600 mb-1">Overall Crime</div>
                        <div className="text-2xl font-bold text-green-600">Low</div>
                        <div className="text-xs text-gray-600 mt-1">15% below London avg</div>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                        <div className="text-sm text-gray-600 mb-1">Burglary Rate</div>
                        <div className="text-2xl font-bold text-blue-600">Very Low</div>
                        <div className="text-xs text-gray-600 mt-1">22% below London avg</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                        <div className="text-sm text-gray-600 mb-1">Safety Rating</div>
                        <div className="text-2xl font-bold text-green-600">8.2/10</div>
                        <div className="text-xs text-gray-600 mt-1">Based on 1,240 reviews</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Schools */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <GraduationCap className="w-5 h-5 mr-2" />
                      Nearby Schools
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { name: 'Fox Primary School', type: 'Primary', rating: 'Outstanding', distance: '0.3 miles', ofsted: 'Outstanding' },
                      { name: 'Kensington Aldridge Academy', type: 'Secondary', rating: 'Good', distance: '0.8 miles', ofsted: 'Good' },
                      { name: 'The Portobello School', type: 'Secondary', rating: 'Outstanding', distance: '0.5 miles', ofsted: 'Outstanding' }
                    ].map((school, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 transition-all">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{school.name}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <span>{school.type}</span>
                            <span>•</span>
                            <span className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {school.distance}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={`${school.ofsted === 'Outstanding' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'} border-0`}>
                            {school.ofsted}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Transport */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Train className="w-5 h-5 mr-2" />
                      Transport & Connectivity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                              <Train className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">Notting Hill Gate</div>
                              <div className="text-sm text-gray-600">Underground</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-gray-900">0.4 mi</div>
                            <div className="text-xs text-gray-600">5 min walk</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                              <Bus className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">Pembridge Road</div>
                              <div className="text-sm text-gray-600">Bus Stop (7 routes)</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-gray-900">0.1 mi</div>
                            <div className="text-xs text-gray-600">2 min walk</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-200">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                              <Train className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">Paddington Station</div>
                              <div className="text-sm text-gray-600">National Rail</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-gray-900">1.2 mi</div>
                            <div className="text-xs text-gray-600">15 min bus</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200">
                          <h4 className="font-semibold text-gray-900 mb-3">Journey Times</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Central London</span>
                              <span className="font-semibold">10 mins</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Heathrow Airport</span>
                              <span className="font-semibold">35 mins</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">City of London</span>
                              <span className="font-semibold">25 mins</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Canary Wharf</span>
                              <span className="font-semibold">35 mins</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Local Amenities */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <ShoppingBag className="w-5 h-5 mr-2" />
                      Local Amenities & Services
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Shopping & Dining</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Portobello Market</span>
                            <span className="font-semibold">0.3 mi</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Waitrose Supermarket</span>
                            <span className="font-semibold">0.2 mi</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Restaurants & Cafes</span>
                            <span className="font-semibold">50+ nearby</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Healthcare</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                            <div className="flex items-center space-x-2">
                              <Ambulance className="w-5 h-5 text-red-600" />
                              <span className="text-sm font-semibold text-gray-900">St Mary's Hospital</span>
                            </div>
                            <span className="text-sm font-bold">1.5 mi</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">NHS GP Surgery</span>
                            <span className="font-semibold">0.4 mi</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Pharmacies</span>
                            <span className="font-semibold">3 within 0.5 mi</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Local Services</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                            <div className="flex items-center space-x-2">
                              <Phone className="w-5 h-5 text-yellow-600" />
                              <span className="text-sm font-semibold text-gray-900">Taxi Services</span>
                            </div>
                            <span className="text-sm font-bold">24/7 Available</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Post Office</span>
                            <span className="font-semibold">0.3 mi</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Libraries</span>
                            <span className="font-semibold">0.6 mi</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Recreation</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Hyde Park</span>
                            <span className="font-semibold">0.7 mi</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Gyms & Fitness</span>
                            <span className="font-semibold">5 within 1 mi</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Cinemas</span>
                            <span className="font-semibold">0.9 mi</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Parking & Management */}
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Car className="w-5 h-5 mr-2" />
                        Parking
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                          <div className="flex items-center space-x-3 mb-3">
                            <ParkingCircle className="w-6 h-6 text-blue-600" />
                            <h4 className="font-semibold text-gray-900">On-Street Parking</h4>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Type</span>
                              <span className="font-semibold">Resident Permit Required</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Annual Permit</span>
                              <span className="font-semibold">£180/year</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Visitor Parking</span>
                              <span className="font-semibold">Available</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600">
                          Property includes off-street parking space at the rear
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Coins className="w-5 h-5 mr-2" />
                        Service Charges
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4">
                          <div className="space-y-3">
                            <div>
                              <div className="text-sm text-gray-600 mb-1">Management Fees</div>
                              <div className="text-2xl font-bold text-gray-900">N/A</div>
                              <div className="text-xs text-gray-600 mt-1">Freehold - No service charge</div>
                            </div>
                            <div className="pt-3 border-t border-gray-300">
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Council Tax Band</span>
                                  <span className="font-semibold">F</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Annual Council Tax</span>
                                  <span className="font-semibold">£2,898</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="renovations" className="mt-6">
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle>Renovation History</CardTitle>
                    <CardDescription>Verified property improvements with supporting documentation</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border-2 border-gray-200 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">Kitchen Renovation</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              June 2023
                            </span>
                            <span>Builder: Premium Kitchen Co.</span>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-700 border-0">
                          <ShieldCheck className="w-4 h-4 mr-1" />
                          Verified
                        </Badge>
                      </div>
                      <div className="grid grid-cols-4 gap-4">
                        <div className="bg-red-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Cost</div>
                          <div className="text-2xl font-bold text-gray-900">£35,000</div>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Photos</div>
                          <div className="text-2xl font-bold text-gray-900">4</div>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Documents</div>
                          <div className="text-2xl font-bold text-gray-900">3</div>
                        </div>
                        <div className="bg-green-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Value Added</div>
                          <div className="text-2xl font-bold text-green-600">+£42k</div>
                        </div>
                      </div>
                    </div>

                    <div className="border-2 border-gray-200 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">Bathroom Extension</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              September 2023
                            </span>
                            <span>Builder: Elite Builders Ltd</span>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-700 border-0">
                          <ShieldCheck className="w-4 h-4 mr-1" />
                          Verified
                        </Badge>
                      </div>
                      <div className="grid grid-cols-4 gap-4">
                        <div className="bg-red-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Cost</div>
                          <div className="text-2xl font-bold text-gray-900">£28,000</div>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Photos</div>
                          <div className="text-2xl font-bold text-gray-900">2</div>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Documents</div>
                          <div className="text-2xl font-bold text-gray-900">2</div>
                        </div>
                        <div className="bg-green-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Value Added</div>
                          <div className="text-2xl font-bold text-green-600">+£34k</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="overview" className="mt-6">
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle>Property Overview</CardTitle>
                    <CardDescription>Comprehensive property details and specifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {/* Full Description */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <FileText className="w-5 h-5 mr-2 text-blue-600" />
                        Full Description
                      </h3>
                      <div className="space-y-3 text-gray-600 leading-relaxed">
                        <p>
                          This stunning {property.propertyType.toLowerCase()} offers exceptional living space across multiple levels, 
                          combining period charm with contemporary updates. The property has been thoughtfully renovated to maintain 
                          its character while incorporating modern amenities throughout.
                        </p>
                        <p>
                          The accommodation comprises a spacious entrance hallway, elegant reception room with original features, 
                          modern fitted kitchen/dining room with integrated appliances, {property.bedrooms} well-proportioned bedrooms, 
                          and {property.bathrooms} luxury bathrooms. The property benefits from abundant natural light, high ceilings, 
                          and beautiful decorative cornicing.
                        </p>
                        <p>
                          Additional features include a private rear garden, off-street parking, gas central heating, double glazing 
                          throughout, and excellent storage solutions. The property is offered in excellent condition and is ready 
                          for immediate occupation.
                        </p>
                      </div>
                    </div>

                    {/* Key Features Grid */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <CheckCircle2 className="w-5 h-5 mr-2 text-green-600" />
                        Key Features & Highlights
                      </h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                          <h4 className="font-semibold text-gray-900 mb-3">Interior Features</h4>
                          <ul className="space-y-2 text-gray-600">
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-blue-600 flex-shrink-0" />
                              <span>Modern fitted kitchen with integrated appliances</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-blue-600 flex-shrink-0" />
                              <span>Gas central heating system</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-blue-600 flex-shrink-0" />
                              <span>Double glazed windows throughout</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-blue-600 flex-shrink-0" />
                              <span>High ceilings with period features</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-blue-600 flex-shrink-0" />
                              <span>Original wooden flooring</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-blue-600 flex-shrink-0" />
                              <span>Fitted wardrobes in bedrooms</span>
                            </li>
                          </ul>
                        </div>

                        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                          <h4 className="font-semibold text-gray-900 mb-3">Exterior Features</h4>
                          <ul className="space-y-2 text-gray-600">
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
                              <span>Private rear garden (approx 40ft)</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
                              <span>Off-street parking space</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
                              <span>South-facing aspect</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
                              <span>Period Victorian façade</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
                              <span>Patio area for outdoor dining</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
                              <span>Secure gated access</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Property Specifications */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Ruler className="w-5 h-5 mr-2 text-purple-600" />
                        Property Specifications
                      </h3>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Property Type</span>
                            <span className="font-semibold text-gray-900">{property.propertyType}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Bedrooms</span>
                            <span className="font-semibold text-gray-900">{property.bedrooms}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Bathrooms</span>
                            <span className="font-semibold text-gray-900">{property.bathrooms}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Reception Rooms</span>
                            <span className="font-semibold text-gray-900">2</span>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Total Area</span>
                            <span className="font-semibold text-gray-900">2,150 sq ft</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Year Built</span>
                            <span className="font-semibold text-gray-900">1890</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Tenure</span>
                            <span className="font-semibold text-gray-900">Freehold</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Council Tax</span>
                            <span className="font-semibold text-gray-900">Band F</span>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">EPC Rating</span>
                            <span className="font-semibold text-green-600">C (72)</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Heating</span>
                            <span className="font-semibold text-gray-900">Gas Central</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Parking</span>
                            <span className="font-semibold text-gray-900">Off-Street</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <span className="text-gray-600">Garden</span>
                            <span className="font-semibold text-gray-900">Yes (40ft)</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Transaction History */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <TrendingUp className="w-5 h-5 mr-2 text-red-600" />
                        Transaction History
                      </h3>
                      <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
                        <div className="grid md:grid-cols-3 gap-6">
                          <div>
                            <div className="text-sm text-gray-600 mb-2">Last Sold Date</div>
                            <div className="text-xl font-bold text-gray-900">{new Date(property.lastSoldDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 mb-2">Last Sold Price</div>
                            <div className="text-xl font-bold text-gray-900">£{property.lastSoldPrice.toLocaleString()}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 mb-2">Price Change</div>
                            <div className="text-xl font-bold text-green-600">+£{(property.estimatedValue - property.lastSoldPrice).toLocaleString()}</div>
                            <div className="text-sm text-gray-600 mt-1">
                              +{(((property.estimatedValue - property.lastSoldPrice) / property.lastSoldPrice) * 100).toFixed(1)}% increase
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Room Dimensions */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Home className="w-5 h-5 mr-2 text-blue-600" />
                        Room Dimensions
                      </h3>
                      <div className="space-y-3">
                        {[
                          { room: 'Reception Room 1', size: '18\'6" x 14\'2" (5.64m x 4.32m)' },
                          { room: 'Reception Room 2', size: '16\'4" x 12\'8" (4.98m x 3.86m)' },
                          { room: 'Kitchen/Dining Room', size: '20\'3" x 11\'9" (6.17m x 3.58m)' },
                          { room: 'Master Bedroom', size: '16\'2" x 13\'5" (4.93m x 4.09m)' },
                          { room: 'Bedroom 2', size: '14\'8" x 11\'3" (4.47m x 3.43m)' },
                          { room: 'Bedroom 3', size: '12\'6" x 10\'4" (3.81m x 3.15m)' },
                          { room: 'Bedroom 4', size: '11\'2" x 9\'8" (3.40m x 2.95m)' },
                          { room: 'Bathroom 1', size: '10\'3" x 7\'6" (3.12m x 2.29m)' },
                          { room: 'Bathroom 2', size: '8\'4" x 6\'9" (2.54m x 2.06m)' }
                        ].map((room, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-300 transition-all">
                            <span className="font-semibold text-gray-900">{room.room}</span>
                            <span className="text-gray-600 font-mono text-sm">{room.size}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <AlertCircle className="w-5 h-5 mr-2 text-yellow-600" />
                        Additional Information
                      </h3>
                      <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
                        <div className="space-y-4 text-gray-700">
                          <p className="flex items-start">
                            <span className="font-semibold mr-2 min-w-[140px]">Local Authority:</span>
                            <span>Royal Borough of Kensington and Chelsea</span>
                          </p>
                          <p className="flex items-start">
                            <span className="font-semibold mr-2 min-w-[140px]">Council Tax Band:</span>
                            <span>F - £2,898 per annum (2024/25)</span>
                          </p>
                          <p className="flex items-start">
                            <span className="font-semibold mr-2 min-w-[140px]">Water/Sewerage:</span>
                            <span>Thames Water - Approx £850 per annum</span>
                          </p>
                          <p className="flex items-start">
                            <span className="font-semibold mr-2 min-w-[140px]">Utilities:</span>
                            <span>Mains gas, electricity, and water connected</span>
                          </p>
                          <p className="flex items-start">
                            <span className="font-semibold mr-2 min-w-[140px]">Broadband:</span>
                            <span>Fibre available - Up to 1Gbps speeds</span>
                          </p>
                          <p className="flex items-start">
                            <span className="font-semibold mr-2 min-w-[140px]">Viewing:</span>
                            <span>Strictly by appointment through Brickkey</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history" className="mt-6">
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle>Price History</CardTitle>
                    <CardDescription>Historical transaction data and valuation trends</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      {/* Line Graph */}
                      <div className="relative h-80 bg-gradient-to-b from-blue-50 to-white rounded-xl p-6 border border-gray-200">
                        {/* Y-axis labels */}
                        <div className="absolute left-2 top-6 bottom-12 flex flex-col justify-between text-xs text-gray-600">
                          <span>£1.5M</span>
                          <span>£1.4M</span>
                          <span>£1.3M</span>
                          <span>£1.2M</span>
                          <span>£1.1M</span>
                        </div>
                        
                        {/* Graph area */}
                        <div className="ml-12 h-full relative">
                          {/* Grid lines */}
                          <div className="absolute inset-0 flex flex-col justify-between">
                            {[...Array(5)].map((_, i) => (
                              <div key={i} className="border-b border-gray-200" />
                            ))}
                          </div>
                          
                          {/* Line chart */}
                          <svg className="absolute inset-0 w-full h-full" style={{ height: 'calc(100% - 40px)' }}>
                            <defs>
                              <linearGradient id="priceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 0.3 }} />
                                <stop offset="100%" style={{ stopColor: '#3B82F6', stopOpacity: 0 }} />
                              </linearGradient>
                            </defs>
                            {/* Area fill */}
                            <path
                              d="M 0 160 L 0 120 L 100 100 L 200 80 L 300 60 L 400 40 L 400 160 Z"
                              fill="url(#priceGradient)"
                            />
                            {/* Line */}
                            <path
                              d="M 0 120 L 100 100 L 200 80 L 300 60 L 400 40"
                              stroke="#3B82F6"
                              strokeWidth="3"
                              fill="none"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            {/* Data points */}
                            {[
                              { x: 0, y: 120 },
                              { x: 100, y: 100 },
                              { x: 200, y: 80 },
                              { x: 300, y: 60 },
                              { x: 400, y: 40 }
                            ].map((point, i) => (
                              <g key={i}>
                                <circle
                                  cx={point.x}
                                  cy={point.y}
                                  r="6"
                                  fill="white"
                                  stroke="#3B82F6"
                                  strokeWidth="3"
                                />
                                <circle
                                  cx={point.x}
                                  cy={point.y}
                                  r="3"
                                  fill="#3B82F6"
                                />
                              </g>
                            ))}
                          </svg>
                          
                          {/* X-axis labels */}
                          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-sm font-semibold text-gray-900">
                            <span>2020</span>
                            <span>2021</span>
                            <span>2022</span>
                            <span>2023</span>
                            <span>2024</span>
                          </div>
                        </div>
                      </div>

                      {/* Bar Chart for comparison */}
                      <div className="grid grid-cols-5 gap-4">
                        {[
                          { year: 2020, price: 1250000, increase: null },
                          { year: 2021, price: 1300000, increase: 4.0 },
                          { year: 2022, price: 1350000, increase: 3.8 },
                          { year: 2023, price: 1400000, increase: 3.7 },
                          { year: 2024, price: 1450000, increase: 3.6 }
                        ].map((item, index) => (
                          <div key={index} className="bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-blue-400 transition-all">
                            <div className="text-sm text-gray-600 mb-1">{item.year}</div>
                            <div className="text-xl font-bold text-gray-900 mb-2">
                              £{(item.price / 1000).toFixed(0)}k
                            </div>
                            {item.increase && (
                              <div className="flex items-center text-sm text-green-600">
                                <TrendingUp className="w-4 h-4 mr-1" />
                                +{item.increase}%
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Summary Stats */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Total Growth</div>
                          <div className="text-2xl font-bold text-green-600">+£200,000</div>
                          <div className="text-sm text-gray-600">16% increase</div>
                        </div>
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Avg. Annual Growth</div>
                          <div className="text-2xl font-bold text-blue-600">3.8%</div>
                          <div className="text-sm text-gray-600">2020-2024</div>
                        </div>
                        <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">Last Year</div>
                          <div className="text-2xl font-bold text-purple-600">+3.6%</div>
                          <div className="text-sm text-gray-600">2023-2024</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="mt-6 space-y-6">
                {/* Document Vault */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          <FileText className="w-5 h-5 mr-2" />
                          Document Vault
                        </CardTitle>
                        <CardDescription>Official records and user uploaded files</CardDescription>
                      </div>
                      <Button className="bg-red-600 hover:bg-red-700 text-white">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {officialDocuments.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-red-300 hover:bg-red-50/30 transition-all cursor-pointer">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                            <FileText className="w-6 h-6 text-red-600" />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">{doc.name}</div>
                            <div className="text-sm text-gray-600">{doc.date} • {doc.size} • {doc.type}</div>
                          </div>
                        </div>
                        <Download className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Planning History */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Building className="w-5 h-5 mr-2" />
                      Planning History
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {planningHistory.map((plan) => (
                      <div key={plan.id} className={`border-l-4 pl-4 py-3 ${plan.status === 'Approved' ? 'border-green-500' : 'border-red-500'}`}>
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <Badge className={`${plan.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} border-0`}>
                                {plan.status === 'Approved' ? (
                                  <CheckCircle2 className="w-3 h-3 mr-1" />
                                ) : (
                                  <XCircle className="w-3 h-3 mr-1" />
                                )}
                                {plan.status}
                              </Badge>
                            </div>
                            <h4 className="font-semibold text-gray-900 mb-1">{plan.description}</h4>
                            <p className="text-sm text-gray-600">Ref: {plan.reference} • Decided: {plan.decided}</p>
                          </div>
                        </div>
                        <Button variant="link" className="text-red-600 hover:text-red-700 p-0 h-auto">
                          View Full Application
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Document Vault */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          <FileText className="w-5 h-5 mr-2" />
                          Document Vault
                        </CardTitle>
                        <CardDescription>Official records and user uploaded files</CardDescription>
                      </div>
                      <Button className="bg-red-600 hover:bg-red-700 text-white">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {officialDocuments.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-red-300 hover:bg-red-50/30 transition-all cursor-pointer">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                            <FileText className="w-6 h-6 text-red-600" />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">{doc.name}</div>
                            <div className="text-sm text-gray-600">{doc.date} • {doc.size} • {doc.type}</div>
                          </div>
                        </div>
                        <Download className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Planning History */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Building className="w-5 h-5 mr-2" />
                      Planning History
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {planningHistory.map((plan) => (
                      <div key={plan.id} className={`border-l-4 pl-4 py-3 ${plan.status === 'Approved' ? 'border-green-500' : 'border-red-500'}`}>
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <Badge className={`${plan.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} border-0`}>
                                {plan.status === 'Approved' ? (
                                  <CheckCircle2 className="w-3 h-3 mr-1" />
                                ) : (
                                  <XCircle className="w-3 h-3 mr-1" />
                                )}
                                {plan.status}
                              </Badge>
                            </div>
                            <h4 className="font-semibold text-gray-900 mb-1">{plan.description}</h4>
                            <p className="text-sm text-gray-600">Ref: {plan.reference} • Decided: {plan.decided}</p>
                          </div>
                        </div>
                        <Button variant="link" className="text-red-600 hover:text-red-700 p-0 h-auto">
                          View Full Application
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Google Map */}
            <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative h-64 bg-gray-200 rounded-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="256"
                    frameBorder="0"
                    style={{ border: 0 }}
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(property.address)}&zoom=15`}
                    allowFullScreen
                  />
                </div>
                <div className="p-4">
                  <Button variant="outline" className="w-full border-2">
                    <Map className="w-4 h-4 mr-2" />
                    Open in Google Maps
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Area Comparison */}
            <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle>Area Comparison</CardTitle>
                <CardDescription>Similar properties sold nearby</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {areaComparables.map((comp) => (
                  <div key={comp.id} className="border-2 border-gray-200 rounded-lg p-3 hover:border-red-300 hover:bg-red-50/30 transition-all cursor-pointer">
                    <div className="flex space-x-3">
                      <img 
                        src={comp.image} 
                        alt={comp.address}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">{comp.address}</div>
                        <div className="text-sm text-gray-600 mb-1">{comp.distance}</div>
                        <div className="flex items-center justify-between">
                          <div className="text-lg font-bold text-red-600">£{(comp.soldPrice / 1000).toFixed(0)}k</div>
                          <div className="text-xs text-gray-600">{new Date(comp.soldDate).getFullYear()}</div>
                        </div>
                        <div className="flex items-center space-x-3 text-xs text-gray-600 mt-1">
                          <span className="flex items-center">
                            <Bed className="w-3 h-3 mr-1" />
                            {comp.bedrooms}
                          </span>
                          <span className="flex items-center">
                            <Bath className="w-3 h-3 mr-1" />
                            {comp.bathrooms}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Own This Home */}
            <Card className="border-2 border-red-500 bg-gradient-to-br from-red-600 to-red-700 text-white">
              <CardHeader>
                <CardTitle className="text-white text-2xl">Own this home?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-white/90">
                  Claim this property to unlock detailed insights, track value changes in real-time, and store important documents.
                </p>
                <Button size="lg" className="w-full bg-white text-red-600 hover:bg-gray-100">
                  Claim Property
                </Button>
              </CardContent>
            </Card>

            {/* Local Market */}
            <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle>Local Market</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Avg. Sold Price (12m)</span>
                  <span className="text-xl font-bold text-gray-900">£{localMarket.avgSoldPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Price per sq ft</span>
                  <span className="text-xl font-bold text-gray-900">£{localMarket.pricePerSqFt}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-600">Properties Sold</span>
                  <span className="text-xl font-bold text-gray-900">{localMarket.propertiesSold}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;