import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, Bed, Bath, Ruler, Building, MapPin, Star, Check, X, GraduationCap, Shield, Train, ShoppingBag, Home as HomeIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Link } from 'react-router-dom';
import { featuredProperties } from '../mock';

const PropertyCompare = () => {
  // Get first 3 properties for comparison
  const compareProperties = featuredProperties.slice(0, 3);

  // Calculate scores for each property
  const calculateScores = (property) => {
    return {
      value: 8.5 + (Math.random() * 1.5 - 0.75), // 7.75-9.25
      location: 8.0 + (Math.random() * 2 - 1), // 7.0-9.0
      condition: 8.5 + (Math.random() * 1.5 - 0.75),
      amenities: 7.5 + (Math.random() * 2 - 1),
      transport: 9.0 + (Math.random() * 1 - 0.5),
      schools: 8.5 + (Math.random() * 1.5 - 0.75),
      safety: 8.2 + (Math.random() * 1.5 - 0.75),
      investment: 8.0 + (Math.random() * 1.5 - 0.75)
    };
  };

  const propertyScores = compareProperties.map(prop => ({
    ...prop,
    scores: calculateScores(prop)
  }));

  const getOverallScore = (scores) => {
    const avg = (scores.value + scores.location + scores.condition + scores.amenities + 
                 scores.transport + scores.schools + scores.safety + scores.investment) / 8;
    return avg.toFixed(1);
  };

  const getScoreColor = (score) => {
    if (score >= 8.5) return 'text-green-600';
    if (score >= 7.5) return 'text-blue-600';
    if (score >= 6.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score) => {
    if (score >= 8.5) return 'bg-green-50 border-green-200';
    if (score >= 7.5) return 'bg-blue-50 border-blue-200';
    if (score >= 6.5) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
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

      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-red-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Property Comparison</h1>
          <p className="text-xl text-white/90">Compare properties side by side with AI-powered scoring</p>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Overall Scores */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {propertyScores.map((property) => {
            const overallScore = getOverallScore(property.scores);
            return (
              <Card key={property.id} className="border-2 border-gray-200">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className={`text-6xl font-bold mb-2 ${getScoreColor(parseFloat(overallScore))}`}>
                      {overallScore}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">Overall Score</div>
                    <Badge className="bg-blue-100 text-blue-700 border-0">
                      <Star className="w-3 h-3 mr-1" />
                      Excellent Match
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Property Images */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {propertyScores.map((property) => (
            <Card key={property.id} className="border-2 border-gray-200 overflow-hidden">
              <img 
                src={property.image} 
                alt={property.address}
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-4">
                <div className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded inline-block mb-2">
                  {property.passportId}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{property.address}</h3>
                <div className="text-2xl font-bold text-red-600 mb-2">
                  £{property.estimatedValue.toLocaleString()}
                </div>
                <Link to={`/property/${property.id}`}>
                  <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    View Details
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Scores Comparison */}
        <Card className="border-2 border-gray-200 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="w-5 h-5 mr-2" />
              Detailed Score Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { key: 'value', label: 'Value for Money', icon: TrendingUp },
                { key: 'location', label: 'Location Quality', icon: MapPin },
                { key: 'condition', label: 'Property Condition', icon: HomeIcon },
                { key: 'amenities', label: 'Local Amenities', icon: ShoppingBag },
                { key: 'transport', label: 'Transport Links', icon: Train },
                { key: 'schools', label: 'Schools Nearby', icon: GraduationCap },
                { key: 'safety', label: 'Safety & Crime', icon: Shield },
                { key: 'investment', label: 'Investment Potential', icon: TrendingUp }
              ].map((category) => {
                const Icon = category.icon;
                return (
                  <div key={category.key} className="border-b border-gray-200 pb-4 last:border-0">
                    <div className="flex items-center mb-3">
                      <Icon className="w-5 h-5 mr-2 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">{category.label}</h4>
                    </div>
                    <div className="grid grid-cols-3 gap-6">
                      {propertyScores.map((property) => {
                        const score = property.scores[category.key].toFixed(1);
                        return (
                          <div key={property.id} className={`p-3 rounded-lg border-2 ${getScoreBgColor(parseFloat(score))}`}>
                            <div className="flex items-center justify-between">
                              <span className={`text-2xl font-bold ${getScoreColor(parseFloat(score))}`}>
                                {score}
                              </span>
                              <span className="text-sm text-gray-600">/10</span>
                            </div>
                            <div className="mt-2 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-blue-600 to-red-500 h-2 rounded-full"
                                style={{ width: `${parseFloat(score) * 10}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Basic Specs Comparison */}
        <Card className="border-2 border-gray-200 mb-8">
          <CardHeader>
            <CardTitle>Property Specifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: 'Property Type', getValue: (p) => p.propertyType },
                { label: 'Bedrooms', getValue: (p) => p.bedrooms, icon: Bed },
                { label: 'Bathrooms', getValue: (p) => p.bathrooms, icon: Bath },
                { label: 'Total Area', getValue: () => '2,150 sq ft', icon: Ruler },
                { label: 'Year Built', getValue: () => '1890', icon: Building },
                { label: 'Last Sold', getValue: (p) => new Date(p.lastSoldDate).getFullYear() },
                { label: 'Last Sold Price', getValue: (p) => `£${p.lastSoldPrice.toLocaleString()}` },
                { label: 'Price Change', getValue: (p) => `+£${(p.estimatedValue - p.lastSoldPrice).toLocaleString()}` }
              ].map((spec, index) => (
                <div key={index} className="border-b border-gray-200 pb-3 last:border-0">
                  <div className="font-semibold text-gray-900 mb-2 flex items-center">
                    {spec.icon && <spec.icon className="w-4 h-4 mr-2 text-gray-600" />}
                    {spec.label}
                  </div>
                  <div className="grid grid-cols-3 gap-6">
                    {propertyScores.map((property) => (
                      <div key={property.id} className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                        {spec.getValue(property)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Features Comparison */}
        <Card className="border-2 border-gray-200">
          <CardHeader>
            <CardTitle>Features & Amenities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                'Private Garden',
                'Off-Street Parking',
                'Modern Kitchen',
                'Gas Central Heating',
                'Double Glazing',
                'Period Features',
                'Fitted Wardrobes',
                'Recently Renovated',
                'EPC Rating C or Above',
                'Freehold'
              ].map((feature, index) => (
                <div key={index} className="border-b border-gray-200 pb-3 last:border-0">
                  <div className="font-semibold text-gray-900 mb-2">{feature}</div>
                  <div className="grid grid-cols-3 gap-6">
                    {propertyScores.map((property) => {
                      const hasFeature = Math.random() > 0.3; // Random for demo
                      return (
                        <div key={property.id} className="flex items-center justify-center p-3 bg-gray-50 rounded-lg">
                          {hasFeature ? (
                            <div className="flex items-center text-green-600">
                              <Check className="w-5 h-5 mr-2" />
                              <span className="font-semibold">Yes</span>
                            </div>
                          ) : (
                            <div className="flex items-center text-gray-400">
                              <X className="w-5 h-5 mr-2" />
                              <span>No</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PropertyCompare;