import { Button } from '@/components/ui/button';
import { InteractiveCard } from '@/components/ui/card-interactive';
import { heroContent } from '@/content/siteContent';
import { ArrowRight, Heart, Search, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-hero min-h-screen flex items-center overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary-glow/20"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl floating"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl floating animate-delay-1000"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary-glow/15 rounded-full blur-2xl floating animate-delay-600"></div>
      
      {/* Floating particles */}
      <div className="absolute top-32 right-32 w-2 h-2 bg-primary rounded-full floating animate-delay-200"></div>
      <div className="absolute top-64 left-64 w-1 h-1 bg-accent rounded-full floating animate-delay-800"></div>
      <div className="absolute bottom-32 left-32 w-3 h-3 bg-primary-glow rounded-full floating animate-delay-400"></div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-primary-foreground space-y-8">
            <div className="space-y-6 animate-fade-in-up">
              <div className="inline-flex items-center bg-primary/20 text-primary-glow px-4 py-2 rounded-full text-sm font-medium">
                <Heart className="w-4 h-4 mr-2" />
                Aim To Bring Families Together 
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight drop-shadow-xl text-white">
                {heroContent.heading}
              </h1>
              <p className="text-2xl font-semibold text-white animate-delay-200 drop-shadow-xl" style={{textShadow: '0 2px 16px rgba(0,0,0,0.5)'}}>
                {heroContent.subheading}
              </p>
              
              <p className="text-xl lg:text-2xl opacity-90 leading-relaxed max-w-2xl">
                {heroContent.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-200">
              <Button size="lg" className="btn-hero text-lg px-8 py-4" asChild>
                <Link to="/report-missing">
                  Report Missing Child
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-4 bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20" 
                asChild
              >
                <Link to="/search">Search Database</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 animate-fade-in-up animate-delay-400">
              {heroContent.stats.map((stat) => (
                <div className="text-center" key={stat.label}>
                  <div className="text-3xl font-bold text-primary-glow">{stat.value}</div>
                  <div className="text-sm opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Action Cards */}
          <div className="space-y-6 animate-slide-in-right animate-delay-600">
            <h2 className="text-2xl font-bold text-primary-foreground mb-6">Quick Actions</h2>
            
            <InteractiveCard 
              glowEffect 
              className="bg-card/90 backdrop-blur-sm border-primary/20"
            >
              <Link to="/report-missing" className="block">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-card-foreground">Report Missing Child</h3>
                    <p className="text-muted-foreground">File a missing person report with photos and details</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-muted-foreground" />
                </div>
              </Link>
            </InteractiveCard>

            <InteractiveCard 
              glowEffect 
              className="bg-card/90 backdrop-blur-sm border-primary/20"
            >
              <Link to="/report-found" className="block">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-success to-success/80 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-success-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-card-foreground">Report Found Child</h3>
                    <p className="text-muted-foreground">Help a child get home safely by reporting a found child</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-muted-foreground" />
                </div>
              </Link>
            </InteractiveCard>

            <InteractiveCard 
              glowEffect 
              className="bg-card/90 backdrop-blur-sm border-primary/20"
            >
              <Link to="/search" className="block">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-accent to-accent/80 rounded-lg flex items-center justify-center">
                    <Search className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-card-foreground">Search Database</h3>
                    <p className="text-muted-foreground">Search our database of missing and found children</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-muted-foreground" />
                </div>
              </Link>
            </InteractiveCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;