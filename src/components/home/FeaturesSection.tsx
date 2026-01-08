import { InteractiveCard } from '@/components/ui/card-interactive';
import { Brain, Camera, Clock, Globe, Shield, Users } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Matching',
      description: 'Advanced facial recognition and machine learning algorithms to match missing children with found reports.',
      color: 'from-primary to-primary-glow'
    },
    {
      icon: Camera,
      title: 'Photo Recognition',
      description: 'Upload photos and our system will search through thousands of records to find potential matches.',
      color: 'from-accent to-accent/80'
    },
    {
      icon: Globe,
      title: 'Real-time Alerts',
      description: 'Get instant notifications when potential matches are found in your area or nationwide.',
      color: 'from-success to-success/80'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'All data is encrypted and handled with the highest security standards to protect sensitive information.',
      color: 'from-warning to-warning/80'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock support team available to help families navigate the search process.',
      color: 'from-primary-glow to-accent'
    },
    {
      icon: Users,
      title: 'Community Network',
      description: 'Connect with volunteers, NGOs, and law enforcement agencies working together to find missing children.',
      color: 'from-success to-primary'
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
            How We Make a Difference
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our comprehensive platform combines cutting-edge technology with human compassion 
            to reunite families and bring missing children home safely.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <InteractiveCard 
                key={feature.title}
                glowEffect
                className={`h-full animate-fade-in-up animate-delay-${index * 200}`}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </InteractiveCard>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-card/50 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-border">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">-</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">-</div>
              <div className="text-muted-foreground">Children Reunited</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">-</div>
              <div className="text-muted-foreground">Partner Organizations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">24/7</div>
              <div className="text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;