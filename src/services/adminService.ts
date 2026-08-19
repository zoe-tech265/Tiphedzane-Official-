/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'Developer' | 'Administrator' | 'Editor' | 'Content Manager' | 'Viewer';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  status: 'Active' | 'Suspended';
  createdAt: string;
  lastLogin?: string;
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  userEmail: string;
  userName: string;
  role: UserRole;
  action: 'Login' | 'Logout' | 'Publish' | 'Delete' | 'Upload' | 'Download' | 'Edit' | 'Restore' | 'Role Changes' | 'Security Alert';
  details: string;
  ip?: string;
}

export interface BackupItem {
  id: string;
  filename: string;
  size: string;
  createdAt: string;
  createdBy: string;
  note?: string;
  itemCounts?: {
    siteContent?: number;
    mediaAssets?: number;
    users?: number;
    logs?: number;
  };
}

export interface SecurityConfig {
  sessionTimeoutMinutes: number;
  rateLimitingEnabled: boolean;
  xssProtectionEnabled: boolean;
  csrfProtectionEnabled: boolean;
  passwordMinLength: number;
  requireSpecialChar: boolean;
  allowedOrigins: string[];
}

export interface SEOMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  keywords: string[];
  twitterHandle: string;
  organizationName: string;
  organizationLogo: string;
}

// ==========================================
// ROLE PERMISSION MATRIX HELPER
// ==========================================
export const ROLE_PERMISSIONS: Record<UserRole, {
  canPublish: boolean;
  canManageUsers: boolean;
  canEditContent: boolean;
  canUploadMedia: boolean;
  canDeleteMedia: boolean;
  canManageBackups: boolean;
  canViewAuditLogs: boolean;
  canAccessRawEditor: boolean;
}> = {
  Developer: {
    canPublish: true,
    canManageUsers: true,
    canEditContent: true,
    canUploadMedia: true,
    canDeleteMedia: true,
    canManageBackups: true,
    canViewAuditLogs: true,
    canAccessRawEditor: true,
  },
  Administrator: {
    canPublish: true,
    canManageUsers: true,
    canEditContent: true,
    canUploadMedia: true,
    canDeleteMedia: true,
    canManageBackups: true,
    canViewAuditLogs: true,
    canAccessRawEditor: false,
  },
  Editor: {
    canPublish: true,
    canManageUsers: false,
    canEditContent: true,
    canUploadMedia: true,
    canDeleteMedia: true,
    canManageBackups: false,
    canViewAuditLogs: true,
    canAccessRawEditor: false,
  },
  'Content Manager': {
    canPublish: false,
    canManageUsers: false,
    canEditContent: true,
    canUploadMedia: true,
    canDeleteMedia: false,
    canManageBackups: false,
    canViewAuditLogs: false,
    canAccessRawEditor: false,
  },
  Viewer: {
    canPublish: false,
    canManageUsers: false,
    canEditContent: false,
    canUploadMedia: false,
    canDeleteMedia: false,
    canManageBackups: false,
    canViewAuditLogs: false,
    canAccessRawEditor: false,
  },
};

// ==========================================
// API CALLS
// ==========================================

function getAuthHeaders(extraHeaders: Record<string, string> = {}): Record<string, string> {
  const token = localStorage.getItem('auth_token') || localStorage.getItem('ticoso_jwt_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...extraHeaders
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function fetchUserAccounts(): Promise<UserAccount[]> {
  try {
    const res = await fetch('/api/users', {
      headers: getAuthHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      return data.users || [];
    }
  } catch (err) {
    console.warn('Failed to fetch users from backend:', err);
  }
  return [];
}

export async function createUserAccount(user: Partial<UserAccount> & { password?: string }): Promise<{ success: boolean; user?: UserAccount; error?: string }> {
  try {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(user)
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error' };
  }
}

export async function updateUserAccount(id: string, updates: Partial<UserAccount> & { password?: string }): Promise<{ success: boolean; user?: UserAccount; error?: string }> {
  try {
    const res = await fetch(`/api/users/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(updates)
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error' };
  }
}

export async function deleteUserAccount(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`/api/users/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error' };
  }
}

export async function fetchActivityLogs(filterRole?: string, filterUser?: string): Promise<ActivityLogItem[]> {
  try {
    const params = new URLSearchParams();
    if (filterRole) params.append('role', filterRole);
    if (filterUser) params.append('user', filterUser);

    const res = await fetch(`/api/logs?${params.toString()}`, {
      headers: getAuthHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      return data.logs || [];
    }
  } catch (err) {
    console.warn('Failed to fetch activity logs:', err);
  }
  return [];
}

export async function recordAuditLog(action: ActivityLogItem['action'], details: string, userEmail = '', userName = '', role: UserRole = 'Administrator'): Promise<void> {
  try {
    await fetch('/api/logs', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ action, details, userEmail, userName, role })
    });
  } catch (err) {
    console.warn('Failed to record audit log:', err);
  }
}

export async function clearAuditLogs(): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch('/api/logs/clear', {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to clear logs' };
  }
}

export async function fetchBackups(): Promise<BackupItem[]> {
  try {
    const res = await fetch('/api/backup/list', {
      headers: getAuthHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      return data.backups || [];
    }
  } catch (err) {
    console.warn('Failed to fetch backup list:', err);
  }
  return [];
}

export async function createManualBackup(note?: string): Promise<{ success: boolean; backup?: BackupItem; error?: string }> {
  try {
    const res = await fetch('/api/backup/create', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ note })
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to create backup' };
  }
}

export async function restoreBackup(backupId: string): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch('/api/backup/restore', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ backupId })
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to restore backup' };
  }
}

export async function downloadBackupBundle(): Promise<void> {
  const token = localStorage.getItem('auth_token') || localStorage.getItem('ticoso_jwt_token');
  if (token) {
    window.location.href = `/api/backup/download`;
  }
}

export async function fetchSEOMetadata(): Promise<SEOMetadata> {
  try {
    const res = await fetch('/api/seo');
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Failed to fetch SEO metadata:', err);
  }
  return {
    title: 'TICOSO Malawi — Tiphedzane Community Support Organisation',
    description: 'Empowering vulnerable communities, youth, women, and rural families across Nsanje District & Southern Malawi.',
    canonicalUrl: 'https://ticoso-malawi.org',
    ogImage: '',
    keywords: ['TICOSO', 'Malawi NGO', 'Nsanje', 'Community Support', 'Youth Empowerment', 'Climate Adaptation'],
    twitterHandle: '@TicosoMalawi',
    organizationName: 'Tiphedzane Community Support Organisation (TICOSO)',
    organizationLogo: 'https://lh3.googleusercontent.com/d/1FWl7pXE516dLvl4BZbtkMckYrB6IhIig'
  };
}

export async function updateSEOMetadata(metadata: Partial<SEOMetadata>): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch('/api/seo', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(metadata)
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to update SEO metadata' };
  }
}
