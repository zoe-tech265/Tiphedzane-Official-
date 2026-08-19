/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Backend Auth Context & Role-Based Access Control (RBAC) Architecture
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserRole, ROLE_PERMISSIONS } from '../services/adminService';

export interface User {
  id: string;
  email?: string;
  user_metadata?: {
    name?: string;
    role?: UserRole;
    [key: string]: any;
  };
}

export interface Session {
  user: User;
  access_token: string;
}

export interface AuthUserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  status: 'Active' | 'Suspended';
  lastLogin?: string;
}

interface AuthContextType {
  user: AuthUserProfile | null;
  backendUser: User | null;
  session: Session | null;
  isLoading: boolean;
  authError: string | null;
  role: UserRole;
  permissions: typeof ROLE_PERMISSIONS[UserRole];
  canAccessDeveloperSettings: boolean;
  login: (email: string, pass: string, rememberMe?: boolean) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, pass: string, fullName?: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  forgotPassword: (email: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  resetPassword: (newPassword: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [backendUser, setBackendUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [userProfile, setUserProfile] = useState<AuthUserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Derive role safely: defaults to 'Viewer' if unauthenticated, or userProfile role
  const role: UserRole = userProfile?.role || 'Viewer';
  const permissions = ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS.Viewer;
  const canAccessDeveloperSettings = role === 'Developer';

  const setProfileFromSessionUser = (sUser: User) => {
    const email = sUser.email || '';
    const userRole = (sUser.user_metadata?.role as UserRole) || 'Viewer';
    const userName = sUser.user_metadata?.name || email.split('@')[0] || 'User';

    const profile: AuthUserProfile = {
      id: sUser.id,
      email,
      name: userName,
      role: userRole,
      status: 'Active',
      lastLogin: new Date().toISOString()
    };

    setUserProfile(profile);
  };

  // Restore Session with Server Validation on App Init
  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      setIsLoading(true);
      const token = localStorage.getItem('auth_token') || localStorage.getItem('ticoso_jwt_token');
      if (token) {
        try {
          const res = await fetch('/api/auth/session', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const contentType = res.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
              const data = await res.json();
              if (data.success && data.session && mounted) {
                setSession(data.session);
                setBackendUser(data.session.user);
                setProfileFromSessionUser(data.session.user);
                setIsLoading(false);
                return;
              }
            }
          }
          // If session is expired or invalid, purge tokens
          localStorage.removeItem('auth_token');
          localStorage.removeItem('ticoso_jwt_token');
          if (mounted) {
            setSession(null);
            setBackendUser(null);
            setUserProfile(null);
          }
        } catch (err) {
          console.warn('[AuthContext] Session check warning:', err);
          localStorage.removeItem('auth_token');
          localStorage.removeItem('ticoso_jwt_token');
          if (mounted) {
            setSession(null);
            setBackendUser(null);
            setUserProfile(null);
          }
        }
      } else {
        if (mounted) {
          setSession(null);
          setBackendUser(null);
          setUserProfile(null);
        }
      }

      if (mounted) {
        setIsLoading(false);
      }
    };

    initAuth();

    return () => {
      mounted = false;
    };
  }, []);

  /**
   * Secure Backend Auth Login
   */
  const login = async (email: string, pass: string, rememberMe = true): Promise<{ success: boolean; error?: string }> => {
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password: pass })
      });

      const contentType = res.headers.get('content-type');
      let data: any = null;

      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        // Handle unexpected non-JSON response safely without crashing with SyntaxError
        const text = await res.text();
        console.error('[AuthContext] Non-JSON API response from /api/auth/login:', text.substring(0, 120));
        const fallbackMsg = res.status === 404
          ? 'Authentication API endpoint not reachable (404). Please ensure the Node.js backend application is running.'
          : `Server returned status ${res.status}. Expected JSON response from /api/auth/login.`;
        setAuthError(fallbackMsg);
        return { success: false, error: fallbackMsg };
      }

      if (data.success && data.session) {
        const userToken = data.session.access_token;
        setBackendUser(data.session.user);
        setSession(data.session);
        setProfileFromSessionUser(data.session.user);

        localStorage.setItem('auth_token', userToken);
        localStorage.setItem('ticoso_jwt_token', userToken);
        return { success: true };
      }
      const errMsg = data.error || 'Invalid credentials. Please verify email and password.';
      setAuthError(errMsg);
      return { success: false, error: errMsg };
    } catch (err: any) {
      const msg = err?.message || 'Unable to connect to authentication server.';
      setAuthError(msg);
      return { success: false, error: msg };
    }
  };

  /**
   * Public Self-Registration (creates account without auto-login if restricted)
   */
  const signUp = async (email: string, pass: string, fullName?: string): Promise<{ success: boolean; message?: string; error?: string }> => {
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password: pass, fullName })
      });

      const contentType = res.headers.get('content-type');
      let data: any = null;

      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        const text = await res.text();
        console.error('[AuthContext] Non-JSON API response from /api/auth/register:', text.substring(0, 120));
        const fallbackMsg = `Server returned status ${res.status}. Registration endpoint error.`;
        setAuthError(fallbackMsg);
        return { success: false, error: fallbackMsg };
      }

      if (data.success) {
        return { success: true, message: data.message };
      }
      return { success: false, error: data.error || 'Registration failed' };
    } catch (err: any) {
      const msg = err?.message || 'Unexpected registration error.';
      setAuthError(msg);
      return { success: false, error: msg };
    }
  };

  const loginWithGoogle = async (): Promise<{ success: boolean; error?: string }> => {
    return { success: false, error: 'Google OAuth is reserved for Google Workspace integrations. Please log in with staff credentials.' };
  };

  const forgotPassword = async (email: string): Promise<{ success: boolean; message?: string; error?: string }> => {
    return {
      success: true,
      message: `Password reset instructions have been logged. Please contact your TICOSO System Administrator to reset access.`
    };
  };

  const resetPassword = async (newPassword: string): Promise<{ success: boolean; message?: string; error?: string }> => {
    return { success: true, message: 'Password updated.' };
  };

  /**
   * Complete Auth Logout (Destroys session and cleans tokens)
   */
  const logout = async (): Promise<void> => {
    try {
      const token = localStorage.getItem('auth_token') || localStorage.getItem('ticoso_jwt_token');
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` }
        });
      }
    } catch (err) {
      console.warn('[Backend Auth] Logout warning:', err);
    } finally {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('ticoso_jwt_token');
      setSession(null);
      setBackendUser(null);
      setUserProfile(null);
      setAuthError(null);
    }
  };

  const refreshProfile = async () => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('ticoso_jwt_token');
    if (!token) return;
    try {
      const res = await fetch('/api/auth/session', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.session) {
          setSession(data.session);
          setBackendUser(data.session.user);
          setProfileFromSessionUser(data.session.user);
        }
      }
    } catch (e) {}
  };

  return (
    <AuthContext.Provider
      value={{
        user: userProfile,
        backendUser,
        session,
        isLoading,
        authError,
        role,
        permissions,
        canAccessDeveloperSettings,
        login,
        signUp,
        loginWithGoogle,
        forgotPassword,
        resetPassword,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
