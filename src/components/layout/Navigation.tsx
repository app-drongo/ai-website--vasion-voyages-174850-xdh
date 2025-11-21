'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, MapPin } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Destinations', href: '#destinations' },
  ];

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  return (
    <section id="navigation" className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => handleNavClick('#hero')}
            >
              <div className="bg-primary text-primary-foreground p-2 rounded-xl group-hover:scale-105 transition-transform duration-200">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-foreground">
                <span data-editable="brand-name">Voyages Elite</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map(item => (
                <Button
                  key={item.href}
                  variant="ghost"
                  onClick={() => handleNavClick(item.href)}
                  className="text-foreground hover:bg-accent hover:text-accent-foreground px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
                >
                  <span data-editable={`nav-${item.label.toLowerCase()}`}>{item.label}</span>
                </Button>
              ))}

              <Button
                onClick={() => handleNavClick('#destinations')}
                className="ml-4 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
              >
                <span data-editable="cta-button">Réserver</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-foreground hover:bg-accent hover:text-accent-foreground rounded-lg"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="bg-background/95 backdrop-blur-md border-t border-border">
            <div className="px-4 py-6 space-y-4">
              {navigationItems.map(item => (
                <Button
                  key={item.href}
                  variant="ghost"
                  onClick={() => handleNavClick(item.href)}
                  className="w-full justify-start text-foreground hover:bg-accent hover:text-accent-foreground px-4 py-3 rounded-lg font-medium text-lg transition-all duration-200"
                >
                  <span data-editable={`mobile-nav-${item.label.toLowerCase()}`}>{item.label}</span>
                </Button>
              ))}

              <div className="pt-4 border-t border-border">
                <Button
                  onClick={() => handleNavClick('#destinations')}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-xl font-medium shadow-lg transition-all duration-200"
                >
                  <span data-editable="mobile-cta-button">Réserver Maintenant</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
