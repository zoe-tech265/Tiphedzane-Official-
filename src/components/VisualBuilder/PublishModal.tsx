/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * TICOSO CMS Live Publisher Modal
 */

import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { OFFICIAL_TICOSO_LOGO } from '../GlobalComponents';
import { useContent } from '../../context/ContentContext';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from './types';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  showToast?: (msg: string) => void;
  role?: UserRole;
}

export const PublishModal: React.FC<PublishModalProps> = ({
  isOpen,
  onClose,
  showToast,
  role = 'Administrator'
}) => {
  const { content, updateContent } = useContent();
  const { session } = useAuth();

  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const [publishStatus, setPublishStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [publishedAt, setPublishedAt] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePublish = async () => {
    if (isPublishing) return;

    setIsPublishing(true);
    setPublishStatus('idle');
    setErrorMessage(null);

    const token =
      session?.access_token ||
      localStorage.getItem('auth_token') ||
      localStorage.getItem('ticoso_jwt_token');

    if (!token) {
      setIsPublishing(false);
      setPublishStatus('error');
      setErrorMessage('Authentication session expired or missing. Please log in again.');
      return;
    }

    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(content)
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        const timeStr = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
        setPublishStatus('success');
        setPublishedAt(timeStr);
        if (showToast) {
          showToast('Content successfully published to live website!');
        }

        // Fetch latest saved content to guarantee synchronization
        try {
          const fetchRes = await fetch('/api/content');
          if (fetchRes.ok) {
            const freshData = await fetchRes.json();
            if (freshData?.success && freshData?.content) {
              updateContent(freshData.content);
            }
          }
        } catch {
          // Local content state is already active
        }
      } else {
        const errorDetail =
          data?.error || `Server responded with status ${res.status}`;
        setPublishStatus('error');
        setErrorMessage(errorDetail);
        if (showToast) {
          showToast(`Publishing failed: ${errorDetail}`);
        }
      }
    } catch (err: any) {
      const msg = err?.message || 'Network error connecting to the server.';
      setPublishStatus('error');
      setErrorMessage(msg);
      if (showToast) {
        showToast(`Publishing failed: ${msg}`);
      }
    } finally {
      setIsPublishing(false);
    }
  };

  const handleClose = () => {
    setPublishStatus('idle');
    setErrorMessage(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full overflow-hidden border border-slate-100 flex flex-col">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-slate-950 via-slate-900 to-[#075E54] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {OFFICIAL_TICOSO_LOGO ? (
              <img
                src={OFFICIAL_TICOSO_LOGO}
                alt="TICOSO Logo"
                className="w-9 h-9 rounded-full border border-white/20 bg-white object-contain p-0.5 shadow-sm"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center font-black text-slate-950 text-xs shadow-sm">
                TC
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base tracking-wide text-white">Publish Website Changes</h3>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Live Server
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Save and deploy all CMS modifications to the live public website
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5">
          {/* Target server destination info banner */}
          <div className="bg-slate-900 text-white p-4.5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Icons.Server className="w-4 h-4 text-emerald-400" /> Target Destination
              </span>
              <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 border-emerald-500/40">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Express Backend
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                <span className="block text-[10px] text-slate-400 uppercase font-bold">API Route</span>
                <span className="font-mono font-bold text-slate-200 truncate block">
                  POST /api/content
                </span>
              </div>
              <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                <span className="block text-[10px] text-slate-400 uppercase font-bold">Storage Target</span>
                <span className="font-mono font-bold text-emerald-300 truncate block">
                  siteContent.json
                </span>
              </div>
            </div>
          </div>

          {/* Success State Notification */}
          {publishStatus === 'success' && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3 text-emerald-900 animate-fadeIn">
              <Icons.CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm text-emerald-950">Published Successfully!</h4>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  All site modifications have been saved directly to the server. Visitors to the live website will now see the latest updates.
                </p>
                {publishedAt && (
                  <span className="text-[11px] font-mono text-emerald-700 block pt-1">
                    Published at {publishedAt}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Error State Notification */}
          {publishStatus === 'error' && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-rose-900 animate-fadeIn">
              <Icons.AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm text-rose-950">Publishing Failed</h4>
                <p className="text-xs text-rose-800 leading-relaxed font-mono">
                  {errorMessage || 'An unexpected error occurred while publishing content.'}
                </p>
              </div>
            </div>
          )}

          {/* Idle State Information */}
          {publishStatus === 'idle' && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-slate-600 text-xs">
              <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                <Icons.Info className="w-4 h-4 text-emerald-600 shrink-0" /> Ready to publish
              </p>
              <p className="leading-relaxed">
                Clicking <strong className="text-slate-900">Publish Now</strong> will send your staged modifications directly to the server, write them to persistent storage, and create an automated backup.
              </p>
            </div>
          )}

          {/* Primary Action Button */}
          <div>
            <button
              type="button"
              onClick={handlePublish}
              disabled={isPublishing}
              className={`w-full py-4 px-6 font-bold text-sm rounded-2xl flex items-center justify-center gap-2.5 transition-all shadow-md ${
                isPublishing
                  ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  : publishStatus === 'success'
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                  : 'bg-gradient-to-r from-[#075E54] to-emerald-600 hover:from-[#064e46] hover:to-emerald-700 text-white cursor-pointer'
              }`}
            >
              {isPublishing ? (
                <>
                  <Icons.Loader2 className="w-5 h-5 animate-spin" />
                  <span>Publishing to Server...</span>
                </>
              ) : publishStatus === 'success' ? (
                <>
                  <Icons.Check className="w-5 h-5" />
                  <span>Publish Again</span>
                </>
              ) : (
                <>
                  <Icons.Send className="w-5 h-5" />
                  <span>Publish Now</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center shrink-0 text-xs">
          <span className="text-slate-400 font-mono text-[11px]">
            Operator Role: <strong className="text-slate-700">{role}</strong>
          </span>
          <button
            type="button"
            onClick={handleClose}
            className="py-2 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all cursor-pointer"
          >
            {publishStatus === 'success' ? 'Done' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

