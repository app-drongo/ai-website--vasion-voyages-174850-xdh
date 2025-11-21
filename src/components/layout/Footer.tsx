'use client';

import React from 'react';
import { MapPin, Mail, Phone, Facebook, Instagram, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface FooterData {
  company: Array<{ label: string; route: string }>;
  legal: Array<{ label: string; route: string }>;
  social: Array<{ platform: string; url: string; icon: React.ReactNode }>;
}

interface FooterProps {
  footerData?: FooterData;
}

export default function Footer({ footerData }: FooterProps) {
  const navigate = useSmartNavigation();

  // Default data structure matching the requirements
  const defaultFooterData: FooterData = {
    company: [
      { label: 'À propos', route: '/about' },
      { label: 'Destinations', route: '/destinations' },
    ],
    legal: [
      { label: 'Mentions légales', route: '/legal' },
      { label: 'Politique de confidentialité', route: '/privacy' },
    ],
    social: [
      { platform: 'Facebook', url: 'https://facebook.com', icon: <Facebook className="w-5 h-5" /> },
      {
        platform: 'Instagram',
        url: 'https://instagram.com',
        icon: <Instagram className="w-5 h-5" />,
      },
      { platform: 'Twitter', url: 'https://twitter.com', icon: <Twitter className="w-5 h-5" /> },
    ],
  };

  const data = footerData || defaultFooterData;

  const handleSocialClick = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="bg-primary text-primary-foreground p-2 rounded-xl">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">
                  <span data-editable="brandName">Voyage Elite</span>
                </h3>
                <p className="text-muted-foreground text-sm">
                  <span data-editable="brandTagline">Votre passerelle vers l'extraordinaire</span>
                </p>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed max-w-md">
              <span data-editable="brandDescription">
                Découvrez le monde avec notre expertise de plus de 15 ans dans l'organisation de
                voyages sur mesure. Des destinations authentiques aux expériences inoubliables.
              </span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <span data-editable="contactEmail">contact@voyage-elite.fr</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span data-editable="contactPhone">+33 1 23 45 67 89</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground text-lg">
              <span data-editable="companyTitle">Entreprise</span>
            </h4>
            <nav className="space-y-3">
              {data.company.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="h-auto p-0 justify-start text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => navigate(item.route)}
                >
                  <span data-editable={`companyLink${index}`}>{item.label}</span>
                </Button>
              ))}
            </nav>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground text-lg">
              <span data-editable="legalTitle">Légal</span>
            </h4>
            <nav className="space-y-3">
              {data.legal.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="h-auto p-0 justify-start text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => navigate(item.route)}
                >
                  <span data-editable={`legalLink${index}`}>{item.label}</span>
                </Button>
              ))}
            </nav>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 p-8 bg-muted rounded-2xl">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h4 className="text-xl font-semibold text-foreground">
              <span data-editable="newsletterTitle">Restez inspiré</span>
            </h4>
            <p className="text-muted-foreground">
              <span data-editable="newsletterDescription">
                Recevez nos meilleures offres et conseils de voyage directement dans votre boîte
                mail
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-medium transition-colors">
                <span data-editable="newsletterButton">S'abonner</span>
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <p className="text-muted-foreground text-sm">
            <span data-editable="copyright">© 2024 Voyage Elite. Tous droits réservés.</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <span className="text-muted-foreground text-sm mr-2">
              <span data-editable="socialLabel">Suivez-nous</span>
            </span>
            {data.social.map((social, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-primary hover:bg-accent transition-colors p-2 rounded-lg"
                onClick={() => handleSocialClick(social.url)}
                aria-label={`Suivre sur ${social.platform}`}
              >
                {social.icon}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />
      </div>
    </section>
  );
}
