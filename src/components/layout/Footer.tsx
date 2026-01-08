import { Facebook, Heart, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-hero text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">REUNITE VISION</h3>
                <p className="text-sm opacity-80 text-white">Bringing families together</p>
              </div>
            </div>
            <p className="text-sm opacity-90 leading-relaxed text-white">
              A comprehensive platform dedicated to reuniting missing children with their families 
              through advanced technology and community collaboration.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <Linkedin className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <nav className="space-y-2">
              <Link to="/report-missing" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all text-white">
                Report Missing Child
              </Link>
              <Link to="/report-found" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all">
                Report Found Child
              </Link>
              <Link to="/search" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all">
                Search Database
              </Link>
              <Link to="/success-stories" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all">
                Success Stories
              </Link>
              <Link to="/safety-tips" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all">
                Safety Tips
              </Link>
            </nav>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Support</h4>
            <nav className="space-y-2">
              <Link to="/help" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all text-white">
                Help Center
              </Link>
              <Link to="/faq" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all">
                FAQ
              </Link>
              <Link to="/privacy" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all">
                Privacy Policy
              </Link>
              <Link to="/terms" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all">
                Terms of Service
              </Link>
              <Link to="/volunteer" className="block text-sm opacity-90 hover:opacity-100 hover:text-primary-glow transition-all">
                Volunteer
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-white" />
                <div>
                  <p className="text-sm font-medium text-white">Emergency Hotline</p>
                  <p className="text-sm opacity-90 text-white">1-800-MISSING</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-white" />
                <div>
                  <p className="text-sm font-medium text-white">Email Support</p>
                  <p className="text-sm opacity-90 text-white">help@reunitevision.org</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-white" />
                <div>
                  <p className="text-sm font-medium text-white">Headquarters</p>
                  <p className="text-sm opacity-90 text-white">123 Hope Street, City</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm opacity-80 text-white">
            © 2024 Reunite Vision. All rights reserved. Built with hope and technology.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <Link to="/accessibility" className="text-sm opacity-80 hover:opacity-100 transition-opacity text-white">
              Accessibility
            </Link>
            <Link to="/sitemap" className="text-sm opacity-80 hover:opacity-100 transition-opacity text-white">
              Sitemap
            </Link>
            <div className="text-sm opacity-80 text-white">
              Available 24/7
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;