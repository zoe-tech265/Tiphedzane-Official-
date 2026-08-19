/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Programme {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string; // Lucide icon identifier
  color: string; // Tailwind color class identifier
  beneficiariesCount: number;
  category: 'health' | 'agriculture' | 'education' | 'gender' | 'climate';
  featured: boolean;
}

export interface Project {
  id: string;
  title: string;
  programmeId: string; // References Programme id
  description: string;
  longDescription: string;
  location: string; // e.g. "Nsanje Boma", "Makhanga", "Tengani"
  status: 'planning' | 'ongoing' | 'completed';
  beneficiaryTarget: number;
  budgetUSD: number;
  startDate: string;
  endDate: string;
  imageUrl: string;
  featured: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  publishDate: string;
  author: string;
  category: 'Announcement' | 'Success Story' | 'Field Report' | 'Press Release';
  imageUrl: string;
  readTime: string;
  featured: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: 'events' | 'field-work' | 'community' | 'trainings';
  imageUrl: string;
  date: string;
  location: string;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
  type: 'government' | 'international' | 'corporate' | 'local';
  websiteUrl?: string;
  supportLevel: 'platinum' | 'gold' | 'silver';
}

export interface ImpactStatistic {
  id: string;
  value: string; // e.g. "45,000+"
  label: string; // e.g. "Lives Impacted"
  subtext: string; // e.g. "Across Nsanje District"
  icon: string; // Lucide icon identifier
  category: 'general' | 'health' | 'education' | 'agriculture';
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: 'Leadership' | 'Programmes' | 'Operations' | 'Finance' | 'Field Team';
  email: string;
  phone?: string;
  bio?: string;
  imageUrl: string;
  activeSince: string;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  publishYear: number;
  fileSize: string; // e.g. "1.8 MB"
  category: 'annual' | 'financial' | 'evaluation' | 'newsletter';
  downloadUrl: string;
}

export interface SuccessStory {
  id: string;
  title: string;
  beneficiaryName: string;
  location: string;
  quote: string;
  story: string;
  imageUrl: string;
  programmeId: string;
}

// ----------------------------------------------------
// AUTHENTICATION & SECURITY TYPES
// ----------------------------------------------------
export type UserRole =
  | 'Founder'
  | 'Super Admin'
  | 'Admin'
  | 'Executive Director'
  | 'Finance Officer'
  | 'Project Manager'
  | 'Programs Manager'
  | 'M&E Officer'
  | 'Field Officer'
  | 'Viewer'
  | 'Communications Officer'
  | 'HR Officer'
  | 'Volunteer'
  | 'Partner'
  | 'Guest';

export interface User {
  id: string;
  email: string;
  name: string;
  employeeNumber?: string;
  role: UserRole;
  rawRole?: string;
  isEmailVerified: boolean;
  mfaEnabled: boolean;
  mfaSecret?: string;
  createdAt: string;
  lastLogin?: string;
  avatarUrl?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId?: string;
  userEmail?: string;
  action: string;
  status: 'success' | 'failure' | 'warning' | 'info';
  ipAddress: string;
  device: string;
  details: string;
}

