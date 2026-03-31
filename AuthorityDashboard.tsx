import { useState } from 'react';
import { MissingChild } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from './ui/dialog';
import {
  Shield,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  FileText,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AuthorityDashboardProps {
  alerts: MissingChild[];
  onUpdateStatus: (id: string, status: MissingChild['status']) => void;
  onUpdatePriority: (id: string, priority: MissingChild['priority']) => void;
  onAddNote: (id: string, note: string) => void;
}

export function AuthorityDashboard({
  alerts,
  onUpdateStatus,
  onUpdatePriority,
  onAddNote,
}: AuthorityDashboardProps) {
  const [selectedAlert, setSelectedAlert] = useState<MissingChild | null>(null);
  const [authorityNote, setAuthorityNote] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');

  const filteredAlerts = alerts.filter(alert => {
    const statusMatch = filterStatus === 'all' || alert.status === filterStatus;
    const priorityMatch = filterPriority === 'all' || alert.priority === filterPriority;
    return statusMatch && priorityMatch;
  });

  const handleAddNote = (alert: MissingChild) => {
    if (!authorityNote.trim()) {
      toast.error('Please enter a note');
      return;
    }

    const timestamp = new Date().toISOString();
    const note = `[${timestamp}] ${authorityNote}`;
    const existingNotes = alert.authorityNotes || '';
    const updatedNotes = existingNotes ? `${existingNotes}\n${note}` : note;

    onAddNote(alert.id, updatedNotes);
    setAuthorityNote('');
    toast.success('Note added successfully');
  };

  const getPriorityColor = (priority: MissingChild['priority']) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-600';
      case 'high':
        return 'bg-orange-500';
      case 'medium':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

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
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const statistics = {
    total: alerts.length,
    active: alerts.filter(a => a.status === 'active').length,
    found: alerts.filter(a => a.status === 'found').length,
    critical: alerts.filter(a => a.priority === 'critical' && a.status === 'active').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-600" />
            <CardTitle>Authority Monitoring Dashboard</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-700">{statistics.total}</div>
              <div className="text-sm text-blue-600">Total Cases</div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <div className="text-2xl font-bold text-red-700">{statistics.active}</div>
              <div className="text-sm text-red-600">Active Cases</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="text-2xl font-bold text-green-700">{statistics.found}</div>
              <div className="text-sm text-green-600">Found</div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <div className="text-2xl font-bold text-orange-700">{statistics.critical}</div>
              <div className="text-sm text-orange-600">Critical Priority</div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="statusFilter">Filter by Status</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger id="statusFilter">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="found">Found</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <Label htmlFor="priorityFilter">Filter by Priority</Label>
              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger id="priorityFilter">
                  <SelectValue placeholder="All priorities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cases Table */}
      <Card>
        <CardHeader>
          <CardTitle>Case Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Case #</TableHead>
                  <TableHead>Child Name</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Last Seen</TableHead>
                  <TableHead>Reported</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAlerts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-gray-500 py-8">
                      No cases match the selected filters
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAlerts.map((alert) => (
                    <TableRow key={alert.id}>
                      <TableCell className="font-mono text-sm">{alert.caseNumber}</TableCell>
                      <TableCell className="font-semibold">{alert.childName}</TableCell>
                      <TableCell>{alert.age}</TableCell>
                      <TableCell className="text-sm">{alert.lastSeenLocation}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(alert.reportedAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge className={getPriorityColor(alert.priority)}>
                          {alert.priority.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(alert.status)}>
                          {alert.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedAlert(alert)}
                            >
                              Manage
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Case Management: {alert.caseNumber}</DialogTitle>
                            </DialogHeader>

                            <div className="space-y-6">
                              {/* Child Info */}
                              <div className="flex gap-4">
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
                                <div className="flex-1 space-y-2">
                                  <h3 className="text-xl font-semibold">{alert.childName}</h3>
                                  <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline">{alert.age} years</Badge>
                                    <Badge variant="outline" className="capitalize">{alert.gender}</Badge>
                                    <Badge className={getPriorityColor(alert.priority)}>
                                      {alert.priority}
                                    </Badge>
                                    <Badge className={getStatusColor(alert.status)}>
                                      {alert.status}
                                    </Badge>
                                  </div>
                                  {alert.description && (
                                    <p className="text-sm text-gray-600">{alert.description}</p>
                                  )}
                                </div>
                              </div>

                              {/* Details Grid */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-3">
                                  <div className="flex items-start gap-2">
                                    <MapPin className="w-4 h-4 text-gray-500 mt-1" />
                                    <div>
                                      <div className="text-sm font-semibold">Last Seen Location</div>
                                      <div className="text-sm text-gray-600">{alert.lastSeenLocation}</div>
                                    </div>
                                  </div>
                                  <div className="flex items-start gap-2">
                                    <Calendar className="w-4 h-4 text-gray-500 mt-1" />
                                    <div>
                                      <div className="text-sm font-semibold">Last Seen Date</div>
                                      <div className="text-sm text-gray-600">
                                        {new Date(alert.lastSeenDate).toLocaleDateString()}
                                        {alert.lastSeenTime && ` at ${alert.lastSeenTime}`}
                                      </div>
                                    </div>
                                  </div>
                                  {alert.clothing && (
                                    <div className="flex items-start gap-2">
                                      <FileText className="w-4 h-4 text-gray-500 mt-1" />
                                      <div>
                                        <div className="text-sm font-semibold">Clothing</div>
                                        <div className="text-sm text-gray-600">{alert.clothing}</div>
                                      </div>
                                    </div>
                                  )}
                                </div>

                                <div className="space-y-3">
                                  <div className="flex items-start gap-2">
                                    <User className="w-4 h-4 text-gray-500 mt-1" />
                                    <div>
                                      <div className="text-sm font-semibold">Parent/Guardian</div>
                                      <div className="text-sm text-gray-600">{alert.parentName}</div>
                                    </div>
                                  </div>
                                  <div className="flex items-start gap-2">
                                    <Phone className="w-4 h-4 text-gray-500 mt-1" />
                                    <div>
                                      <div className="text-sm font-semibold">Phone</div>
                                      <a href={`tel:${alert.parentPhone}`} className="text-sm text-blue-600 hover:underline">
                                        {alert.parentPhone}
                                      </a>
                                    </div>
                                  </div>
                                  {alert.parentEmail && (
                                    <div className="flex items-start gap-2">
                                      <Mail className="w-4 h-4 text-gray-500 mt-1" />
                                      <div>
                                        <div className="text-sm font-semibold">Email</div>
                                        <a href={`mailto:${alert.parentEmail}`} className="text-sm text-blue-600 hover:underline">
                                          {alert.parentEmail}
                                        </a>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Authority Actions */}
                              <div className="border-t pt-4 space-y-4">
                                <h4 className="font-semibold">Authority Actions</h4>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label>Update Priority</Label>
                                    <Select
                                      value={alert.priority}
                                      onValueChange={(value) => {
                                        onUpdatePriority(alert.id, value as MissingChild['priority']);
                                        toast.success('Priority updated');
                                      }}
                                    >
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="critical">Critical</SelectItem>
                                        <SelectItem value="high">High</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>

                                  <div className="space-y-2">
                                    <Label>Update Status</Label>
                                    <Select
                                      value={alert.status}
                                      onValueChange={(value) => {
                                        onUpdateStatus(alert.id, value as MissingChild['status']);
                                        toast.success('Status updated');
                                      }}
                                    >
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="active">Active</SelectItem>
                                        <SelectItem value="found">Found</SelectItem>
                                        <SelectItem value="resolved">Resolved</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <Label>Add Note</Label>
                                  <Textarea
                                    placeholder="Enter investigation notes, updates, or observations..."
                                    value={authorityNote}
                                    onChange={(e) => setAuthorityNote(e.target.value)}
                                    rows={3}
                                  />
                                  <Button
                                    onClick={() => handleAddNote(alert)}
                                    size="sm"
                                  >
                                    Add Note
                                  </Button>
                                </div>

                                {alert.authorityNotes && (
                                  <div className="space-y-2">
                                    <Label>Case Notes</Label>
                                    <div className="bg-gray-50 p-3 rounded-lg text-sm whitespace-pre-wrap max-h-48 overflow-y-auto">
                                      {alert.authorityNotes}
                                    </div>
                                  </div>
                                )}
                              </div>

                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <Clock className="w-3 h-3" />
                                <span>Last Updated: {formatDate(alert.lastUpdated || alert.reportedAt)}</span>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
