import { useState } from 'react';
import { LayoutWrapper } from '@/components/ui/layout-wrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InteractiveCard } from '@/components/ui/card-interactive';
import { Badge } from '@/components/ui/badge';
import { Upload, Search as SearchIcon, Filter, Calendar, MapPin, Eye, Phone } from 'lucide-react';

const Search = () => {
  const [searchMode, setSearchMode] = useState<'photo' | 'text'>('photo');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock search results
  const mockResults = [
    {
      id: '1',
      name: 'Sarah Johnson',
      age: 8,
      location: 'Los Angeles, CA',
      dateReported: '2024-01-15',
      similarity: '94%',
      status: 'missing',
      description: 'Brown hair, brown eyes, 4 feet tall',
      image: '/lovable-uploads/6326cbd1-ecc3-41be-a851-b22b5be5ca58.png'
    },
    {
      id: '2',
      name: 'Michael Chen',
      age: 10,
      location: 'San Francisco, CA',
      dateReported: '2024-01-12',
      similarity: '87%',
      status: 'missing',
      description: 'Black hair, dark eyes, wearing blue jacket',
      image: '/lovable-uploads/6326cbd1-ecc3-41be-a851-b22b5be5ca58.png'
    },
    {
      id: '3',
      name: 'Emma Rodriguez',
      age: 6,
      location: 'Phoenix, AZ',
      dateReported: '2024-01-10',
      similarity: '82%',
      status: 'found',
      description: 'Blonde hair, blue eyes, small birthmark on left cheek',
      image: '/lovable-uploads/6326cbd1-ecc3-41be-a851-b22b5be5ca58.png'
    }
  ];

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setSearchResults(mockResults);
      setIsSearching(false);
    }, 2000);
  };

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-gradient-subtle py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center bg-accent/10 text-accent-foreground px-4 py-2 rounded-full text-sm font-medium">
            <SearchIcon className="w-4 h-4 mr-2" />
            Advanced Search System
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground">
            Search Our Database
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Use our AI-powered search to find matches in our comprehensive database of missing and found children.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Search Interface */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search Mode Selection */}
            <Card className="shadow-warm">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <SearchIcon className="w-6 h-6 mr-3 text-accent" />
                  Search Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <Button
                    variant={searchMode === 'photo' ? 'default' : 'outline'}
                    className={`h-auto p-6 ${searchMode === 'photo' ? 'bg-gradient-primary' : ''}`}
                    onClick={() => setSearchMode('photo')}
                  >
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2" />
                      <div className="font-semibold">Photo Search</div>
                      <div className="text-sm opacity-80">Upload a photo for AI matching</div>
                    </div>
                  </Button>
                  <Button
                    variant={searchMode === 'text' ? 'default' : 'outline'}
                    className={`h-auto p-6 ${searchMode === 'text' ? 'bg-gradient-primary' : ''}`}
                    onClick={() => setSearchMode('text')}
                  >
                    <div className="text-center">
                      <Filter className="w-8 h-8 mx-auto mb-2" />
                      <div className="font-semibold">Filter Search</div>
                      <div className="text-sm opacity-80">Search by description and location</div>
                    </div>
                  </Button>
                </div>

                {/* Photo Search */}
                {searchMode === 'photo' && (
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent transition-colors">
                      <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground mb-4">
                        Upload a photo to search for similar faces in our database
                      </p>
                      <Button variant="outline">
                        Choose Photo
                      </Button>
                    </div>
                  </div>
                )}

                {/* Text Search */}
                {searchMode === 'text' && (
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="ageRange">Age Range</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select age range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0-5">0-5 years</SelectItem>
                            <SelectItem value="6-10">6-10 years</SelectItem>
                            <SelectItem value="11-15">11-15 years</SelectItem>
                            <SelectItem value="16-18">16-18 years</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="any">Any</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input id="location" placeholder="City, State or ZIP code" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dateRange">Date Range</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select date range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="last-week">Last week</SelectItem>
                          <SelectItem value="last-month">Last month</SelectItem>
                          <SelectItem value="last-year">Last year</SelectItem>
                          <SelectItem value="all">All time</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                <Button 
                  onClick={handleSearch} 
                  size="lg" 
                  className="w-full btn-hero mt-6"
                  disabled={isSearching}
                >
                  {isSearching ? 'Searching...' : 'Search Database'}
                </Button>
              </CardContent>
            </Card>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <Card className="shadow-warm">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Eye className="w-6 h-6 mr-3 text-primary" />
                      Search Results ({searchResults.length})
                    </span>
                    <Badge variant="secondary">{searchResults.length} matches found</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {searchResults.map((result) => (
                      <InteractiveCard key={result.id} glowEffect>
                        <div className="flex items-center space-x-4">
                          <img 
                            src={result.image} 
                            alt={result.name}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="text-lg font-semibold">{result.name}</h3>
                              <Badge 
                                variant={result.status === 'missing' ? 'destructive' : 'default'}
                                className={result.status === 'missing' ? '' : 'bg-success text-success-foreground'}
                              >
                                {result.status === 'missing' ? 'Missing' : 'Found'}
                              </Badge>
                            </div>
                            <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2" />
                                Age: {result.age} years
                              </div>
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 mr-2" />
                                {result.location}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">{result.description}</p>
                            <div className="flex items-center justify-between mt-3">
                              <div className="text-sm">
                                <span className="font-medium text-success">Match: {result.similarity}</span>
                                <span className="text-muted-foreground ml-2">• Reported: {new Date(result.dateReported).toLocaleDateString()}</span>
                              </div>
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  View Details
                                </Button>
                                <Button size="sm" className="bg-success text-success-foreground hover:bg-success/90">
                                  <Phone className="w-4 h-4 mr-2" />
                                  Contact
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </InteractiveCard>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <InteractiveCard className="bg-accent/10 border-accent/20">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-accent-foreground">Search Tips</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Use recent, clear photos for better results</li>
                  <li>• Try different angles if first search doesn't work</li>
                  <li>• Include approximate location for better filtering</li>
                  <li>• Check back regularly as new reports are added daily</li>
                </ul>
              </div>
            </InteractiveCard>

            <InteractiveCard>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">How Our AI Works</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-bold mt-0.5">
                      1
                    </div>
                    <p>Facial recognition analyzes key features</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-bold mt-0.5">
                      2
                    </div>
                    <p>AI compares against thousands of records</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-bold mt-0.5">
                      3
                    </div>
                    <p>Results ranked by similarity percentage</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-bold mt-0.5">
                      4
                    </div>
                    <p>Location and date filters refine matches</p>
                  </div>
                </div>
              </div>
            </InteractiveCard>

            <InteractiveCard className="bg-warning/10 border-warning/20">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-warning">Privacy & Security</h3>
                <p className="text-sm text-muted-foreground">
                  All searches are encrypted and logged for security. Personal information is only shared with verified law enforcement and family members.
                </p>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </div>
      </div>
    </LayoutWrapper>
  );
};

export default Search;