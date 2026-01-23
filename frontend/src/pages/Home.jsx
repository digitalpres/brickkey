import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, Home, Calculator, FileCheck, Hammer, FileText, ChevronRight, MapPin, Building2, Sparkles, BarChart3, Globe, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { featuredProperties, features, howItWorks, pricingPlans, stats } from '../mock';

const iconMap = {
  TrendingUp,
  Home,
  Calculator,
  FileCheck,
  Hammer,
  FileText
};

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [scrollY, setScrollY] = useState(0);
  const [selectedProperty, setSelectedProperty] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedProperty((prev) => (prev + 1) % featuredProperties.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Mock search functionality
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/80 backdrop-blur-lg shadow-sm' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_3d4a1e1b-9065-4daa-8435-ea7c470b2878/artifacts/a21qal8t_Brickkey%20Logo.webp" 
                alt="Brickkey Logo" 
                className="h-10 w-auto"
              />
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-black font-medium transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-black font-medium transition-colors">How It Works</a>
              <a href="#pricing" className="text-gray-700 hover:text-black font-medium transition-colors">Pricing</a>
              <Button variant="outline" className="border-gray-300">Sign In</Button>
              <Button className="bg-red-500 hover:bg-red-600 text-white">Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Video Background */}
      <section className="relative h-screen overflow-hidden">
        {/* Video Background */}
        <div 
          className="absolute inset-0 transition-all duration-1000 ease-in-out"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            opacity: 1 - scrollY / 800
          }}
        >
          {/* Multiple Gradient Overlays for Depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-white z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-transparent to-red-900/20 z-10" />
          
          {/* Dynamic Background - Video + Animated Gradient Fallback */}
          <div className="w-full h-full relative">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 animate-gradient-shift" />
            
            {/* Moving Geometric Pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%235B9BD5' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                animation: 'pattern-move 20s linear infinite'
              }} />
            </div>
            
            {/* Video Element with Fallback */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover mix-blend-overlay opacity-60"
              poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            >
              <source src="https://videos.pexels.com/video-files/5725960/5725960-hd_1920_1080_25fps.mp4" type="video/mp4" />
            </video>
            
            {/* High Quality Property Images as Additional Fallback */}
            <div className="absolute inset-0 opacity-30">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
                alt="Modern Property"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Animated Grid Overlay */}
          <div className="absolute inset-0 z-15 pointer-events-none opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(rgba(91, 155, 213, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(91, 155, 213, 0.3) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
              animation: 'grid-move 20s linear infinite'
            }} />
          </div>
          
          {/* Floating Geometric Shapes */}
          <div className="absolute inset-0 z-15 pointer-events-none">
            <div className="absolute top-1/4 left-1/6 w-32 h-32 border-2 border-blue-400/30 rounded-lg animate-float" style={{ animationDelay: '0s' }} />
            <div className="absolute top-1/2 right-1/4 w-24 h-24 border-2 border-red-400/30 rounded-full animate-float" style={{ animationDelay: '2s' }} />
            <div className="absolute bottom-1/4 left-1/3 w-20 h-20 border-2 border-blue-500/30 rotate-45 animate-float" style={{ animationDelay: '4s' }} />
          </div>
          
          {/* Animated Data Points Overlay with Enhanced Design */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 animate-float">
              <div className="bg-blue-500/90 backdrop-blur-md text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-2xl border border-blue-300/30 hover:scale-110 transition-transform">
                <TrendingUp className="inline w-5 h-5 mr-2" />
                +£200k since 2020
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping" />
              </div>
            </div>
            <div className="absolute top-1/3 right-1/4 animate-float" style={{ animationDelay: '1s' }}>
              <div className="bg-red-500/90 backdrop-blur-md text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-2xl border border-red-300/30 hover:scale-110 transition-transform">
                <MapPin className="inline w-5 h-5 mr-2" />
                Prime Location
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping" />
              </div>
            </div>
            <div className="absolute bottom-1/3 left-1/3 animate-float" style={{ animationDelay: '2s' }}>
              <div className="bg-blue-600/90 backdrop-blur-md text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-2xl border border-blue-400/30 hover:scale-110 transition-transform">
                <BarChart3 className="inline w-5 h-5 mr-2" />
                96% Accuracy
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-300 rounded-full animate-ping" />
              </div>
            </div>
            <div className="absolute top-1/2 right-1/3 animate-float" style={{ animationDelay: '3s' }}>
              <div className="bg-purple-500/90 backdrop-blur-md text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-2xl border border-purple-300/30 hover:scale-110 transition-transform">
                <Sparkles className="inline w-5 h-5 mr-2" />
                AI-Powered
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-300 rounded-full animate-ping" />
              </div>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-30 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
              <Badge className="mb-6 bg-blue-500/90 backdrop-blur-sm text-white border-0 px-4 py-2 text-sm">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Property Intelligence
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
                The Digital Passport<br />for UK Property
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
                Where Every Property Tells Its Story
              </p>
              <p className="text-lg text-white/80 mb-12 max-w-2xl">
                Unlock comprehensive property intelligence with AI-powered valuations, historic data, 
                planning predictions, and comparable analysis - all in one platform.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="relative">
                <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-3 flex items-center space-x-3 border border-gray-200 hover:shadow-3xl transition-shadow">
                  <Search className="w-6 h-6 text-gray-400 ml-3" />
                  <Input
                    type="text"
                    placeholder="Search any UK address or postcode..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 border-0 bg-transparent text-lg focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                  <Button 
                    type="submit"
                    size="lg" 
                    className="bg-red-500 hover:bg-red-600 text-white px-8 rounded-xl"
                  >
                    Search
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
                <p className="text-white/70 text-sm mt-4 ml-4">
                  Try: "SW1A 1AA" or "10 Downing Street, London"
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
          <div className="flex flex-col items-center space-y-2 text-white/80">
            <span className="text-sm font-medium">Scroll to explore</span>
            <ChevronRight className="w-6 h-6 rotate-90" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-50 text-blue-700 border-blue-200">
              Simple Process
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How Brickkey Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get comprehensive property insights in four simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500 text-white text-2xl font-bold mb-6 shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </div>
                {index < howItWorks.length - 1 && (
                  <ChevronRight className="hidden md:block absolute top-8 -right-4 w-8 h-8 text-gray-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-red-50 text-red-700 border-red-200">
              Powered by AI
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need to Know
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive property intelligence at your fingertips
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <Card 
                  key={feature.id} 
                  className="border-2 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                >
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-500 transition-colors">
                      <IconComponent className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Intelligence Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-700 border-0">
                <Sparkles className="w-4 h-4 mr-2" />
                Advanced AI Technology
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Built on Cutting-Edge AI
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Brickkey uses advanced machine learning models trained on millions of property transactions 
                to deliver accurate valuations, predict planning outcomes, and provide intelligent insights.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Real-Time Data Processing</h3>
                    <p className="text-gray-600">Process millions of data points instantly for accurate insights</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-500 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Predictive Analytics</h3>
                    <p className="text-gray-600">Forecast property values and planning success with high accuracy</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Nationwide Coverage</h3>
                    <p className="text-gray-600">Complete data coverage across all UK properties</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" 
                  alt="AI Analytics" 
                  className="rounded-xl w-full"
                />
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Valuation Confidence</span>
                    <span className="text-lg font-bold text-blue-600">96.8%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Planning Accuracy</span>
                    <span className="text-lg font-bold text-red-600">94.2%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-50 text-blue-700 border-blue-200">
              Flexible Pricing
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Start free, upgrade as you grow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.id}
                className={`relative ${
                  plan.featured 
                    ? 'border-blue-500 border-2 shadow-xl scale-105' 
                    : 'border-gray-200'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-500 text-white border-0 px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-600 ml-2">/ {plan.period}</span>
                    )}
                  </div>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <ChevronRight className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button 
                    className={`w-full ${
                      plan.featured 
                        ? 'bg-blue-500 hover:bg-blue-600' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    } text-white`}
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Exploring UK Properties Today
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Join thousands of property professionals, investors, and homeowners using Brickkey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-500 hover:bg-red-600 text-white text-lg px-8 py-6">
              Get Started Free
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20 text-lg px-8 py-6">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <img 
                src="https://customer-assets.emergentagent.com/job_3d4a1e1b-9065-4daa-8435-ea7c470b2878/artifacts/a21qal8t_Brickkey%20Logo.webp" 
                alt="Brickkey Logo" 
                className="h-10 w-auto mb-4 brightness-200"
              />
              <p className="text-gray-400 mb-4 max-w-md">
                The Digital Passport for UK Property. Comprehensive property intelligence powered by AI.
              </p>
              <p className="text-sm text-gray-500">
                © 2025 Brickkey.ai. All rights reserved.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-2">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
