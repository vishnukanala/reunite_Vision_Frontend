import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InteractiveCard } from '@/components/ui/card-interactive';
import { Input } from '@/components/ui/input';
import { LayoutWrapper } from '@/components/ui/layout-wrapper';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuthContext } from '@/contexts/AuthContext';
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  Clock,
  Download,
  Eye,
  Filter,
  MapPin,
  Phone,
  Search,
  Shield,
  TrendingUp,
  Users
} from 'lucide-react';
import { useState } from 'react';

const Admin = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuthContext();

  if (user?.role === 'user') {
    return (
      <LayoutWrapper>
        <div className="min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-3xl font-bold mb-4">User Dashboard</h1>
          <p className="text-lg text-muted-foreground">Welcome! Here you can view your submitted reports and their status.</p>
          {/* TODO: Add user-specific content here */}
        </div>
      </LayoutWrapper>
    );
  }

  // Mock data for admin dashboard
  const stats = [
    { label: 'Total Reports', value: '-', change: '+12%', icon: Users, color: 'from-primary to-primary-glow' },
    { label: 'Active Cases', value: '-', change: '-8%', icon: AlertCircle, color: 'from-warning to-warning/80' },
    { label: 'Resolved Cases', value: '-', change: '+15%', icon: CheckCircle, color: 'from-success to-success/80' },
    { label: 'Avg Response Time', value: '-', change: '-23%', icon: Clock, color: 'from-accent to-accent/80' },
  ];

  const recentReports = [
    {
      id: 'MS-2024-001',
      type: 'missing',
      childName: 'Emma Johnson',
      age: 8,
      location: 'Los Angeles, CA',
      reportedDate: '2024-01-20',
      status: 'active',
      priority: 'high',
      assignedTo: 'Officer Martinez'
    },
    {
      id: 'FD-2024-002',
      type: 'found',
      childName: 'Michael Chen',
      age: 6,
      location: 'San Francisco, CA',
      reportedDate: '2024-01-19',
      status: 'matching',
      priority: 'medium',
      assignedTo: 'Officer Williams'
    },
    {
      id: 'MS-2024-003',
      type: 'missing',
      childName: 'Sofia Rodriguez',
      age: 12,
      location: 'Phoenix, AZ',
      reportedDate: '2024-01-18',
      status: 'resolved',
      priority: 'high',
      assignedTo: 'Officer Johnson'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'destructive';
      case 'matching': return 'default';
      case 'resolved': return 'default';
      default: return 'secondary';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'active': return 'bg-destructive';
      case 'matching': return 'bg-warning';
      case 'resolved': return 'bg-success';
      default: return 'bg-secondary';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-gradient-subtle py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage cases and monitor system performance</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Button className="btn-hero" size="sm">
              <AlertCircle className="w-4 h-4 mr-2" />
              Emergency Console
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <InteractiveCard key={stat.label} glowEffect>
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <div className="flex items-center space-x-2">
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        stat.change.startsWith('+') ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                </div>
              </InteractiveCard>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters and Search */}
            <Card className="shadow-warm">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Case Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search by case ID, name, or location..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={filter} onValueChange={setFilter}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Cases</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="matching">Matching</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Cases Table */}
                <div className="space-y-4">
                  {recentReports.map((report) => (
                    <InteractiveCard key={report.id} className="border-l-4 border-l-primary">
                      <div className="space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-between space-y-2 md:space-y-0">
                          <div className="flex items-center space-x-4">
                            <div>
                              <h3 className="font-semibold text-lg">{report.childName}</h3>
                              <p className="text-sm text-muted-foreground">Case ID: {report.id}</p>
                            </div>
                            <div className="flex space-x-2">
                              <Badge variant={getStatusColor(report.status)} className={getStatusBg(report.status)}>
                                {report.status}
                              </Badge>
                              <Badge variant={getPriorityColor(report.priority)}>
                                {report.priority} priority
                              </Badge>
                              <Badge variant="outline">
                                {report.type === 'missing' ? 'Missing' : 'Found'}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-2" />
                              View
                            </Button>
                            <Button size="sm" className="bg-success text-success-foreground hover:bg-success/90">
                              <Phone className="w-4 h-4 mr-2" />
                              Contact
                            </Button>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center text-muted-foreground">
                            <Calendar className="w-4 h-4 mr-2" />
                            Age: {report.age} years
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <MapPin className="w-4 h-4 mr-2" />
                            {report.location}
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Shield className="w-4 h-4 mr-2" />
                            {report.assignedTo}
                          </div>
                        </div>

                        <div className="text-xs text-muted-foreground">
                          Reported: {new Date(report.reportedDate).toLocaleDateString()}
                        </div>
                      </div>
                    </InteractiveCard>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <InteractiveCard className="bg-primary/10 border-primary/20">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-primary">Quick Actions</h3>
                <div className="space-y-2">
                  <Button className="w-full justify-start" variant="ghost">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Create Alert
                  </Button>
                  <Button className="w-full justify-start" variant="ghost">
                    <Users className="w-4 h-4 mr-2" />
                    Assign Case
                  </Button>
                  <Button className="w-full justify-start" variant="ghost">
                    <Download className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button className="w-full justify-start" variant="ghost">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              </div>
            </InteractiveCard>

            {/* System Status */}
            <InteractiveCard>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">System Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">AI Matching</span>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-success rounded-full mr-2"></div>
                      <span className="text-sm text-success">Online</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Database</span>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-success rounded-full mr-2"></div>
                      <span className="text-sm text-success">Online</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Alert System</span>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-warning rounded-full mr-2"></div>
                      <span className="text-sm text-warning">Maintenance</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">API Services</span>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-success rounded-full mr-2"></div>
                      <span className="text-sm text-success">Online</span>
                    </div>
                  </div>
                </div>
              </div>
            </InteractiveCard>

            {/* Recent Activity */}
            <InteractiveCard>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Recent Activity</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                    <div>
                      <p>New match found for Case MS-2024-001</p>
                      <p className="text-muted-foreground text-xs">2 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <p>Case FD-2024-002 assigned to Officer Williams</p>
                      <p className="text-muted-foreground text-xs">15 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-warning rounded-full mt-2"></div>
                    <div>
                      <p>System maintenance scheduled for tonight</p>
                      <p className="text-muted-foreground text-xs">1 hour ago</p>
                    </div>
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

export default Admin;