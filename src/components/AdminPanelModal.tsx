/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { OFFICIAL_TICOSO_LOGO } from './GlobalComponents';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from './Auth/AuthModal';
import { BuilderToolbar } from './VisualBuilder/BuilderToolbar';
import { InspectorPanel } from './VisualBuilder/InspectorPanel';
import { PublishModal } from './VisualBuilder/PublishModal';
import { MediaLibraryModal } from './MediaLibraryModal';
import { ProductionAdminModal } from './ProductionAdminModal';
import { ViewportMode, UserRole, AutoSaveStatus, EditableSection, SelectedTarget } from './VisualBuilder/types';
import { ErrorBoundary } from './ErrorBoundary';

export const AdminPanelModal: React.FC = () => {
  const { user, session } = useAuth();
  const {
    content,
    leads,
    isAdminModalOpen,
    setIsAdminModalOpen,
    isEditMode,
    setIsEditMode,
    selectedTarget,
    setSelectedTarget,
    isInspectorOpen,
    setIsInspectorOpen,
    activeSection,
    setActiveSection,
    isMediaLibraryOpen,
    closeMediaLibrary,
    mediaSelectCallback,
  } = useContent();

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Studio States
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [role, setRole] = useState<UserRole>(user?.role || 'Administrator');
  const [saveStatus, setSaveStatus] = useState<AutoSaveStatus>('saved');
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [isProdAdminOpen, setIsProdAdminOpen] = useState(false);

  // Sync role with logged-in Authentication profile role
  useEffect(() => {
    if (user?.role) {
      setRole(user.role);
    }
  }, [user]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Auto-save via Express Backend API
  useEffect(() => {
    setSaveStatus('unsaved');
    
    const abortController = new AbortController();
    const token = localStorage.getItem('auth_token');

    const timer = setTimeout(async () => {
      if (!token) {
        setSaveStatus('unsaved');
        showToast('Unable to connect to the TICOSO server. Your changes were not saved.');
        return;
      }
      
      setSaveStatus('saving');
      try {
        const res = await fetch('/api/content', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(content),
          signal: abortController.signal
        });
        
        if (res.ok) {
          setSaveStatus('saved');
          setLastSavedTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        } else {
          setSaveStatus('unsaved');
          showToast('Unable to connect to the TICOSO server. Your changes were not saved.');
        }
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          setSaveStatus('unsaved');
          showToast('Unable to connect to the TICOSO server. Your changes were not saved.');
        }
      }
    }, 1500);

    return () => {
      clearTimeout(timer);
      abortController.abort();
    };
  }, [content]);

  if (!isAdminModalOpen) return null;

  // STRICT CMS ROUTE PROTECTION: REQUIRE AuthenticationENTICATION
  if (!user || !session) {
    return (
      <AuthModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        showToast={showToast}
      />
    );
  }

  const newLeadsCount = leads.filter((l) => l.status === 'New').length;

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white font-bold px-4 py-2.5 rounded-2xl shadow-2xl border border-emerald-400/40 flex items-center gap-2 text-xs animate-bounce">
          <Icons.CheckCircle2 className="w-4 h-4 text-[#25D366]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Fixed Studio Toolbar Overlay */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <ErrorBoundary sectionName="Visual Studio Toolbar">
          <BuilderToolbar
            mode={isEditMode ? 'edit' : 'view'}
            setMode={(m) => setIsEditMode(m === 'edit')}
            viewport={viewport}
            setViewport={setViewport}
            role={role}
            setRole={setRole}
            saveStatus={saveStatus}
            lastSavedTime={lastSavedTime}
            newLeadsCount={newLeadsCount}
            activeSection={activeSection}
            setActiveSection={(sec) => {
              setActiveSection(sec);
              setSelectedTarget({ section: sec, elementLabel: sec });
              setIsInspectorOpen(true);
            }}
            onOpenPublishModal={() => setIsPublishModalOpen(true)}
            onOpenProductionAdminModal={() => setIsProdAdminOpen(true)}
            onCloseStudio={() => setIsAdminModalOpen(false)}
          />
        </ErrorBoundary>
      </div>

      {/* Slide-over Right Inspector Panel Overlay */}
      {isInspectorOpen && (
        <div className="fixed top-[57px] right-0 bottom-0 z-40 w-full sm:w-96 lg:w-[420px] bg-white border-l border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-slide-in-right">
          <ErrorBoundary sectionName="Inspector Panel">
            <InspectorPanel
              selectedTarget={selectedTarget}
              onClose={() => setIsInspectorOpen(false)}
              role={role}
              showToast={showToast}
            />
          </ErrorBoundary>
        </div>
      )}

      {/* Phase 8 Production Admin Modal */}
      <ErrorBoundary sectionName="Production Admin Center">
        <ProductionAdminModal
          isOpen={isProdAdminOpen}
          onClose={() => setIsProdAdminOpen(false)}
          showToast={showToast}
          currentRole={role}
        />
      </ErrorBoundary>

      {/* 1-Click Publish Modal */}
      <ErrorBoundary sectionName="Publish Modal">
        <PublishModal
          isOpen={isPublishModalOpen}
          onClose={() => setIsPublishModalOpen(false)}
          showToast={showToast}
          role={role}
        />
      </ErrorBoundary>

      {/* TICOSO Asset Media Library Modal */}
      <ErrorBoundary sectionName="Media Library Modal">
        <MediaLibraryModal
          isOpen={isMediaLibraryOpen}
          onClose={closeMediaLibrary}
          showToast={showToast}
          onSelectAsset={(url) => {
            if (mediaSelectCallback) {
              mediaSelectCallback(url);
              showToast('Media asset selected and applied!');
            }
            closeMediaLibrary();
          }}
        />
      </ErrorBoundary>
    </>
  );
};
