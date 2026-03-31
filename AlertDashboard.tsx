import { useState } from 'react';
import { MissingChild } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { 
  AlertCircle, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  User, 
  Clock,
  Search,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface AlertDashboardProps {
  alerts: MissingChild[];
  onUpdateStatus?: (id: string, status: MissingChild['status']) => void;
}

export function AlertDashboard({ alerts, onUpdateStatus }: AlertDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAlerts = alerts.filter(alert => 
    alert.childName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    alert.lastSeenLocation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeAlerts = filteredAlerts.filter(a => a.status === 'active');
  const foundAlerts = filteredAlerts.filter(a => a.status === 'found');
  const resolvedAlerts = filteredAlerts.filter(a => a.status === 'resolved');

  const getStatusColor = (status: MissingChild['status']) => {
    switch (status) {
      case 'active':
        return 'bg-red-500';
      case 'found':
        return 'bg-green-500';
      case 'resolved':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const AlertCard = ({ alert }: { alert: MissingChild }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Photo */}
          <div className="flex-shrink-0">
            {alert.photoUrl ? (
              <ImageWithFallback
                src={alert.photoUrl}
                alt={alert.childName}
                className="w-32 h-32 object-cover rounded-lg"
              />
            ) : (
              <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                <User className="w-16 h-16 text-gray-400" />
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold">{alert.childName}</h3>
                <div className="flex gap-2 mt-1">
                  <Badge variant="outline">{alert.age} years old</Badge>
                  <Badge variant="outline" className="capitalize">{alert.gender}</Badge>
                  <Badge className={getStatusColor(alert.status)} variant="default">
                    {alert.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{alert.lastSeenLocation}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(alert.lastSeenDate)}</span>
                {alert.lastSeenTime && <span>at {alert.lastSeenTime}</span>}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Reported {formatDate(alert.reportedAt)}</span>
              </div>
            </div>

            {alert.description && (
              <p className="text-sm text-gray-600">
                <strong>Description:</strong> {alert.description}
              </p>
            )}

            {alert.clothing && (
              <p className="text-sm text-gray-600">
                <strong>Clothing:</strong> {alert.clothing}
              </p>
            )}

            <div className="pt-2 border-t">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    View Full Details
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Missing Child Details</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      {alert.photoUrl ? (
                        <ImageWithFallback
                          src={alert.photoUrl}
                          alt={alert.childName}
                          className="w-48 h-48 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                          <User className="w-24 h-24 text-gray-400" />
                        </div>
                      )}
                      <div className="flex-1 space-y-2">
                        <h3 className="text-2xl font-semibold">{alert.childName}</h3>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">{alert.age} years old</Badge>
                          <Badge variant="outline" className="capitalize">{alert.gender}</Badge>
                          <Badge className={getStatusColor(alert.status)}>
                            {alert.status.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold mb-1">Last Seen Location</h4>
                        <p className="text-gray-600">{alert.lastSeenLocation}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-1">Last Seen Date</h4>
                          <p className="text-gray-600">{formatDate(alert.lastSeenDate)}</p>
                        </div>
                        {alert.lastSeenTime && (
                          <div>
                            <h4 className="font-semibold mb-1">Last Seen Time</h4>
                            <p className="text-gray-600">{alert.lastSeenTime}</p>
                          </div>
                        )}
                      </div>
                      {alert.description && (
                        <div>
                          <h4 className="font-semibold mb-1">Physical Description</h4>
                          <p className="text-gray-600">{alert.description}</p>
                        </div>
                      )}
                      {alert.clothing && (
                        <div>
                          <h4 className="font-semibold mb-1">Clothing</h4>
                          <p className="text-gray-600">{alert.clothing}</p>
                        </div>
                      )}
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2">Contact Information</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-500" />
                          <span>{alert.parentName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <a href={`tel:${alert.parentPhone}`} className="text-blue-600 hover:underline">
                            {alert.parentPhone}
                          </a>
                        </div>
                        {alert.parentEmail && (
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-gray-500" />
                            <a href={`mailto:${alert.parentEmail}`} className="text-blue-600 hover:underline">
                              {alert.parentEmail}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">
                      <p className="text-amber-800">
                        <strong>If you have information about this child:</strong> Please contact the parent/guardian 
                        immediately or call your local authorities. Do not approach or attempt to apprehend anyone.
                      </p>
                    </div>

                    {onUpdateStatus && alert.status === 'active' && (
                      <div className="flex gap-2 pt-2">
                        <Button 
                          onClick={() => onUpdateStatus(alert.id, 'found')}
                          className="flex-1"
                          variant="default"
                        >
                          Mark as Found
                        </Button>
                        <Button 
                          onClick={() => onUpdateStatus(alert.id, 'resolved')}
                          className="flex-1"
                          variant="outline"
                        >
                          Mark as Resolved
                        </Button>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-red-600" />
            Missing Children Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Tabs defaultValue="active" className="w-full">
            <TabsList className="grid w-full md:w-auto grid-cols-3 md:inline-flex">
              <TabsTrigger value="active">
                Active ({activeAlerts.length})
              </TabsTrigger>
              <TabsTrigger value="found">
                Found ({foundAlerts.length})
              </TabsTrigger>
              <TabsTrigger value="resolved">
                Resolved ({resolvedAlerts.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4 mt-6">
              {activeAlerts.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No active alerts
                </div>
              ) : (
                activeAlerts.map(alert => (
                  <AlertCard key={alert.id} alert={alert} />
                ))
              )}
            </TabsContent>

            <TabsContent value="found" className="space-y-4 mt-6">
              {foundAlerts.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No children marked as found
                </div>
              ) : (
                foundAlerts.map(alert => (
                  <AlertCard key={alert.id} alert={alert} />
                ))
              )}
            </TabsContent>

            <TabsContent value="resolved" className="space-y-4 mt-6">
              {resolvedAlerts.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No resolved cases
                </div>
              ) : (
                resolvedAlerts.map(alert => (
                  <AlertCard key={alert.id} alert={alert} />
                ))
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
