import { useState } from 'react';
import { LayoutWrapper } from '@/components/ui/layout-wrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InteractiveCard } from '@/components/ui/card-interactive';
import { Upload, Shield, MapPin, Calendar, Phone, CheckCircle, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ReportFound = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    foundLocation: '',
    foundDate: '',
    foundTime: '',
    childCondition: '',
    estimatedAge: '',
    gender: '',
    description: '',
    clothingDescription: '',
    reporterName: '',
    reporterPhone: '',
    reporterEmail: '',
    currentLocation: '',
    photo: null as File | null
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Found Child Report Submitted",
      description: "Thank you for helping! We're matching this child with our missing persons database.",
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
          <div className="inline-flex items-center bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium">
            <Shield className="w-4 h-4 mr-2" />
            Report Found Child - Help Reunite Families
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground">
            Report a Found Child
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Help us reunite this child with their family. Your quick action can make all the difference.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-warm">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Shield className="w-6 h-6 mr-3 text-success" />
                  Found Child Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Photo Upload */}
                  <div className="space-y-2">
                    <Label htmlFor="photo">Photo of Found Child *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-success transition-colors">
                      <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground mb-4">
                        Upload a clear photo of the child you found (with their consent if possible)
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

                  {/* Location and Time */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="foundLocation">Where Was Child Found? *</Label>
                      <Input
                        id="foundLocation"
                        value={formData.foundLocation}
                        onChange={(e) => setFormData({ ...formData, foundLocation: e.target.value })}
                        placeholder="Exact address or landmark"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currentLocation">Current Safe Location *</Label>
                      <Input
                        id="currentLocation"
                        value={formData.currentLocation}
                        onChange={(e) => setFormData({ ...formData, currentLocation: e.target.value })}
                        placeholder="Where is the child now?"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="foundDate">Date Found *</Label>
                      <Input
                        id="foundDate"
                        type="date"
                        value={formData.foundDate}
                        onChange={(e) => setFormData({ ...formData, foundDate: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="foundTime">Time Found *</Label>
                      <Input
                        id="foundTime"
                        type="time"
                        value={formData.foundTime}
                        onChange={(e) => setFormData({ ...formData, foundTime: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* Child Details */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="estimatedAge">Estimated Age *</Label>
                      <Input
                        id="estimatedAge"
                        type="number"
                        value={formData.estimatedAge}
                        onChange={(e) => setFormData({ ...formData, estimatedAge: e.target.value })}
                        placeholder="Age in years"
                        required
                      />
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
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="childCondition">Child's Current Condition *</Label>
                    <Select onValueChange={(value) => setFormData({ ...formData, childCondition: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="good">Good - Healthy and alert</SelectItem>
                        <SelectItem value="tired">Tired but unharmed</SelectItem>
                        <SelectItem value="distressed">Distressed or scared</SelectItem>
                        <SelectItem value="injured">Injured - needs medical attention</SelectItem>
                        <SelectItem value="critical">Critical - immediate medical help needed</SelectItem>
                      </SelectContent>
                    </Select>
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
                    <Label htmlFor="clothingDescription">Current Clothing Description</Label>
                    <Textarea
                      id="clothingDescription"
                      value={formData.clothingDescription}
                      onChange={(e) => setFormData({ ...formData, clothingDescription: e.target.value })}
                      placeholder="What is the child currently wearing?"
                      rows={3}
                    />
                  </div>

                  {/* Reporter Information */}
                  <div className="border-t pt-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                      <Phone className="w-5 h-5 mr-2 text-success" />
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
                    </div>

                    <div className="space-y-2 mt-4">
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

                  <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-success to-success/80 hover:from-success/90 hover:to-success/70 text-success-foreground text-lg py-4">
                    Submit Found Child Report
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <InteractiveCard className="bg-success/10 border-success/20">
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-success mr-3" />
                  <h3 className="text-lg font-semibold text-success">Immediate Actions</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium">✓ Keep the child safe</p>
                    <p className="text-muted-foreground">Ensure they're in a secure location</p>
                  </div>
                  <div>
                    <p className="font-medium">✓ Contact authorities</p>
                    <p className="text-muted-foreground">Call 911 or local police immediately</p>
                  </div>
                  <div>
                    <p className="font-medium">✓ Stay with them</p>
                    <p className="text-muted-foreground">Don't leave the child alone</p>
                  </div>
                </div>
              </div>
            </InteractiveCard>

            <InteractiveCard>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <Heart className="w-5 h-5 text-primary mr-2" />
                  Matching Process
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center text-xs text-success-foreground font-bold mt-0.5">1</div>
                    <p>AI matching with missing children database</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center text-xs text-success-foreground font-bold mt-0.5">2</div>
                    <p>Law enforcement is notified of matches</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center text-xs text-success-foreground font-bold mt-0.5">3</div>
                    <p>Safe reunion process begins</p>
                  </div>
                </div>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </div>
      </div>
    </LayoutWrapper>
  );
};

export default ReportFound;