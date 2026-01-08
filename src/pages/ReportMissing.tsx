import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InteractiveCard } from '@/components/ui/card-interactive';
import { LayoutWrapper } from '@/components/ui/layout-wrapper';
import { Upload, User, MapPin, Calendar, Phone, AlertCircle, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ReportMissing = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    childName: '',
    age: '',
    gender: '',
    lastSeenLocation: '',
    lastSeenDate: '',
    description: '',
    clothingDescription: '',
    reporterName: '',
    reporterPhone: '',
    reporterEmail: '',
    reporterRelation: '',
    photo: null as File | null
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    toast({
      title: "Report Submitted Successfully",
      description: "We have received your missing child report. Our team will begin the search immediately.",
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });
    }
  };

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-gradient-subtle py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center bg-destructive/10 text-destructive px-4 py-2 rounded-full text-sm font-medium">
            <AlertCircle className="w-4 h-4 mr-2" />
            Report Missing Child - Urgent
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground">
            Report a Missing Child
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Time is critical. Please provide as much detail as possible to help us find your child quickly.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-warm">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <User className="w-6 h-6 mr-3 text-primary" />
                  Child Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Photo Upload */}
                  <div className="space-y-2">
                    <Label htmlFor="photo">Recent Photo of Child *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                      <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground mb-4">
                        Upload a clear, recent photo of the missing child
                      </p>
                      <input
                        type="file"
                        id="photo"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <Button type="button" variant="outline" onClick={() => document.getElementById('photo')?.click()}>
                        Choose Photo
                      </Button>
                      {formData.photo && (
                        <p className="text-sm text-success mt-2">
                          Photo uploaded: {formData.photo.name}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Basic Information */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="childName">Child's Full Name *</Label>
                      <Input
                        id="childName"
                        value={formData.childName}
                        onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                        placeholder="Enter child's full name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="age">Age *</Label>
                      <Input
                        id="age"
                        type="number"
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        placeholder="Age in years"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Location and Date */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="lastSeenLocation">Last Seen Location *</Label>
                      <Input
                        id="lastSeenLocation"
                        value={formData.lastSeenLocation}
                        onChange={(e) => setFormData({ ...formData, lastSeenLocation: e.target.value })}
                        placeholder="Address or landmark"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastSeenDate">Last Seen Date *</Label>
                      <Input
                        id="lastSeenDate"
                        type="datetime-local"
                        value={formData.lastSeenDate}
                        onChange={(e) => setFormData({ ...formData, lastSeenDate: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Physical Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Height, weight, hair color, eye color, distinguishing marks..."
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="clothingDescription">Clothing Description</Label>
                    <Textarea
                      id="clothingDescription"
                      value={formData.clothingDescription}
                      onChange={(e) => setFormData({ ...formData, clothingDescription: e.target.value })}
                      placeholder="What was the child wearing when last seen?"
                      rows={3}
                    />
                  </div>

                  {/* Reporter Information */}
                  <div className="border-t pt-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                      <Phone className="w-5 h-5 mr-2 text-primary" />
                      Your Contact Information
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="reporterName">Your Full Name *</Label>
                        <Input
                          id="reporterName"
                          value={formData.reporterName}
                          onChange={(e) => setFormData({ ...formData, reporterName: e.target.value })}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reporterRelation">Relationship to Child *</Label>
                        <Select onValueChange={(value) => setFormData({ ...formData, reporterRelation: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select relationship" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="parent">Parent</SelectItem>
                            <SelectItem value="guardian">Guardian</SelectItem>
                            <SelectItem value="relative">Relative</SelectItem>
                            <SelectItem value="friend">Family Friend</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="reporterPhone">Phone Number *</Label>
                        <Input
                          id="reporterPhone"
                          type="tel"
                          value={formData.reporterPhone}
                          onChange={(e) => setFormData({ ...formData, reporterPhone: e.target.value })}
                          placeholder="Your phone number"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reporterEmail">Email Address</Label>
                        <Input
                          id="reporterEmail"
                          type="email"
                          value={formData.reporterEmail}
                          onChange={(e) => setFormData({ ...formData, reporterEmail: e.target.value })}
                          placeholder="Your email address"
                        />
                      </div>
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full btn-hero text-lg py-4">
                    Submit Missing Child Report
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <InteractiveCard className="bg-destructive/10 border-destructive/20">
              <div className="space-y-4">
                <div className="flex items-center">
                  <AlertCircle className="w-6 h-6 text-destructive mr-3" />
                  <h3 className="text-lg font-semibold text-destructive">Emergency Contacts</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium">Police Emergency</p>
                    <p className="text-muted-foreground">Call 911 immediately</p>
                  </div>
                  <div>
                    <p className="font-medium">National Hotline</p>
                    <p className="text-muted-foreground">1-800-THE-LOST</p>
                  </div>
                  <div>
                    <p className="font-medium">Local Support</p>
                    <p className="text-muted-foreground">1-800-MISSING</p>
                  </div>
                </div>
              </div>
            </InteractiveCard>

            <InteractiveCard>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <Heart className="w-5 h-5 text-primary mr-2" />
                  What Happens Next?
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-bold mt-0.5">
                      1
                    </div>
                    <p>Your report is immediately distributed to law enforcement agencies</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-bold mt-0.5">
                      2
                    </div>
                    <p>AI matching begins searching our database for potential matches</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-bold mt-0.5">
                      3
                    </div>
                    <p>Community volunteers and NGOs are notified in your area</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-bold mt-0.5">
                      4
                    </div>
                    <p>You'll receive updates via phone, email, and our platform</p>
                  </div>
                </div>
              </div>
            </InteractiveCard>

            <InteractiveCard className="bg-success/10 border-success/20">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-success">Tips for Better Results</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Upload the most recent, clear photo available</li>
                  <li>• Provide exact location and time details</li>
                  <li>• Include distinctive physical features</li>
                  <li>• Keep your contact information updated</li>
                  <li>• Report to local police simultaneously</li>
                </ul>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </div>
      </div>
    </LayoutWrapper>
  );
};

export default ReportMissing;