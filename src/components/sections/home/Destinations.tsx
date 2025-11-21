'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Star, Calendar, Users, ArrowRight, Heart } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  duration: string;
  groupSize: string;
  description: string;
  highlights: string[];
  category: 'adventure' | 'cultural' | 'relaxation' | 'luxury';
}

const destinations: Destination[] = [
  {
    id: '1',
    name: 'Santorini',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop',
    rating: 4.9,
    reviews: 2847,
    price: 1299,
    duration: '7 days',
    groupSize: '2-12 people',
    description:
      'Experience the magic of Santorini with its iconic blue domes, stunning sunsets, and crystal-clear waters.',
    highlights: ['Sunset in Oia', 'Wine Tasting', 'Volcanic Beach'],
    category: 'luxury',
  },
  {
    id: '2',
    name: 'Kyoto',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop',
    rating: 4.8,
    reviews: 1923,
    price: 1899,
    duration: '10 days',
    groupSize: '4-16 people',
    description:
      'Discover ancient temples, traditional gardens, and authentic Japanese culture in the historic capital.',
    highlights: ['Bamboo Forest', 'Temple Visits', 'Tea Ceremony'],
    category: 'cultural',
  },
  {
    id: '3',
    name: 'Maldives',
    country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    rating: 4.9,
    reviews: 3156,
    price: 2499,
    duration: '5 days',
    groupSize: '2-8 people',
    description:
      'Escape to paradise with overwater bungalows, pristine beaches, and world-class diving.',
    highlights: ['Overwater Villa', 'Snorkeling', 'Spa Treatment'],
    category: 'relaxation',
  },
  {
    id: '4',
    name: 'Patagonia',
    country: 'Chile & Argentina',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&h=600&fit=crop',
    rating: 4.7,
    reviews: 1456,
    price: 1799,
    duration: '12 days',
    groupSize: '6-14 people',
    description:
      "Adventure through dramatic landscapes, glaciers, and some of the world's most remote wilderness.",
    highlights: ['Glacier Trekking', 'Wildlife Safari', 'Mountain Climbing'],
    category: 'adventure',
  },
  {
    id: '5',
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop',
    rating: 4.6,
    reviews: 2234,
    price: 999,
    duration: '8 days',
    groupSize: '2-10 people',
    description:
      'Immerse yourself in Balinese culture, stunning rice terraces, and spiritual temples.',
    highlights: ['Rice Terraces', 'Temple Tours', 'Cooking Class'],
    category: 'cultural',
  },
  {
    id: '6',
    name: 'Swiss Alps',
    country: 'Switzerland',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    rating: 4.8,
    reviews: 1789,
    price: 2199,
    duration: '9 days',
    groupSize: '4-12 people',
    description:
      'Experience breathtaking mountain vistas, charming villages, and world-renowned hospitality.',
    highlights: ['Mountain Railway', 'Alpine Hiking', 'Luxury Resorts'],
    category: 'luxury',
  },
];

const categories = [
  { id: 'all', label: 'All Destinations', icon: MapPin },
  { id: 'luxury', label: 'Luxury', icon: Star },
  { id: 'adventure', label: 'Adventure', icon: Calendar },
  { id: 'cultural', label: 'Cultural', icon: Users },
  { id: 'relaxation', label: 'Relaxation', icon: Heart },
];

export default function Destinations() {
  const navigate = useSmartNavigation();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>(destinations);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('destinations');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredDestinations(destinations);
    } else {
      setFilteredDestinations(destinations.filter(dest => dest.category === activeCategory));
    }
  }, [activeCategory]);

  const toggleFavorite = (destinationId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(destinationId)) {
      newFavorites.delete(destinationId);
    } else {
      newFavorites.add(destinationId);
    }
    setFavorites(newFavorites);
  };

  const handleBookNow = (destination: Destination) => {
    navigate(`/booking?destination=${destination.id}`);
  };

  return (
    <section id="destinations" className="bg-background py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="destinations-title">Discover Amazing</span>
            <br />
            <span data-editable="destinations-subtitle" className="text-primary">
              Destinations
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="destinations-description">
              Embark on extraordinary journeys to the world's most captivating destinations. From
              luxury escapes to thrilling adventures, we craft unforgettable experiences tailored
              just for you.
            </span>
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {categories.map(category => {
            const IconComponent = category.icon;
            return (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category.id)}
                className={`group transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                    : 'bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground border-border'
                }`}
              >
                <IconComponent className="w-4 h-4 mr-2 transition-transform group-hover:scale-110" />
                {category.label}
              </Button>
            );
          })}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination, index) => (
            <Card
              key={destination.id}
              className={`group overflow-hidden bg-card border-border hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Favorite Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleFavorite(destination.id)}
                  className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm hover:bg-background/90 transition-all duration-300"
                >
                  <Heart
                    className={`w-4 h-4 transition-all duration-300 ${
                      favorites.has(destination.id)
                        ? 'fill-red-500 text-red-500 scale-110'
                        : 'text-muted-foreground hover:text-red-500'
                    }`}
                  />
                </Button>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full capitalize">
                    {destination.category}
                  </span>
                </div>

                {/* Location */}
                <div className="absolute bottom-4 left-4 flex items-center text-white">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="font-medium">{destination.country}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors duration-300">
                    {destination.name}
                  </h3>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="font-medium">{destination.rating}</span>
                    <span className="ml-1">({destination.reviews})</span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 line-clamp-2">{destination.description}</p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {destination.highlights.slice(0, 3).map((highlight, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Details */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{destination.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{destination.groupSize}</span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-primary">
                      ${destination.price.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground text-sm ml-1">per person</span>
                  </div>
                  <Button
                    onClick={() => handleBookNow(destination)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 group/btn transition-all duration-300"
                  >
                    <span data-editable="book-now-text">Book Now</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-8 md:p-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              <span data-editable="cta-title">Can't Find Your Dream Destination?</span>
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              <span data-editable="cta-description">
                Our travel experts are here to create a completely customized experience just for
                you. Tell us your dreams, and we'll make them reality.
              </span>
            </p>
            <Button
              onClick={() => navigate('/contact')}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <span data-editable="custom-trip-text">Plan Custom Trip</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
