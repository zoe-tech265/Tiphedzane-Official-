/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { useAuth } from '../../context/AuthContext';
import { OFFICIAL_TICOSO_LOGO } from '../GlobalComponents';
import { EditorMode, ViewportMode, UserRole, AutoSaveStatus, EditableSection } from './types';
import { SITE_ROUTES, GLOBAL_EDITABLE_SECTIONS } from '../../config/routesRegistry';

interface BuilderToolbarProps {
  mode: EditorMode;
  setMode: (mode: EditorMode) => void;
  viewport: ViewportMode;
  setViewport: (vp: ViewportMode) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  saveStatus: AutoSaveStatus;
  lastSavedTime: string | null;
  newLeadsCount: number;
  activeSection: EditableSection;
  setActiveSection: (section: EditableSection) => void;
  onOpenPublishModal: () => void;
  onOpenProductionAdminModal?: () => void;
  onCloseStudio: () => void;
}

export const BuilderToolbar: React.FC<BuilderToolbarProps> = ({
  mode,
  setMode,
  viewport,
  setViewport,
  role,
  setRole,
  saveStatus,
  lastSavedTime,
  newLeadsCount,
  activeSection,
  setActiveSection,
  onOpenPublishModal,
  onOpenProductionAdminModal,
  onCloseStudio,
}) => {
  const { user: authUser, logout, role: activeAuthRole } = useAuth();
  const {
    activePreviewTab,
    setActivePreviewTab,
    setIsInspectorOpen,
    undo,
    redo,
    canUndo,
    canRedo,
    historyEntries,
    historyIndex,
    restoreHistorySnapshot,
    openMediaLibrary,
    activeEditors,
    liveSyncStatus
  } = useContent();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Group pages by category dynamically
  const categories = Array.from(new Set(SITE_ROUTES.map((r) => r.category)));

  return (
    <header className="sticky top-0 z-50 bg-[#075E54] text-white shadow-xl border-b border-[#054c44] px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 sm:gap-4 select-none">
      {/* Brand Logo & Title */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-inner shrink-0 border border-emerald-400/30">
          <img src={OFFICIAL_TICOSO_LOGO} alt="TICOSO Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
        </div>
        <div className="hidden sm:flex flex-col text-left">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-sm sm:text-base leading-tight tracking-tight text-white">
              TICOSO Visual CMS
            </span>
            <span className="bg-[#25D366]/20 text-[#25D366] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#25D366]/30">
              Live Studio
            </span>
          </div>
          <span className="text-[11px] text-emerald-200 font-medium">
            Visual Website Builder & Editor
          </span>
        </div>
      </div>

      {/* Editor Menu Dropdown (Generated from React Routes) */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="bg-black/30 hover:bg-black/40 text-white font-extrabold px-3 py-1.5 rounded-xl border border-white/20 text-xs sm:text-sm flex items-center gap-2 shadow-inner transition-all cursor-pointer"
        >
          <Icons.Layers className="w-4 h-4 text-[#25D366]" />
          <span>Editor Menu</span>
          <Icons.ChevronDown className={`w-3.5 h-3.5 text-emerald-300 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} />
        </button>

        {isMenuOpen && (
          <div className="absolute top-full left-0 mt-2 w-72 sm:w-80 bg-slate-900 border border-slate-700 text-white rounded-2xl shadow-2xl p-3 z-50 space-y-3 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider">Website Routes & Sections</span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="text-slate-400 hover:text-white text-xs p-1"
              >
                <Icons.X className="w-4 h-4" />
              </button>
            </div>

            {/* Global Sections (Navigation, Footer, Settings, Inbox) */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block px-2">Global Sections</span>
              <div className="grid grid-cols-2 gap-1.5">
                {GLOBAL_EDITABLE_SECTIONS.map((item) => {
                  const IconComp = (Icons as unknown as Record<string, React.FC<{ className?: string }>>)[item.iconName] || Icons.FileText;
                  const isActive = activeSection === item.section;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveSection(item.section);
                        setIsMenuOpen(false);
                      }}
                      className={`p-2 rounded-xl text-left text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                        isActive ? 'bg-[#25D366] text-[#075E54] shadow-md' : 'bg-slate-800/80 hover:bg-slate-800 text-slate-200'
                      }`}
                    >
                      <IconComp className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* React Route Pages Grouped by Category */}
            {categories.map((cat) => {
              const pages = SITE_ROUTES.filter((r) => r.category === cat);
              return (
                <div key={cat} className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block px-2">{cat}</span>
                  <div className="space-y-1">
                    {pages.map((p) => {
                      const IconComp = (Icons as unknown as Record<string, React.FC<{ className?: string }>>)[p.iconName] || Icons.FileText;
                      const isActivePage = activePreviewTab === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setActivePreviewTab(p.id);
                            if (p.editableSections.length > 0) {
                              setActiveSection(p.editableSections[0]);
                            }
                            setIsInspectorOpen(true);
                            setIsMenuOpen(false);
                          }}
                          className={`w-full p-2 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer group ${
                            isActivePage 
                              ? 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-300' 
                              : 'bg-slate-800/60 hover:bg-slate-800 text-slate-200 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <IconComp className={`w-3.5 h-3.5 shrink-0 ${isActivePage ? 'text-emerald-400' : 'text-slate-400 group-hover:text-emerald-400'}`} />
                            <span className="truncate font-bold">{p.name}</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-500 group-hover:text-emerald-300">{p.path}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Center Controls: Mode Toggle, History, Media Library & Viewport Switcher */}
      <div className="flex items-center gap-2 sm:gap-3 bg-black/20 p-1 rounded-xl border border-white/10 backdrop-blur-sm">
        {/* Undo / Redo History Controls */}
        <div className="flex items-center bg-black/30 p-0.5 rounded-lg border border-white/10 text-emerald-100">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            className={`p-1.5 rounded-md transition-all cursor-pointer ${
              canUndo ? 'hover:bg-white/20 hover:text-white text-emerald-100' : 'opacity-40 cursor-not-allowed text-slate-400'
            }`}
            title="Undo Edit (Ctrl+Z)"
          >
            <Icons.Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            className={`p-1.5 rounded-md transition-all cursor-pointer ${
              canRedo ? 'hover:bg-white/20 hover:text-white text-emerald-100' : 'opacity-40 cursor-not-allowed text-slate-400'
            }`}
            title="Redo Edit (Ctrl+Shift+Z)"
          >
            <Icons.Redo2 className="w-4 h-4" />
          </button>

          {/* History Revision Log Dropdown */}
          <div className="relative border-l border-white/10 pl-1">
            <button
              type="button"
              onClick={() => setIsHistoryOpen(!isHistoryOpen)}
              className="px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 hover:bg-white/10 transition-colors"
              title="View History & Revisions"
            >
              <Icons.History className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden xl:inline font-mono text-[10px]">Rev {historyIndex + 1}/{historyEntries.length}</span>
            </button>

            {isHistoryOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-slate-900 border border-slate-700 text-white rounded-2xl shadow-2xl p-3 z-50 space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs font-bold text-emerald-400">
                  <span>Revision History Log</span>
                  <button type="button" onClick={() => setIsHistoryOpen(false)} className="text-slate-400 hover:text-white">
                    <Icons.X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                  {historyEntries.map((entry, idx) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => {
                        restoreHistorySnapshot(idx);
                        setIsHistoryOpen(false);
                      }}
                      className={`w-full p-2 rounded-xl text-left text-xs flex items-center justify-between cursor-pointer transition-all ${
                        idx === historyIndex
                          ? 'bg-emerald-600 text-white font-bold shadow-xs'
                          : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      <span className="truncate pr-2">{entry.label}</span>
                      <span className="text-[10px] font-mono opacity-70 shrink-0">{entry.timestamp}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Media Library Asset Manager Button */}
        <button
          type="button"
          onClick={() => openMediaLibrary()}
          className="bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
          title="Open TICOSO Media Library"
        >
          <Icons.FolderKanban className="w-3.5 h-3.5 text-[#25D366]" />
          <span className="hidden lg:inline">Media Library</span>
        </button>

        {/* View / Edit Mode Switcher */}
        <div className="flex items-center bg-black/30 p-0.5 rounded-lg border border-white/10">
          <button
            type="button"
            onClick={() => setMode('edit')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              mode === 'edit'
                ? 'bg-[#25D366] text-[#075E54] shadow-md'
                : 'text-emerald-100 hover:text-white hover:bg-white/10'
            }`}
            title="Interactive Visual Editing Mode"
          >
            <Icons.Pencil className="w-3.5 h-3.5" />
            <span>Edit Mode</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('view')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              mode === 'view'
                ? 'bg-white text-slate-900 shadow-md'
                : 'text-emerald-100 hover:text-white hover:bg-white/10'
            }`}
            title="Preview Website Mode"
          >
            <Icons.Eye className="w-3.5 h-3.5" />
            <span>Preview Mode</span>
          </button>
        </div>

        {/* Viewport Modes */}
        <div className="hidden md:flex items-center bg-black/30 p-0.5 rounded-lg border border-white/10 text-emerald-100">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            className={`p-1.5 rounded-md transition-all cursor-pointer ${
              viewport === 'desktop' ? 'bg-white/20 text-white font-bold' : 'hover:text-white'
            }`}
            title="Desktop View (100%)"
          >
            <Icons.Monitor className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewport('tablet')}
            className={`p-1.5 rounded-md transition-all cursor-pointer ${
              viewport === 'tablet' ? 'bg-white/20 text-white font-bold' : 'hover:text-white'
            }`}
            title="Tablet View (768px)"
          >
            <Icons.Tablet className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            className={`p-1.5 rounded-md transition-all cursor-pointer ${
              viewport === 'mobile' ? 'bg-white/20 text-white font-bold' : 'hover:text-white'
            }`}
            title="Mobile View (375px)"
          >
            <Icons.Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right Side Actions: Status, Inbox, Role, Publish, Close */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Phase S5: Live Database Sync Status & Active Editors Presence */}
        <div className="hidden xl:flex items-center gap-2">
          {/* Active Editors Presence */}
          {activeEditors && activeEditors.length > 0 && (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/90 border border-emerald-500/40 text-xs shadow-xs"
              title={`Simultaneous Editors Active: ${activeEditors.map((e) => e.user).join(', ')}`}
            >
              <Icons.Users className="w-3.5 h-3.5 text-[#25D366] animate-pulse" />
              <span className="text-emerald-200 font-bold text-[11px]">
                {activeEditors.length} Active {activeEditors.length === 1 ? 'Editor' : 'Editors'}
              </span>
            </div>
          )}

          {/* Instant Database Auto-Save Badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/30 border border-white/10 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${
                liveSyncStatus === 'saving'
                  ? 'bg-amber-400 animate-ping'
                  : saveStatus === 'unsaved'
                  ? 'bg-amber-400 animate-pulse'
                  : 'bg-[#25D366]'
              }`}
            />
            <span className="text-emerald-100 font-bold text-[11px] flex items-center gap-1">
              <Icons.Database className="w-3 h-3 text-[#25D366]" />
              {liveSyncStatus === 'saving'
                ? 'Syncing to System...'
                : 'Live Database Synced'}
            </span>
          </div>
        </div>

        {/* User Account & Role Badge */}
        <div className="hidden lg:flex items-center gap-2 bg-black/30 px-2.5 py-1 rounded-xl border border-white/10 text-xs">
          <div className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-black text-[10px] flex items-center justify-center border border-white/20">
            {authUser?.name ? authUser.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="flex flex-col text-left">
            <span className="font-bold text-white text-[11px] leading-tight max-w-[120px] truncate">
              {authUser?.name || authUser?.email || 'Logged In User'}
            </span>
            <span className="text-[9px] font-mono text-emerald-300 font-bold uppercase">
              {role}
            </span>
          </div>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="bg-transparent text-emerald-200 font-bold text-xs border-none outline-none cursor-pointer pl-1 hover:text-white"
            title="Switch Active Permissions Role"
          >
            <option value="Developer" className="bg-slate-900 text-white">Developer</option>
            <option value="Administrator" className="bg-slate-900 text-white">Administrator</option>
            <option value="Editor" className="bg-slate-900 text-white">Editor</option>
            <option value="Content Manager" className="bg-slate-900 text-white">Content Manager</option>
            <option value="Viewer" className="bg-slate-900 text-white">Viewer</option>
          </select>
        </div>

        {/* System Logout Button */}
        <button
          type="button"
          onClick={() => logout()}
          className="p-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/40 border border-rose-500/30 text-rose-200 transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
          title="Sign Out from Authentication"
        >
          <Icons.LogOut className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">Sign Out</span>
        </button>

        {/* Inbox Button */}
        <button
          type="button"
          onClick={() => setActiveSection(activeSection === 'inbox' ? 'hero' : 'inbox')}
          className={`relative px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
            activeSection === 'inbox'
              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
              : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
          }`}
          title="Leads Inbox & Submissions"
        >
          <Icons.Inbox className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Inbox</span>
          {newLeadsCount > 0 && (
            <span className="ml-0.5 bg-rose-500 text-white text-[10px] font-extrabold px-1.5 py-0.2 rounded-full border border-white/30">
              {newLeadsCount}
            </span>
          )}
        </button>

        {/* Phase 8 Production Admin Center */}
        {onOpenProductionAdminModal && (
          <button
            type="button"
            onClick={onOpenProductionAdminModal}
            className="p-1.5 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
            title="Phase 8 Production Admin (Users, Logs, Backups, Security, SEO)"
          >
            <Icons.ShieldCheck className="w-4 h-4 text-[#25D366]" />
            <span className="hidden xl:inline text-xs font-bold">Prod Admin</span>
          </button>
        )}

        {/* Developer Settings - STRICTLY VISIBLE ONLY TO DEVELOPER ROLE */}
        {role === 'Developer' && (
          <button
            type="button"
            onClick={() => setActiveSection(activeSection === 'developer' ? 'hero' : 'developer')}
            className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
              activeSection === 'developer'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
            }`}
            title="Developer Settings (Developer Role Only)"
          >
            <Icons.Code2 className="w-4 h-4" />
          </button>
        )}

        {/* 1-Click Publish Button */}
        <button
          type="button"
          onClick={onOpenPublishModal}
          className="bg-[#25D366] hover:bg-[#20bd5a] text-[#075E54] font-extrabold px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 shadow-lg transition-all active:scale-95 cursor-pointer"
        >
          <Icons.UploadCloud className="w-4 h-4" />
          <span>Publish Website</span>
        </button>

        {/* Close / Exit Studio */}
        <button
          type="button"
          onClick={onCloseStudio}
          className="p-1.5 rounded-xl bg-white/10 hover:bg-rose-500/80 text-white transition-all cursor-pointer"
          title="Exit Visual Studio"
        >
          <Icons.X className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
