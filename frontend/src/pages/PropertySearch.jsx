import React, { useState } from 'react';
import { Search, MapPin, Filter, Home, Bed, Bath, TrendingUp, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Link, Navigate } from 'react-router-dom';
import { featuredProperties } from '../mock';
import { useAuth } from '../context/AuthContext';

const PropertySearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const { isAuthenticated } = useAuth();

  // Redirect to get-started if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/get-started" replace />;
  }

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching:', searchQuery);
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
              <Link to="/search" className="text-blue-600 font-semibold">Search</Link>
              <Link to="/my-properties" className="text-gray-700 hover:text-gray-900">My Properties</Link>
              <Link to="/" className="text-gray-700 hover:text-gray-900">Pricing</Link>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">Sign In</Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSearch}>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Enter postcode, address, or area..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 text-lg border-2 border-gray-200 focus:border-blue-400"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger className="w-48 h-14 border-2">
                    <SelectValue placeholder="Property Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="flat">Flat</SelectItem>
                    <SelectItem value="bungalow">Bungalow</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger className="w-48 h-14 border-2">
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="0-250k">Up to £250k</SelectItem>
                    <SelectItem value="250k-500k">£250k - £500k</SelectItem>
                    <SelectItem value="500k-1m">£500k - £1M</SelectItem>
                    <SelectItem value="1m+">£1M+</SelectItem>
                  </SelectContent>
                </Select>
                <Button type="submit" size="lg" className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white h-14 px-8">
                  Search
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Property Search Results</h1>
            <p className="text-gray-600 mt-2">{featuredProperties.length} properties found</p>
          </div>
          <div className="flex space-x-3">
            <Link to="/compare">
              <Button className="bg-gradient-to-r from-blue-600 to-red-500 hover:from-blue-700 hover:to-red-600 text-white">
                <SlidersHorizontal className="w-5 h-5 mr-2" />
                Compare Properties
              </Button>
            </Link>
            <Button variant="outline" className="border-2">
              <SlidersHorizontal className="w-5 h-5 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <Link to={`/property/${property.id}`} key={property.id}>
              <Card className="border-2 border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                <div className="relative">
                  <img 
                    src={property.image} 
                    alt={property.address}
                    className="w-full h-64 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-blue-600 text-white border-0">
                      {property.propertyType}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded">
                      ID: {property.passportId}
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +16%
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                    £{property.estimatedValue.toLocaleString()}
                  </CardTitle>
                  <CardDescription className="text-base font-medium text-gray-900 flex items-start">
                    <MapPin className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-gray-500" />
                    {property.address}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-6 text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Bed className="w-5 h-5" />
                      <span>{property.bedrooms}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Bath className="w-5 h-5" />
                      <span>{property.bathrooms}</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-sm text-gray-600">Last Sold: {new Date(property.lastSoldDate).getFullYear()}</span>
                    <ChevronRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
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

export default PropertySearch;