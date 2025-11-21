'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Search, MapPin, Calendar, Users, Star, Play } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&h=1080&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=1080&fit=crop&crop=center',
  ];

  const destinations = [
    {
      name: 'Paris',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=300&h=200&fit=crop',
    },
    {
      name: 'Tokyo',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&h=200&fit=crop',
    },
    {
      name: 'Bali',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=300&h=200&fit=crop',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-background">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Travel destination ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background/80" />
          </div>
        ))}
      </div>

      {/* Video Play Button Overlay */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <Button
          variant="outline"
          size="lg"
          className="rounded-full w-20 h-20 bg-background/10 backdrop-blur-md border-primary-foreground/20 hover:bg-primary hover:border-primary text-primary-foreground hover:text-primary-foreground transition-all duration-300 hover:scale-110"
          onClick={() => setIsVideoPlaying(!isVideoPlaying)}
        >
          <Play className="w-8 h-8 ml-1" />
        </Button>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex flex-col min-h-screen">
        {/* Hero Content */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 text-primary-foreground mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium">
                <span data-editable="badge">Rated #1 Travel Agency 2024</span>
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              <span data-editable="title">Discover Your Next</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
                <span data-editable="titleAccent">Adventure</span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              <span data-editable="subtitle">
                Explore breathtaking destinations, create unforgettable memories, and embark on
                journeys that will transform your perspective on the world.
              </span>
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="mb-12" data-form-id="6920ef6af1553672420541d5">
              <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="Where do you want to go?"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 bg-background/90 backdrop-blur-sm border-border/50 text-foreground placeholder:text-muted-foreground focus:bg-background focus:border-primary transition-all duration-300"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105"
                >
                  <span data-editable="searchButton">Explore Now</span>
                </Button>
              </div>
            </form>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-1">
                  <span data-editable="stat1">150+</span>
                </div>
                <div className="text-sm text-primary-foreground/70">
                  <span data-editable="stat1Label">Destinations</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-1">
                  <span data-editable="stat2">50K+</span>
                </div>
                <div className="text-sm text-primary-foreground/70">
                  <span data-editable="stat2Label">Happy Travelers</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-1">
                  <span data-editable="stat3">4.9</span>
                </div>
                <div className="text-sm text-primary-foreground/70">
                  <span data-editable="stat3Label">Average Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Destinations Preview */}
        <div className="pb-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-primary-foreground mb-2">
                <span data-editable="popularTitle">Popular Destinations</span>
              </h2>
              <p className="text-primary-foreground/70">
                <span data-editable="popularSubtitle">
                  Start your journey with our most loved destinations
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {destinations.map((destination, index) => (
                <div
                  key={index}
                  className="group cursor-pointer"
                  onClick={() => navigate(`/destinations/${destination.name.toLowerCase()}`)}
                >
                  <div className="relative overflow-hidden rounded-xl bg-card backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-105">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-primary-foreground">
                          {destination.name}
                        </h3>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-current text-accent" />
                          <span className="text-sm text-primary-foreground/80">
                            {destination.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-30 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentImageIndex
                ? 'bg-primary-foreground w-8'
                : 'bg-primary-foreground/30 hover:bg-primary-foreground/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
