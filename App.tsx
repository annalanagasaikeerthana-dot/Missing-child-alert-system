import { useState, useEffect } from 'react';
import { MissingChild, UserRole } from './types';
import { ReportMissingChild } from './components/ReportMissingChild';
import { AlertDashboard } from './components/AlertDashboard';
import { AuthorityDashboard } from './components/AuthorityDashboard';
import { LocationMap } from './components/LocationMap';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Button } from './components/ui/button';
import { Bell, FileText, AlertCircle, Map, Shield, Users } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import { storage } from './utils/storage';
import { toast } from 'sonner';
import '../styles/leaflet.css';

// Mock data for demonstration
const initialMockAlerts: MissingChild[] = [
  {
    id: '1',
    childName: 'Emma Johnson',
    age: 7,
    gender: 'female',
    lastSeenLocation: 'Central Park, New York City',
    lastSeenDate: '2026-02-21',
    lastSeenTime: '15:30',
    description: 'Brown hair, blue eyes, approximately 4 feet tall, wearing glasses',
    clothing: 'Pink jacket, blue jeans, white sneakers',
    parentName: 'Sarah Johnson',
    parentPhone: '+1 (555) 123-4567',
    parentEmail: 'sarah.j@email.com',
    photoUrl: '',
    reportedAt: '2026-02-21T16:00:00Z',
    status: 'active',
    latitude: 40.7829,
    longitude: -73.9654,
    priority: 'critical',
    caseNumber: 'MC-1708536000000-ABC123',
    lastUpdated: '2026-02-21T16:00:00Z',
  },
  {
    id: '2',
    childName: 'Michael Chen',
    age: 10,
    gender: 'male',
    lastSeenLocation: 'Riverside Mall, Shopping District',
    lastSeenDate: '2026-02-20',
    lastSeenTime: '18:45',
    description: 'Black hair, brown eyes, 4\'5" tall, wearing a red backpack',
    clothing: 'Blue hoodie with school logo, black pants, gray running shoes',
    parentName: 'David Chen',
    parentPhone: '+1 (555) 987-6543',
    parentEmail: 'dchen@email.com',
    photoUrl: '',
    reportedAt: '2026-02-20T19:15:00Z',
    status: 'active',
    latitude: 40.7580,
    longitude: -73.9855,
    priority: 'high',
    caseNumber: 'MC-1708449900000-XYZ789',
    lastUpdated: '2026-02-20T19:15:00Z',
  },
];

export default function App() {
  const [alerts, setAlerts] = useState<MissingChild[]>([]);
  const [userRole, setUserRole] = useState<UserRole>('public');
  const [selectedAlert, setSelectedAlert] = useState<MissingChild | null>(null);

  // Load alerts from localStorage on mount
  useEffect(() => {
    const savedAlerts = storage.getAlerts();
    if (savedAlerts.length > 0) {
      setAlerts(savedAlerts);
    } else {
      // Initialize with mock data if no saved data
      setAlerts(initialMockAlerts);
      storage.saveAlerts(initialMockAlerts);
    }
  }, []);

  // Save alerts to localStorage whenever they change
  useEffect(() => {
    if (alerts.length > 0) {
      storage.saveAlerts(alerts);
    }
  }, [alerts]);

  const handleNewReport = (newChild: MissingChild) => {
    setAlerts(prev => [newChild, ...prev]);
    toast.success('Missing child report submitted and saved to database');
  };

  const handleUpdateStatus = (id: string, status: MissingChild['status']) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === id
          ? { ...alert, status, lastUpdated: new Date().toISOString() }
          : alert
      )
    );
    toast.success(`Case status updated to ${status}`);
  };

  const handleUpdatePriority = (id: string, priority: MissingChild['priority']) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === id
          ? { ...alert, priority, lastUpdated: new Date().toISOString() }
          : alert
      )
    );
  };

  const handleAddNote = (id: string, note: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === id
          ? { ...alert, authorityNotes: note, lastUpdated: new Date().toISOString() }
          : alert
      )
    );
  };

  const handleMarkerClick = (alert: MissingChild) => {
    setSelectedAlert(alert);
    toast.info(`Selected: ${alert.childName}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster />

      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-red-600 p-2 rounded-lg">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Missing Child Alert System</h1>
                <p className="text-sm text-gray-600">Real-time alerts and reporting platform</p>
              </div>
            </div>

            {/* Role Selector */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">View as:</span>
              <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
                <Button
                  variant={userRole === 'public' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setUserRole('public')}
                >
                  <Users className="w-4 h-4 mr-1" />
                  Public
                </Button>
                <Button
                  variant={userRole === 'authority' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setUserRole('authority')}
                >
                  <Shield className="w-4 h-4 mr-1" />
                  Authority
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border-l-4 border-red-600 p-4 mb-6 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-800">Emergency Notice</h3>
              <p className="text-sm text-red-700 mt-1">
                If you have information about a missing child, please contact local authorities immediately.
                This platform is a supplementary tool and does not replace official law enforcement channels.
                Call 911 in case of emergency.
              </p>
            </div>
          </div>
        </div>

        {userRole === 'authority' ? (
          /* Authority View */
          <AuthorityDashboard
            alerts={alerts}
            onUpdateStatus={handleUpdateStatus}
            onUpdatePriority={handleUpdatePriority}
            onAddNote={handleAddNote}
          />
        ) : (
          /* Public View */
          <Tabs defaultValue="alerts" className="w-full">
            <TabsList className="grid w-full md:w-auto grid-cols-3">
              <TabsTrigger value="alerts" className="flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Active Alerts
              </TabsTrigger>
              <TabsTrigger value="map" className="flex items-center gap-2">
                <Map className="w-4 h-4" />
                Map View
              </TabsTrigger>
              <TabsTrigger value="report" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Report Missing Child
              </TabsTrigger>
            </TabsList>

            <TabsContent value="alerts" className="mt-6">
              <AlertDashboard alerts={alerts} onUpdateStatus={handleUpdateStatus} />
            </TabsContent>

            <TabsContent value="map" className="mt-6">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border shadow-sm">
                  <h2 className="text-lg font-semibold mb-2">Missing Children Locations</h2>
                  <p className="text-sm text-gray-600 mb-4">
                    Red markers indicate last known locations of missing children. Click on a marker for details.
                  </p>
                </div>
                <div className="h-[600px] rounded-lg overflow-hidden shadow-lg">
                  <LocationMap
                    alerts={alerts.filter(a => a.status === 'active')}
                    selectedAlert={selectedAlert}
                    onMarkerClick={handleMarkerClick}
                    zoom={11}
                  />
                </div>
                {selectedAlert && (
                  <div className="bg-white p-6 rounded-lg border shadow-sm">
                    <h3 className="font-semibold text-lg mb-2">Selected Case: {selectedAlert.childName}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <strong>Age:</strong> {selectedAlert.age} years
                      </div>
                      <div>
                        <strong>Gender:</strong> {selectedAlert.gender}
                      </div>
                      <div>
                        <strong>Last Seen:</strong> {selectedAlert.lastSeenLocation}
                      </div>
                      <div>
                        <strong>Contact:</strong> {selectedAlert.parentPhone}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="report" className="mt-6">
              <ReportMissingChild onSubmit={handleNewReport} />
            </TabsContent>
          </Tabs>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="text-3xl font-bold text-red-600">
              {alerts.filter(a => a.status === 'active').length}
            </div>
            <div className="text-sm text-gray-600 mt-1">Active Cases</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="text-3xl font-bold text-green-600">
              {alerts.filter(a => a.status === 'found').length}
            </div>
            <div className="text-sm text-gray-600 mt-1">Children Found</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="text-3xl font-bold text-orange-600">
              {alerts.filter(a => a.priority === 'critical' && a.status === 'active').length}
            </div>
            <div className="text-sm text-gray-600 mt-1">Critical Priority</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="text-3xl font-bold text-gray-600">
              {alerts.length}
            </div>
            <div className="text-sm text-gray-600 mt-1">Total Reports</div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>Missing Child Alert System - Community Safety Platform</p>
          <p className="mt-2">
            For emergencies, always contact local law enforcement or call 911
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Data is stored locally in your browser using localStorage
          </p>
        </div>
      </footer>
    </div>
  );
}
