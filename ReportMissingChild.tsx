import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AlertCircle, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { MissingChild } from '../types';

interface ReportMissingChildProps {
  onSubmit: (child: MissingChild) => void;
}

export function ReportMissingChild({ onSubmit }: ReportMissingChildProps) {
  const [formData, setFormData] = useState({
    childName: '',
    age: '',
    gender: '',
    lastSeenLocation: '',
    lastSeenDate: '',
    lastSeenTime: '',
    description: '',
    clothing: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    photoUrl: '',
    latitude: '',
    longitude: '',
  });

  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData(prev => ({
          ...prev,
          latitude: position.coords.latitude.toString(),
          longitude: position.coords.longitude.toString(),
        }));
        toast.success('Location captured successfully');
        setIsGettingLocation(false);
      },
      (error) => {
        toast.error('Unable to get location: ' + error.message);
        setIsGettingLocation(false);
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.childName || !formData.age || !formData.gender || !formData.lastSeenLocation || 
        !formData.lastSeenDate || !formData.parentName || !formData.parentPhone) {
      toast.error('Please fill in all required fields');
      return;
    }

    const caseNumber = `MC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    const newReport: MissingChild = {
      id: Date.now().toString(),
      childName: formData.childName,
      age: parseInt(formData.age),
      gender: formData.gender,
      lastSeenLocation: formData.lastSeenLocation,
      lastSeenDate: formData.lastSeenDate,
      lastSeenTime: formData.lastSeenTime,
      description: formData.description,
      clothing: formData.clothing,
      parentName: formData.parentName,
      parentPhone: formData.parentPhone,
      parentEmail: formData.parentEmail,
      photoUrl: formData.photoUrl,
      reportedAt: new Date().toISOString(),
      status: 'active',
      latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
      longitude: formData.longitude ? parseFloat(formData.longitude) : undefined,
      priority: 'critical',
      caseNumber,
      lastUpdated: new Date().toISOString(),
    };

    onSubmit(newReport);
    
    // Reset form
    setFormData({
      childName: '',
      age: '',
      gender: '',
      lastSeenLocation: '',
      lastSeenDate: '',
      lastSeenTime: '',
      description: '',
      clothing: '',
      parentName: '',
      parentPhone: '',
      parentEmail: '',
      photoUrl: '',
      latitude: '',
      longitude: '',
    });

    toast.success(`Missing child report submitted. Case Number: ${caseNumber}`);
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-2">
          <AlertCircle className="w-6 h-6 text-red-600" />
          <CardTitle>Report Missing Child</CardTitle>
        </div>
        <CardDescription>
          Please provide detailed information about the missing child. All fields marked with * are required.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Child Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Child Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="childName">Child's Full Name *</Label>
                <Input
                  id="childName"
                  value={formData.childName}
                  onChange={(e) => handleChange('childName', e.target.value)}
                  placeholder="Enter child's name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleChange('age', e.target.value)}
                  placeholder="Age"
                  min="0"
                  max="18"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select value={formData.gender} onValueChange={(value) => handleChange('gender', value)}>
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

            <div className="space-y-2">
              <Label htmlFor="description">Physical Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Height, weight, hair color, eye color, distinguishing marks..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="clothing">Clothing Description</Label>
              <Textarea
                id="clothing"
                value={formData.clothing}
                onChange={(e) => handleChange('clothing', e.target.value)}
                placeholder="What was the child wearing when last seen?"
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="photoUrl">Photo URL (Optional)</Label>
              <Input
                id="photoUrl"
                type="url"
                value={formData.photoUrl}
                onChange={(e) => handleChange('photoUrl', e.target.value)}
                placeholder="https://example.com/photo.jpg"
              />
            </div>
          </div>

          {/* Last Seen Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Last Seen Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="lastSeenLocation">Last Seen Location *</Label>
              <Input
                id="lastSeenLocation"
                value={formData.lastSeenLocation}
                onChange={(e) => handleChange('lastSeenLocation', e.target.value)}
                placeholder="Street address, park, mall, etc."
                required
              />
            </div>

            <div className="space-y-2">
              <Label>GPS Coordinates (Optional but helpful)</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Latitude"
                  value={formData.latitude}
                  onChange={(e) => handleChange('latitude', e.target.value)}
                  type="number"
                  step="any"
                />
                <Input
                  placeholder="Longitude"
                  value={formData.longitude}
                  onChange={(e) => handleChange('longitude', e.target.value)}
                  type="number"
                  step="any"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={getCurrentLocation}
                  disabled={isGettingLocation}
                  className="whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  {isGettingLocation ? 'Getting...' : 'Get Location'}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="lastSeenDate">Last Seen Date *</Label>
                <Input
                  id="lastSeenDate"
                  type="date"
                  value={formData.lastSeenDate}
                  onChange={(e) => handleChange('lastSeenDate', e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastSeenTime">Last Seen Time</Label>
                <Input
                  id="lastSeenTime"
                  type="time"
                  value={formData.lastSeenTime}
                  onChange={(e) => handleChange('lastSeenTime', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Parent/Guardian Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Contact Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="parentName">Your Full Name *</Label>
              <Input
                id="parentName"
                value={formData.parentName}
                onChange={(e) => handleChange('parentName', e.target.value)}
                placeholder="Parent/Guardian name"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="parentPhone">Phone Number *</Label>
                <Input
                  id="parentPhone"
                  type="tel"
                  value={formData.parentPhone}
                  onChange={(e) => handleChange('parentPhone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="parentEmail">Email Address</Label>
                <Input
                  id="parentEmail"
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) => handleChange('parentEmail', e.target.value)}
                  placeholder="your@email.com"
                />
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">
            <p className="text-amber-800">
              <strong>Important:</strong> After submitting this report, please also contact your local authorities 
              and law enforcement immediately. This system is meant to assist in spreading awareness but should not 
              replace official police reports. Call 911 for emergencies.
            </p>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Submit Missing Child Report
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
