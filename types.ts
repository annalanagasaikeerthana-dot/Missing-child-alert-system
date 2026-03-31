export interface MissingChild {
  id: string;
  childName: string;
  age: number;
  gender: string;
  lastSeenLocation: string;
  lastSeenDate: string;
  lastSeenTime: string;
  description: string;
  clothing: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  photoUrl?: string;
  reportedAt: string;
  status: 'active' | 'found' | 'resolved';
  latitude?: number;
  longitude?: number;
  priority: 'critical' | 'high' | 'medium';
  caseNumber?: string;
  authorityNotes?: string;
  lastUpdated?: string;
}

export type UserRole = 'public' | 'parent' | 'authority';

export interface AuthorityUser {
  id: string;
  name: string;
  badge: string;
  department: string;
  email: string;
}
