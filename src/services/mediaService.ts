/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MediaAsset, CloudStorageConfig, BrokenLinkItem } from '../types/media';
import { OFFICIAL_TICOSO_LOGO } from '../components/GlobalComponents';

export const INITIAL_FALLBACK_ASSETS: MediaAsset[] = [
  {
    id: 'asset-logo-1',
    name: 'Official TICOSO Logo Vector',
    url: OFFICIAL_TICOSO_LOGO,
    type: 'logo',
    folder: 'Logos',
    size: '124 KB',
    dimensions: '512x512',
    altText: 'Timveneko Community Support Organization Logo',
    caption: 'Official registered emblem of TICOSO Malawi',
    copyright: '© TICOSO Malawi',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['logo', 'branding', 'official']
  },
  {
    id: 'asset-img-1',
    name: 'Community Empowerment Banner',
    url: '',
    type: 'image',
    folder: 'Images',
    size: '1.2 MB',
    dimensions: '1600x900',
    altText: 'Community empowerment outreach in Nsanje district',
    caption: 'Grassroots community mobilization meeting',
    copyright: '© TICOSO Photo Archive',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['outreach', 'community', 'hero']
  },
  {
    id: 'asset-img-2',
    name: 'Youth Skill Workshop Class',
    url: '',
    type: 'image',
    folder: 'Images',
    size: '950 KB',
    dimensions: '1600x1067',
    altText: 'Youth vocational skill training session',
    caption: 'Skill building workshop for rural youth',
    copyright: '© TICOSO Photo Archive',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['youth', 'education', 'skills']
  },
  {
    id: 'asset-img-3',
    name: 'Water & Health Well Drilling',
    url: '',
    type: 'image',
    folder: 'Images',
    size: '1.4 MB',
    dimensions: '1600x1067',
    altText: 'Clean water borehole installation project',
    caption: 'Borehole installation in flood-affected area',
    copyright: '© TICOSO Water Project',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['water', 'sanitation', 'health']
  },
  {
    id: 'asset-doc-1',
    name: 'TICOSO Annual Constitution 2025 (PDF)',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    type: 'pdf',
    folder: 'Documents',
    size: '2.4 MB',
    altText: 'TICOSO Governance Constitution Document',
    caption: 'Official constitution approved by the advisory board',
    copyright: '© 2025 TICOSO Malawi',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    versions: [{ version: 1, url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', timestamp: new Date().toISOString() }],
    provider: 'local',
    tags: ['constitution', 'governance', 'legal']
  },
  {
    id: 'asset-doc-2',
    name: 'Community Strategic Development Plan (PDF)',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    type: 'pdf',
    folder: 'Documents',
    size: '3.1 MB',
    altText: '5-Year Strategic Development Roadmap',
    caption: 'Detailed roadmap for climate adaptation and youth programs',
    copyright: '© 2025 TICOSO Malawi',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['strategy', 'roadmap', 'pdf']
  },
  {
    id: 'asset-xls-1',
    name: 'Financial Audit Report FY2024 (Excel)',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    type: 'excel',
    folder: 'Spreadsheets',
    size: '1.8 MB',
    altText: 'Financial expenditure spreadsheet',
    caption: 'Audited financial statements and donor allocations',
    copyright: '© TICOSO Finance Dept',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['finance', 'audit', 'excel']
  },
  {
    id: 'asset-video-1',
    name: 'Flood Relief Field Documentary (Video)',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    type: 'video',
    folder: 'Videos',
    size: '14.5 MB',
    dimensions: '1920x1080',
    altText: 'Flood relief documentary video clip',
    caption: 'Field footage of disaster response efforts',
    copyright: '© TICOSO Media Unit',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['video', 'documentary', 'disaster']
  },
  {
    id: 'asset-zip-1',
    name: 'Resource Media Press Kit 2025 (ZIP)',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    type: 'zip',
    folder: 'Archives',
    size: '28.4 MB',
    altText: 'Press kit ZIP archive containing logos and high-res photos',
    caption: 'Downloadable zip package for news agencies',
    copyright: '© TICOSO Press Relations',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['zip', 'archive', 'press-kit']
  }
];

export async function fetchMediaAssets(): Promise<MediaAsset[]> {
  try {
    const res = await fetch('/api/media');
    if (res.ok) {
      const data = await res.json();
      if (data.assets && Array.isArray(data.assets)) {
        return data.assets;
      }
    }
  } catch (err) {
    console.warn('Failed to fetch media from API, falling back to local storage:', err);
  }
  const local = localStorage.getItem('TICOSO_MEDIA_LIBRARY');
  if (local) {
    try {
      return JSON.parse(local);
    } catch {}
  }
  return INITIAL_FALLBACK_ASSETS;
}

export async function createMediaAsset(assetData: Partial<MediaAsset>): Promise<{ success: boolean; asset?: MediaAsset; duplicateDetected?: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch('/api/media', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(assetData)
    });
    const data = await res.json();
    return data;
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error' };
  }
}

export async function updateMediaAsset(id: string, updates: Partial<MediaAsset>): Promise<{ success: boolean; asset?: MediaAsset; message?: string; error?: string }> {
  try {
    const res = await fetch(`/api/media/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    const data = await res.json();
    return data;
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error' };
  }
}

export async function replaceMediaFile(id: string, newUrl: string, size?: string): Promise<{ success: boolean; asset?: MediaAsset; message?: string; error?: string }> {
  try {
    const res = await fetch(`/api/media/${id}/replace`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newUrl, size })
    });
    const data = await res.json();
    return data;
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error' };
  }
}

export async function duplicateMediaAsset(id: string): Promise<{ success: boolean; asset?: MediaAsset; error?: string }> {
  try {
    const res = await fetch(`/api/media/${id}/duplicate`, {
      method: 'POST'
    });
    const data = await res.json();
    return data;
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error' };
  }
}

export async function deleteMediaAsset(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`/api/media/${id}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    return data;
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error' };
  }
}

export async function scanBrokenLinks(): Promise<{ success: boolean; reportItems?: BrokenLinkItem[]; brokenCount?: number; error?: string }> {
  try {
    const res = await fetch('/api/media/scan-broken-links', {
      method: 'POST'
    });
    const data = await res.json();
    return data;
  } catch (err: any) {
    return { success: false, error: err?.message || 'Scan failed' };
  }
}
