import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InteractiveCard } from '@/components/ui/card-interactive';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LayoutWrapper } from '@/components/ui/layout-wrapper';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle, Clock, Heart, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: '',
    message: '',
    urgent: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent Successfully",
      description: "We've received your message and will respond within 24 hours.",
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      category: '',
      message: '',
      urgent: false
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Emergency Hotline',
      detail: '1-800-MISSING',
      description: 'Available 24/7 for urgent cases',
      color: 'from-destructive to-destructive/80'
    },
    {
      icon: Phone,
      title: 'General Support',
      detail: '1-800-REUNITE',
      description: 'Monday - Friday, 8 AM - 8 PM EST',
      color: 'from-primary to-primary-glow'
    },
    {
      icon: Mail,
      title: 'Email Support',
      detail: 'help@reunitevision.org',
      description: 'Response within 24 hours',
      color: 'from-accent to-accent/80'
    },
    {
      icon: MapPin,
      title: 'Headquarters',
      detail: '123 Hope Street, New York, NY 10001',
      description: 'Visit by appointment only',
      color: 'from-success to-success/80'
    }
  ];

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-gradient-subtle py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <MessageSquare className="w-4 h-4 mr-2" />
            We're Here to Help
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have questions, need support, or want to get involved? We're here 24/7 to help families and communities.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-warm bg-card/90 border border-border text-white">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <MessageSquare className="w-6 h-6 mr-3 text-primary" />
                  Send us a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Your phone number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select onValueChange={(value) => setFormData({ ...formData, category: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="missing-report">Missing Child Report</SelectItem>
                          <SelectItem value="found-report">Found Child Report</SelectItem>
                          <SelectItem value="technical-support">Technical Support</SelectItem>
                          <SelectItem value="volunteer">Volunteer Inquiry</SelectItem>
                          <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                          <SelectItem value="media">Media Inquiry</SelectItem>
                          <SelectItem value="feedback">Feedback</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Brief description of your inquiry"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please provide as much detail as possible..."
                      rows={6}
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="urgent"
                      checked={formData.urgent}
                      onChange={(e) => setFormData({ ...formData, urgent: e.target.checked })}
                      className="rounded border-border"
                    />
                    <Label htmlFor="urgent" className="text-sm">
                      This is an urgent matter requiring immediate attention
                    </Label>
                  </div>

                  <Button type="submit" size="lg" className="w-full btn-hero text-lg py-4">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Emergency Notice */}
            <InteractiveCard className="bg-destructive/10 border-destructive/20 drop-shadow-lg text-white">
              <div className="space-y-4">
                <div className="flex items-center">
                  <AlertCircle className="w-6 h-6 text-destructive mr-3" />
                  <h3 className="text-lg font-semibold text-destructive">Emergency?</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  If a child is missing or in immediate danger, call 911 first, then contact our emergency hotline.
                </p>
                <Button className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  Call 911 Now
                </Button>
              </div>
            </InteractiveCard>

            {/* Contact Methods */}
            <div className="space-y-4">
              {contactInfo.map((contact) => {
                const Icon = contact.icon;
                return (
                  <InteractiveCard key={contact.title} glowEffect className="drop-shadow-lg text-white">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${contact.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-card-foreground">{contact.title}</h3>
                        <p className="text-primary font-medium">{contact.detail}</p>
                        <p className="text-sm text-muted-foreground">{contact.description}</p>
                      </div>
                    </div>
                  </InteractiveCard>
                );
              })}
            </div>

            {/* Operating Hours */}
            <InteractiveCard className="drop-shadow-lg text-white">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <Clock className="w-5 h-5 text-primary mr-2" />
                  Operating Hours
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Emergency Hotline</span>
                    <span className="text-success font-medium">24/7</span>
                  </div>
                  <div className="flex justify-between">
                    <span>General Support</span>
                    <span>8 AM - 8 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Email Support</span>
                    <span>Within 24 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Office Visits</span>
                    <span>By appointment</span>
                  </div>
                </div>
              </div>
            </InteractiveCard>

            {/* Additional Resources */}
            <InteractiveCard className="bg-success/10 border-success/20 drop-shadow-lg text-white">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-success flex items-center">
                  <Heart className="w-5 h-5 mr-2" />
                  Additional Resources
                </h3>
                <div className="space-y-2">
                  <a href="/faq" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    → Frequently Asked Questions
                  </a>
                  <a href="/help" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    → Help Center & Guides
                  </a>
                  <a href="/safety-tips" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    → Child Safety Tips
                  </a>
                  <a href="/volunteer" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    → Volunteer Opportunities
                  </a>
                </div>
              </div>
            </InteractiveCard>
          </div>
        </div>

        {/* Location Map Placeholder */}
        <div className="mt-16">
          <Card className="shadow-warm bg-card/90 border border-border text-white">
            <CardHeader>
              <CardTitle>Our Location</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-12 h-12 mx-auto mb-4" />
                  <p>Interactive map would be displayed here</p>
                  <p className="text-sm">123 Hope Street, New York, NY 10001</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
    </LayoutWrapper>
  );
};

export default Contact;