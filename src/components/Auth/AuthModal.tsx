/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Auth Modal Component
 */

import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { OFFICIAL_TICOSO_LOGO } from '../GlobalComponents';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  showToast?: (msg: string) => void;
}

type AuthViewMode = 'login' | 'forgot' | 'reset';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, showToast }) => {
  const { login, forgotPassword, resetPassword, isLoading, authError } = useAuth();

  const [viewMode, setViewMode] = useState<AuthViewMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [localSuccess, setLocalSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setLocalSuccess(null);
    if (!email || !email.includes('@')) {
      setLocalError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setLocalError('Please enter your password.');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await login(email, password, rememberMe);
      if (res.success) {
        if (showToast) showToast('Signed in successfully.');
        onClose();
      } else {
        setLocalError(res.error || 'Invalid credentials. Please check your email and password.');
      }
    } catch (err: any) {
      setLocalError(err?.message || 'Login failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setLocalSuccess(null);

    if (!email || !email.includes('@')) {
      setLocalError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await forgotPassword(email);
      if (res.success) {
        setLocalSuccess(res.message || 'Password reset link sent to your email.');
      } else {
        setLocalError(res.error || 'Failed to request password reset.');
      }
    } catch (err: any) {
      setLocalError(err?.message || 'Error sending password reset.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setLocalSuccess(null);

    if (!newPassword || newPassword.length < 6) {
      setLocalError('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await resetPassword(newPassword);
      if (res.success) {
        setLocalSuccess('Password updated successfully! You can now sign in with your new password.');
        setTimeout(() => setViewMode('login'), 2000);
      } else {
        setLocalError(res.error || 'Failed to update password.');
      }
    } catch (err: any) {
      setLocalError(err?.message || 'Error updating password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 text-center space-y-6 relative overflow-hidden">
        
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close auth dialog"
        >
          <Icons.X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full overflow-hidden shadow-md border-2 border-emerald-500/20">
            <img 
              src={OFFICIAL_TICOSO_LOGO} 
              alt="TICOSO Logo" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer" 
            />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              {viewMode === 'login' && 'TICOSO Staff Portal'}
              {viewMode === 'forgot' && 'Reset Password'}
              {viewMode === 'reset' && 'Create New Password'}
            </h2>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              {viewMode === 'login' && 'Sign in to access your administrative dashboard and content tools.'}
              {viewMode === 'forgot' && 'Enter your staff email to receive password recovery instructions.'}
              {viewMode === 'reset' && 'Please enter a strong new password for your account.'}
            </p>
          </div>
        </div>

        {/* Error Banner */}
        {(localError || authError) && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-left flex items-start gap-2.5 text-rose-800 text-xs">
            <Icons.AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{localError || authError}</span>
          </div>
        )}

        {/* Success Banner */}
        {localSuccess && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-left flex items-start gap-2.5 text-emerald-900 text-xs">
            <Icons.CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{localSuccess}</span>
          </div>
        )}

        {/* LOGIN VIEW */}
        {viewMode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="staff@ticoso-malawi.org"
                  className="w-full py-3 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium pl-10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green-600 focus:border-transparent transition-all"
                  required
                  autoFocus
                />
                <Icons.Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setLocalError(null);
                    setLocalSuccess(null);
                    setViewMode('forgot');
                  }}
                  className="text-xs font-semibold text-brand-green-700 hover:text-brand-green-800 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full py-3 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium pl-10 pr-10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green-600 focus:border-transparent transition-all"
                  required
                />
                <Icons.Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <Icons.EyeOff className="w-4 h-4" />
                  ) : (
                    <Icons.Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="flex items-center gap-2 font-medium text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-brand-green-600 focus:ring-brand-green-500 border-slate-300 cursor-pointer"
                />
                <span>Remember me on this device</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isLoading}
              className="w-full bg-brand-green-700 hover:bg-brand-green-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer text-sm disabled:opacity-70 mt-2"
            >
              {isSubmitting || isLoading ? (
                <>
                  <Icons.Loader2 className="w-4 h-4 animate-spin text-brand-green-200" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <Icons.ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD VIEW */}
        {viewMode === 'forgot' && (
          <form onSubmit={handleForgotSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Staff Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="staff@ticoso-malawi.org"
                  className="w-full py-3 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium pl-10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green-600 focus:border-transparent transition-all"
                  required
                  autoFocus
                />
                <Icons.Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-green-700 hover:bg-brand-green-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer text-sm disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Icons.Loader2 className="w-4 h-4 animate-spin text-brand-green-200" />
                  <span>Sending Instructions...</span>
                </>
              ) : (
                <>
                  <Icons.Send className="w-4 h-4" />
                  <span>Send Reset Link</span>
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setLocalError(null);
                  setLocalSuccess(null);
                  setViewMode('login');
                }}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Icons.ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Sign In</span>
              </button>
            </div>
          </form>
        )}

        {/* RESET PASSWORD VIEW */}
        {viewMode === 'reset' && (
          <form onSubmit={handleResetSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                New Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full py-3 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium pl-10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green-600 focus:border-transparent transition-all"
                  required
                  minLength={6}
                  autoFocus
                />
                <Icons.Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-green-700 hover:bg-brand-green-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer text-sm disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Icons.Loader2 className="w-4 h-4 animate-spin text-brand-green-200" />
                  <span>Updating Password...</span>
                </>
              ) : (
                <>
                  <Icons.Check className="w-4 h-4" />
                  <span>Update Password</span>
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
