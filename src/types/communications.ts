/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CommType = 'News' | 'Blog' | 'Announcement' | 'Press Release' | 'Public Notice';

export interface CommPost {
  id: string;
  type: CommType;
  title: string;
  category: string;
  author: string;
  status: 'Draft' | 'Published' | 'Scheduled';
  publishDate: string;
  content: string; // HTML-styled content
  viewsCount: number;
  bannerUrl: string;
}

export interface MediaAsset {
  id: string;
  type: 'Photo' | 'Video';
  title: string;
  description: string;
  url: string; // Image src or simulated video poster/embed
  category: string;
  timestamp: string;
  duration?: string; // For videos
  viewsCount: number;
}

export interface CommEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  rsvpsCount: number;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  targetAudience: string;
}

export interface NewsletterCampaign {
  id: string;
  subject: string;
  body: string;
  sentToCount: number;
  status: 'Draft' | 'Sent' | 'Scheduled';
  dateScheduled: string;
  openRate: number; // e.g. 42
  clickRate: number; // e.g. 18
}

export interface Subscriber {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Unsubscribed';
  dateAdded: string;
}

export interface SocialPost {
  id: string;
  platforms: ('Twitter' | 'Facebook' | 'LinkedIn' | 'Instagram')[];
  content: string;
  imageUrl?: string;
  likesCount: number;
  sharesCount: number;
  datePosted: string;
}

export interface DownloadDoc {
  id: string;
  title: string;
  description: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX' | 'ZIP';
  size: string;
  category: string;
  downloadsCount: number;
  url: string;
}
