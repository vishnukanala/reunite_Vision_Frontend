import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { InteractiveCard } from '@/components/ui/card-interactive';
import { LayoutWrapper } from '@/components/ui/layout-wrapper';
import { Award, Clock, Heart, Shield, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [
    {
      name: 'G SHASHI PRANAY',
      role: 'Backend Developer & System Architect',
      image: '/lovable-uploads/6326cbd1-ecc3-41be-a851-b22b5be5ca58.png',
      bio: ''
    },
    {
      name: 'A SATVIK REDDY',
      role: 'Deployment & Maintainance',
      image: '/lovable-uploads/6326cbd1-ecc3-41be-a851-b22b5be5ca58.png',
      bio: ''
    },
    {
      name: 'K VISHNU VARDHAN',
      role: 'Frontend Developer & UI/UX Designer',
      image: '/lovable-uploads/6326cbd1-ecc3-41be-a851-b22b5be5ca58.png',
      bio: ''
    }
  ];

  const achievements = [
    { number: '-', label: 'Children Reunited', icon: Heart },
    { number: '-', label: 'Partner Organizations', icon: Users },
    { number: '-', label: 'Success Rate', icon: Target },
    { number: '24/7', label: 'Support Available', icon: Clock },
  ];

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl lg:text-7xl font-bold">Our Mission</h1>
            <p className="text-xl lg:text-2xl opacity-90 leading-relaxed">
              To leverage technology and community power to reunite missing children with their families, 
              ensuring no child is forgotten and every family has hope.
            </p>
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90" asChild>
              <Link to="/volunteer">Join Our Mission</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-foreground">What is Reunite Vision?</h2>
              <p className="text-xl text-muted-foreground">How REUNITE VISION came to be</p>
            </div>

            <Card className="shadow-warm">
              <CardContent className="p-8 lg:p-12">
              <div className="prose prose-lg max-w-none">
  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
    REUNITE VISION is driven by a commitment to ensure every child can return home safely. 
    Our mission is to harness the power of advanced technology and compassionate communities 
    to make missing children a thing of the past.
  </p>
  
  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
    We believe that by integrating cutting-edge AI, real-time data sharing, and seamless collaboration 
    between families, authorities, and volunteers, we can transform the way missing child cases are handled, 
    reducing response times and increasing successful reunions.
  </p>
  
  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
    REUNITE VISION is more than just a platform — it is a movement to build safer communities. 
    We strive to empower families with tools, support, and hope when they need it most.
  </p>
  
  <p className="text-lg text-muted-foreground leading-relaxed">
    Together, we are shaping a world where every child is protected, and every family finds peace of mind. 
    Join us in our mission to reunite families and create a future where no child goes missing unnoticed.
  </p>
</div>

              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-foreground">Our Values</h2>
            <p className="text-xl text-muted-foreground">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <InteractiveCard glowEffect>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Compassion</h3>
                <p className="text-muted-foreground">
                  Every interaction is guided by empathy and understanding for families in crisis.
                </p>
              </div>
            </InteractiveCard>

            <InteractiveCard glowEffect>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-success to-success/80 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-success-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Security</h3>
                <p className="text-muted-foreground">
                  We protect sensitive information with the highest security standards and protocols.
                </p>
              </div>
            </InteractiveCard>

            <InteractiveCard glowEffect>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-accent to-accent/80 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Collaboration</h3>
                <p className="text-muted-foreground">
                  We believe in the power of community and work together with all stakeholders.
                </p>
              </div>
            </InteractiveCard>

            <InteractiveCard glowEffect>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-warning to-warning/80 rounded-full flex items-center justify-center mx-auto">
                  <Target className="w-8 h-8 text-warning-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Excellence</h3>
                <p className="text-muted-foreground">
                  We strive for perfection in everything we do because every second counts.
                </p>
              </div>
            </InteractiveCard>

            <InteractiveCard glowEffect>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-primary-glow to-accent rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Innovation</h3>
                <p className="text-muted-foreground">
                  We continuously push the boundaries of technology to serve families better.
                </p>
              </div>
            </InteractiveCard>

            <InteractiveCard glowEffect>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-success to-primary rounded-full flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Urgency</h3>
                <p className="text-muted-foreground">
                  We understand that time is critical and act with appropriate speed and priority.
                </p>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-foreground">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground">Dedicated professionals working to reunite families</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <InteractiveCard key={member.name} glowEffect>
                <div className="text-center space-y-4">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{member.name}</h3>
                    <p className="text-primary font-medium">{member.role}</p>
                  </div>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold">Our Impact</h2>
            <p className="text-xl opacity-90">Making a difference, one family at a time</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <div key={achievement.label} className="text-center space-y-4">
                  <Icon className="w-12 h-12 mx-auto text-primary-glow" />
                  <div className="text-4xl lg:text-5xl font-bold">{achievement.number}</div>
                  <div className="text-lg opacity-90">{achievement.label}</div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-16">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90" asChild>
              <Link to="/report-missing">Help Us Grow These Numbers</Link>
            </Button>
          </div>
        </div>
      </section>
      </div>
    </LayoutWrapper>
  );
};

export default About;