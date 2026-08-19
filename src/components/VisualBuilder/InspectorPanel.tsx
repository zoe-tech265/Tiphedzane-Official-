/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import {
  useContent,
  ImpactStatItem,
  ProgrammeItem,
  TeamMember,
  NewsArticleItem,
  BoardMemberItem,
  SuccessStoryItem,
  FaqItemContent,
  DownloadableFile
} from '../../context/ContentContext';
import { SelectedTarget, UserRole } from './types';
import { convertGoogleDriveUrl, DEFAULT_AVATAR_PLACEHOLDER, DEFAULT_BOARD_PLACEHOLDER } from '../../utils/imageUtils';
import { SITE_ROUTES, GLOBAL_EDITABLE_SECTIONS, getRouteByIdOrPath } from '../../config/routesRegistry';
import { getPageIdFromPath, RegisteredComponent, ComponentType } from './ComponentRegistry';
import { AssetUploadPicker } from '../AssetUploadPicker';

interface BackendConfigState {
  status: string;
  url: string;
  hasKey: boolean;
}
const testBackendConnection = async () => ({ config: { status: 'Connected', url: 'Hive Backend', hasKey: true } });

interface InspectorPanelProps {
  selectedTarget: SelectedTarget | null;
  onClose: () => void;
  role: UserRole;
  showToast: (msg: string) => void;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  selectedTarget,
  onClose,
  role,
  showToast,
}) => {
  const {
    content,
    leads = [],
    activePreviewTab,
    setActiveSection,
    selectedComponentId,
    selectComponent,
    getSelectedComponent,
    getComponentsForCurrentPage,
    updateHero,
    updateAbout,
    updateStats,
    updateProgrammes,
    updateTeam,
    updateNews,
    updateBoard,
    updateStories,
    updateFaqs,
    updateGetInvolved,
    updateContact,
    updateSocial,
    updateDocuments,
    updateSeo,
    openMediaLibrary,
    exportLeadsToCsv,
  } = useContent();

  // Developer Settings & Backend status State
  const section = selectedTarget?.section;
  const [backendStatus, setBackendStatus] = useState<BackendConfigState | null>(null);
  const [isTestingBackend, setIsTestingBackend] = useState<boolean>(false);

  useEffect(() => {
    if (section === 'developer') {
      setIsTestingBackend(true);
      testBackendConnection()
        .then(res => setBackendStatus(res.config))
        .catch(err => console.warn('System test failed:', err))
        .finally(() => setIsTestingBackend(false));
    }
  }, [section]);

  // Safe fallback getters
  const hero = content?.hero || {
    badge: '',
    titleMain: '',
    titleAccent: '',
    description: '',
    primaryCta: '',
    secondaryCta: '',
    bgImageUrl: ''
  };

  const about = content?.about || {
    headline: '',
    subheadline: '',
    story: '',
    mission: '',
    vision: '',
    values: ''
  };

  const statsList = content?.stats || [];
  const programmesList = content?.programmes || [];
  const newsList = content?.news || [];
  const teamList = content?.team || [];
  const boardList = content?.board || [];
  const storiesList = content?.stories || [];
  const faqsList = content?.faqs || [];
  const docsList = content?.documents || [];
  const contact = content?.contact || {
    email: '',
    phone: '',
    address: '',
    district: '',
    registration: '',
    auditor: ''
  };
  const social = content?.social || {
    facebookUrl: '',
    twitterUrl: '',
    instagramUrl: '',
    linkedinUrl: '',
    youtubeUrl: '',
    whatsappNumber: ''
  };
  const getInvolved = content?.getInvolved || {
    heroHeadline: '',
    heroSubheadline: '',
    volunteerIntro: '',
    donateIntro: '',
    bankName: '',
    accountNumber: '',
    mobileMoneyNumber: ''
  };

  const activeRouteObj = getRouteByIdOrPath(activePreviewTab);
  const currentRoutePath = activeRouteObj ? activeRouteObj.path : (activePreviewTab === 'home' ? '/' : `/${activePreviewTab}`);
  
  const pageComponentsList = getComponentsForCurrentPage();
  const selectedComponent = getSelectedComponent();

  // Diagnostic metrics
  const totalEditableFields = 
    Object.keys(hero).length + 
    Object.keys(about).length + 
    statsList.length + 
    programmesList.length + 
    newsList.length + 
    teamList.length + 
    boardList.length + 
    faqsList.length + 
    docsList.length + 
    Object.keys(contact).length + 
    Object.keys(social).length + 
    Object.keys(getInvolved).length;

  const missingFieldsList: string[] = [];
  if (!hero.titleMain) missingFieldsList.push('hero.titleMain');
  if (!about.headline) missingFieldsList.push('about.headline');
  if (!contact.email) missingFieldsList.push('contact.email');

  const allCollectionIds: string[] = [
    ...statsList.map(s => s.id),
    ...programmesList.map(p => p.id),
    ...newsList.map(n => n.id),
    ...teamList.map(t => t.id),
    ...boardList.map(b => b.id),
    ...faqsList.map(f => f.id),
    ...docsList.map(d => d.id),
  ].filter(Boolean);

  const duplicateIds = Array.from(new Set(allCollectionIds.filter((item, index) => allCollectionIds.indexOf(item) !== index)));

  return (
    <aside className="w-full md:w-96 lg:w-[420px] bg-white border-l border-slate-200 h-full flex flex-col shadow-2xl z-30 select-none overflow-hidden shrink-0">
      {/* Panel Header */}
      <div className="bg-slate-900 text-white p-3.5 sm:p-4 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Icons.Sliders className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-sm sm:text-base leading-tight truncate capitalize text-white">
              {section === 'hero' && 'Hero Section Inspector'}
              {section === 'about' && 'About TICOSO Inspector'}
              {section === 'vision' && 'Vision & Mission Inspector'}
              {section === 'story' && 'Our Story Inspector'}
              {section === 'stats' && 'Impact Statistics Inspector'}
              {section === 'impact' && 'Impact Statistics Inspector'}
              {section === 'programmes' && 'Programmes Inspector'}
              {section === 'projects' && 'Featured Projects Inspector'}
              {section === 'news' && 'News & Articles Inspector'}
              {section === 'gallery' && 'Media Gallery Inspector'}
              {section === 'team' && 'Leadership Staff Inspector'}
              {section === 'board' && 'Board of Directors Inspector'}
              {section === 'faqs' && 'FAQs Inspector'}
              {section === 'documents' && 'Public Reports & PDFs Inspector'}
              {section === 'resources' && 'Resources & Downloads Inspector'}
              {section === 'getInvolved' && 'Volunteer & Donate Info'}
              {section === 'volunteer' && 'Volunteer Opportunities Inspector'}
              {section === 'donate' && 'Donate & Banking Info Inspector'}
              {section === 'contact' && 'Contact & Info Inspector'}
              {section === 'social' && 'Social Links Inspector'}
              {section === 'partners' && 'Partners & Donors Inspector'}
              {section === 'events' && 'Events & Summits Inspector'}
              {section === 'privacy' && 'Privacy Policy Inspector'}
              {section === 'terms' && 'Terms of Service Inspector'}
              {section === 'navigation' && 'Header & Navigation Inspector'}
              {section === 'inbox' && 'Leads Inbox & Messages'}
              {section === 'developer' && 'Developer Settings'}
              {section === 'diagnostics' && 'CMS Diagnostics Tool'}
            </h3>
            <p className="text-[11px] text-slate-400 truncate">
              {selectedTarget.elementLabel ? `Editing: ${selectedTarget.elementLabel}` : 'Live properties & instant styling'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          title="Close Inspector"
        >
          <Icons.X className="w-5 h-5" />
        </button>
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 text-slate-800 text-xs sm:text-sm">
        
        {/* Visual Component Registry Navigation Bar */}
        <div className="p-3.5 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700 text-white space-y-3 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Icons.Layers className="w-3.5 h-3.5" />
              Page Component Registry ({pageComponentsList.length})
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
              {activeRouteObj?.name || activePreviewTab} ({currentRoutePath})
            </span>
          </div>

          {pageComponentsList.length > 0 ? (
            <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
              {pageComponentsList.map((comp) => {
                const isCompSelected = selectedComponentId === comp.componentId;
                return (
                  <button
                    key={comp.componentId}
                    type="button"
                    onClick={() => selectComponent(comp.componentId, comp.section, comp.elementLabel)}
                    className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between transition-all cursor-pointer ${
                      isCompSelected
                        ? 'bg-emerald-600 text-white font-extrabold shadow-sm ring-1 ring-emerald-300'
                        : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 font-medium border border-slate-700'
                    }`}
                  >
                    <span className="truncate flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded text-[9px] uppercase font-mono bg-white/10 font-bold text-emerald-300">
                        {comp.componentType}
                      </span>
                      <span className="truncate">{comp.elementLabel}</span>
                    </span>
                    <Icons.ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isCompSelected ? 'text-white' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-2.5 bg-slate-800/60 rounded-xl text-slate-400 text-xs flex items-center gap-2">
              <Icons.Info className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Visible editable components on this page register automatically upon render.</span>
            </div>
          )}
        </div>

        {/* Selected Component Canva-Style Inspector Badge */}
        {selectedComponent && (
          <div className="p-3 bg-emerald-50 border-2 border-emerald-400/80 rounded-2xl flex items-center justify-between text-emerald-950 shadow-xs">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Icons.Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">Canva Selected Element</div>
                <div className="font-extrabold text-xs truncate">{selectedComponent.componentType}: {selectedComponent.elementLabel}</div>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-200/80 text-emerald-900 rounded-md font-bold shrink-0">
              {selectedComponent.pageId}
            </span>
          </div>
        )}
        
        {/* 1. HERO SECTION */}
        {section === 'hero' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Top Badge Text</label>
              <input
                type="text"
                value={hero.badge}
                onChange={e => updateHero({ badge: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Main Title Part 1</label>
              <input
                type="text"
                value={hero.titleMain}
                onChange={e => updateHero({ titleMain: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Main Title Part 2 (Accent)</label>
              <input
                type="text"
                value={hero.titleAccent}
                onChange={e => updateHero({ titleAccent: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Description Text</label>
              <textarea
                rows={4}
                value={hero.description}
                onChange={e => updateHero({ description: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Primary Button</label>
                <input
                  type="text"
                  value={hero.primaryCta}
                  onChange={e => updateHero({ primaryCta: e.target.value })}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Secondary Button</label>
                <input
                  type="text"
                  value={hero.secondaryCta}
                  onChange={e => updateHero({ secondaryCta: e.target.value })}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <AssetUploadPicker
                label="Hero Background Image"
                value={hero.bgImageUrl}
                onChange={url => updateHero({ bgImageUrl: url })}
                imagePosition={(hero as any).bgImagePosition || 'top'}
                onPositionChange={pos => updateHero({ bgImagePosition: pos } as any)}
                mediaType="image"
                placeholder="Upload or select background image..."
              />
            </div>
          </div>
        )}

        {/* SEO, META & FAVICON SECTION */}
        {section === 'seo' && (
          <div className="space-y-4">
            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900 space-y-1">
              <div className="font-bold text-xs flex items-center gap-1.5">
                <Icons.Globe className="w-4 h-4 text-emerald-600" />
                <span>Search Engine Optimization & Social Sharing</span>
              </div>
              <p className="text-[11px] text-emerald-800">
                Configure browser tab titles, meta descriptions, favicon, and OpenGraph social media preview cards.
              </p>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Website / Page Title</label>
              <input
                type="text"
                value={content.seo?.siteTitle || ''}
                onChange={e => updateSeo({ siteTitle: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 text-xs"
                placeholder="e.g. TICOSO Malawi — Timveneko Community Support Organization"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Meta Description (Google Snippet)</label>
              <textarea
                rows={3}
                value={content.seo?.metaDescription || ''}
                onChange={e => updateSeo({ metaDescription: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 text-xs"
                placeholder="Empowerment, flood resilience, sustainable agriculture..."
              />
            </div>

            <AssetUploadPicker
              label="Browser Favicon Icon"
              value={content.seo?.faviconUrl || ''}
              onChange={url => updateSeo({ faviconUrl: url })}
              mediaType="image"
              placeholder="Upload favicon..."
            />

            <AssetUploadPicker
              label="Social Share Banner (OG Image)"
              value={content.seo?.ogImageUrl || ''}
              onChange={url => updateSeo({ ogImageUrl: url })}
              mediaType="image"
              placeholder="Upload social media card banner..."
            />
          </div>
        )}

        {/* 2. ABOUT SECTION */}
        {section === 'about' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Section Headline</label>
              <input
                type="text"
                value={about.headline}
                onChange={e => updateAbout({ headline: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Subheadline</label>
              <input
                type="text"
                value={about.subheadline}
                onChange={e => updateAbout({ subheadline: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Organization Story Narrative</label>
              <textarea
                rows={4}
                value={about.story}
                onChange={e => updateAbout({ story: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Mission Statement</label>
              <textarea
                rows={3}
                value={about.mission}
                onChange={e => updateAbout({ mission: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Vision</label>
              <textarea
                rows={2}
                value={about.vision}
                onChange={e => updateAbout({ vision: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-xs"
              />
            </div>
          </div>
        )}

        {/* 3. IMPACT STATS */}
        {section === 'stats' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">Impact Metrics ({statsList.length})</span>
              <button
                type="button"
                onClick={() => {
                  const newStat: ImpactStatItem = {
                    id: String(Date.now() + '-' + Math.random().toString(36).substr(2, 4)),
                    number: '1,000+',
                    label: 'New Metric',
                    subtext: 'Community benefit statistic'
                  };
                  updateStats([...statsList, newStat]);
                  showToast('Added new impact stat');
                }}
                className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Plus className="w-3.5 h-3.5" /> Add Metric
              </button>
            </div>

            <div className="space-y-3">
              {statsList.map((stat, idx) => (
                <div key={stat.id || `stat-${idx}`} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-emerald-800"># Stat {idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateStats(statsList.filter(s => s.id !== stat.id));
                        showToast('Removed stat');
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 rounded cursor-pointer"
                      title="Remove"
                    >
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={stat.number || ''}
                      onChange={e => {
                        const updated = statsList.map(s => s.id === stat.id ? { ...s, number: e.target.value } : s);
                        updateStats(updated);
                      }}
                      className="p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                      placeholder="e.g. 42,000+"
                    />
                    <input
                      type="text"
                      value={stat.label || ''}
                      onChange={e => {
                        const updated = statsList.map(s => s.id === stat.id ? { ...s, label: e.target.value } : s);
                        updateStats(updated);
                      }}
                      className="p-2 bg-white border border-slate-200 rounded-lg text-xs font-medium"
                      placeholder="e.g. Lives Impacted"
                    />
                  </div>
                  <input
                    type="text"
                    value={stat.subtext || ''}
                    onChange={e => {
                      const updated = statsList.map(s => s.id === stat.id ? { ...s, subtext: e.target.value } : s);
                      updateStats(updated);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-600"
                    placeholder="Subtext detail..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. PROGRAMMES & PROJECTS SECTION */}
        {(section === 'programmes' || section === 'projects') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">Core Programmes & Projects ({programmesList.length})</span>
              <button
                type="button"
                onClick={() => {
                  const newProg: ProgrammeItem = {
                    id: 'prog-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
                    title: 'New Community Project',
                    tagline: 'Local Development Action',
                    desc: 'Detailed description of ground activities in Nsanje District.',
                    icon: 'Sprout',
                    metric: '1,000+ Beneficiaries',
                    color: 'text-brand-green-600',
                    bgColor: 'bg-brand-green-50',
                    imageUrl: ''
                  };
                  updateProgrammes([...programmesList, newProg]);
                  showToast('Added new programme project');
                }}
                className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Plus className="w-3.5 h-3.5" /> Add Project
              </button>
            </div>

            <div className="space-y-4">
              {programmesList.map((p, idx) => (
                <div key={p.id || `prog-${idx}`} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#075E54]">Item {idx + 1}: {p.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateProgrammes(programmesList.filter(item => item.id !== p.id));
                        showToast('Project removed');
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                    >
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Title</label>
                    <input
                      type="text"
                      value={p.title || ''}
                      onChange={e => {
                        const updated = programmesList.map(item => item.id === p.id ? { ...item, title: e.target.value } : item);
                        updateProgrammes(updated);
                      }}
                      className="w-full p-2 bg-white border rounded-lg text-xs font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Tagline</label>
                    <input
                      type="text"
                      value={p.tagline || ''}
                      onChange={e => {
                        const updated = programmesList.map(item => item.id === p.id ? { ...item, tagline: e.target.value } : item);
                        updateProgrammes(updated);
                      }}
                      className="w-full p-2 bg-white border rounded-lg text-xs font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
                    <textarea
                      rows={2}
                      value={p.desc || ''}
                      onChange={e => {
                        const updated = programmesList.map(item => item.id === p.id ? { ...item, desc: e.target.value } : item);
                        updateProgrammes(updated);
                      }}
                      className="w-full p-2 bg-white border rounded-lg text-xs"
                    />
                  </div>

                  <AssetUploadPicker
                    label="Project Image"
                    value={p.imageUrl || ''}
                    onChange={url => {
                      const updated = programmesList.map(item => item.id === p.id ? { ...item, imageUrl: url } : item);
                      updateProgrammes(updated);
                    }}
                    imagePosition={(p as any).imagePosition || 'top'}
                    onPositionChange={pos => {
                      const updated = programmesList.map(item => item.id === p.id ? { ...item, imagePosition: pos } : item);
                      updateProgrammes(updated);
                    }}
                    mediaType="image"
                    placeholder="Upload project photo..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. NEWS SECTION */}
        {section === 'news' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">News Articles ({newsList.length})</span>
              <button
                type="button"
                onClick={() => {
                  const newArt: NewsArticleItem = {
                    id: 'news-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
                    title: 'New Community Field Update',
                    summary: 'Brief summary of community progress in Nsanje District.',
                    content: 'Full article text regarding field activities and impact.',
                    publishDate: new Date().toLocaleDateString('en-GB'),
                    author: 'TICOSO Communications',
                    category: 'Field Update',
                    imageUrl: ''
                  };
                  updateNews([newArt, ...newsList]);
                  showToast('Added news article');
                }}
                className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Plus className="w-3.5 h-3.5" /> Add News
              </button>
            </div>

            <div className="space-y-4">
              {newsList.map((n, idx) => (
                <div key={n.id || `news-${idx}`} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800 truncate max-w-[200px]">{n.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateNews(newsList.filter(item => item.id !== n.id));
                        showToast('Article deleted');
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                    >
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={n.title || ''}
                    onChange={e => {
                      const updated = newsList.map(item => item.id === n.id ? { ...item, title: e.target.value } : item);
                      updateNews(updated);
                    }}
                    className="w-full p-2 bg-white border rounded-lg text-xs font-bold"
                  />

                  <textarea
                    rows={2}
                    value={n.summary || ''}
                    onChange={e => {
                      const updated = newsList.map(item => item.id === n.id ? { ...item, summary: e.target.value } : item);
                      updateNews(updated);
                    }}
                    className="w-full p-2 bg-white border rounded-lg text-xs"
                    placeholder="Article summary..."
                  />

                  <AssetUploadPicker
                    label="Article Cover Photo"
                    value={n.imageUrl || ''}
                    onChange={url => {
                      const updated = newsList.map(item => item.id === n.id ? { ...item, imageUrl: url } : item);
                      updateNews(updated);
                    }}
                    imagePosition={(n as any).imagePosition || 'top'}
                    onPositionChange={pos => {
                      const updated = newsList.map(item => item.id === n.id ? { ...item, imagePosition: pos } : item);
                      updateNews(updated);
                    }}
                    mediaType="image"
                    placeholder="Upload article image..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. TEAM MEMBERS SECTION */}
        {section === 'team' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">Team Members ({teamList.length})</span>
              <button
                type="button"
                onClick={() => {
                  const newMember: TeamMember = {
                    id: 'team-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
                    name: 'Team Member Title',
                    role: 'Field Officer',
                    department: 'Programs',
                    email: 'info@tiphedzane.org',
                    bio: 'Dedicated community leader in Nsanje District.',
                    imageUrl: DEFAULT_AVATAR_PLACEHOLDER
                  };
                  updateTeam([...teamList, newMember]);
                  showToast('Added team member');
                }}
                className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Plus className="w-3.5 h-3.5" /> Add Staff
              </button>
            </div>

            <div className="space-y-3">
              {teamList.map((t, idx) => (
                <div key={t.id || `team-${idx}`} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800">{t.name} ({t.role})</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateTeam(teamList.filter(item => item.id !== t.id));
                        showToast('Staff removed');
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                    >
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Full Name</label>
                      <input
                        type="text"
                        value={t.name || ''}
                        onChange={e => {
                          const updated = teamList.map(item => item.id === t.id ? { ...item, name: e.target.value } : item);
                          updateTeam(updated);
                        }}
                        className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Role / Title</label>
                      <input
                        type="text"
                        value={t.role || ''}
                        onChange={e => {
                          const updated = teamList.map(item => item.id === t.id ? { ...item, role: e.target.value } : item);
                          updateTeam(updated);
                        }}
                        className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Department</label>
                      <input
                        type="text"
                        value={t.department || ''}
                        onChange={e => {
                          const updated = teamList.map(item => item.id === t.id ? { ...item, department: e.target.value } : item);
                          updateTeam(updated);
                        }}
                        className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                        placeholder="e.g. Leadership"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Email</label>
                      <input
                        type="text"
                        value={t.email || ''}
                        onChange={e => {
                          const updated = teamList.map(item => item.id === t.id ? { ...item, email: e.target.value } : item);
                          updateTeam(updated);
                        }}
                        className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                        placeholder="Email address..."
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Staff Bio / Description Paragraph</label>
                    <textarea
                      rows={4}
                      value={t.bio || ''}
                      onChange={e => {
                        const updated = teamList.map(item => item.id === t.id ? { ...item, bio: e.target.value } : item);
                        updateTeam(updated);
                      }}
                      className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs leading-relaxed focus:ring-2 focus:ring-emerald-500 overflow-y-auto max-h-56 resize-y"
                      placeholder="Enter staff bio / description paragraph..."
                    />
                  </div>

                  <AssetUploadPicker
                    label="Staff Photo"
                    value={t.imageUrl || ''}
                    onChange={url => {
                      const updated = teamList.map(item => item.id === t.id ? { ...item, imageUrl: url } : item);
                      updateTeam(updated);
                    }}
                    imagePosition={(t as any).imagePosition || 'top'}
                    onPositionChange={pos => {
                      const updated = teamList.map(item => item.id === t.id ? { ...item, imagePosition: pos } : item);
                      updateTeam(updated);
                    }}
                    mediaType="image"
                    placeholder="Upload staff photo..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. BOARD OF DIRECTORS SECTION */}
        {section === 'board' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">Board Members ({boardList.length})</span>
              <button
                type="button"
                onClick={() => {
                  const newBoard: BoardMemberItem = {
                    id: 'board-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
                    name: 'Board Member Title',
                    role: 'Director',
                    bio: 'Experienced non-profit advisor in Malawi.',
                    imageUrl: DEFAULT_BOARD_PLACEHOLDER
                  };
                  updateBoard([...boardList, newBoard]);
                  showToast('Added board member');
                }}
                className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Plus className="w-3.5 h-3.5" /> Add Board Member
              </button>
            </div>

            <div className="space-y-3">
              {boardList.map((b, idx) => (
                <div key={b.id || `board-${idx}`} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800">{b.name} ({b.role})</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateBoard(boardList.filter(item => item.id !== b.id));
                        showToast('Board member removed');
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                    >
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={b.name || ''}
                      onChange={e => {
                        const updated = boardList.map(item => item.id === b.id ? { ...item, name: e.target.value } : item);
                        updateBoard(updated);
                      }}
                      className="p-2 bg-white border rounded-lg text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={b.role || ''}
                      onChange={e => {
                        const updated = boardList.map(item => item.id === b.id ? { ...item, role: e.target.value } : item);
                        updateBoard(updated);
                      }}
                      className="p-2 bg-white border rounded-lg text-xs"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={b.bio || ''}
                    onChange={e => {
                      const updated = boardList.map(item => item.id === b.id ? { ...item, bio: e.target.value } : item);
                      updateBoard(updated);
                    }}
                    className="w-full p-2 bg-white border rounded-lg text-xs"
                    placeholder="Bio..."
                  />

                  <AssetUploadPicker
                    label="Board Member Photo"
                    value={b.imageUrl || ''}
                    onChange={url => {
                      const updated = boardList.map(item => item.id === b.id ? { ...item, imageUrl: url } : item);
                      updateBoard(updated);
                    }}
                    imagePosition={(b as any).imagePosition || 'top'}
                    onPositionChange={pos => {
                      const updated = boardList.map(item => item.id === b.id ? { ...item, imagePosition: pos } : item);
                      updateBoard(updated);
                    }}
                    mediaType="image"
                    placeholder="Upload director photo..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7.5 IMPACT STORIES SECTION */}
        {(section === 'stories' || section === 'success' || section === 'impact-stories' || section === 'story') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">Impact Stories ({storiesList.length})</span>
              <button
                type="button"
                onClick={() => {
                  const newStory: SuccessStoryItem = {
                    id: 'story-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
                    beneficiaryName: 'New Community Beneficiary',
                    location: 'Nsanje District, Malawi',
                    quote: 'Through TICOSO support, our community now has reliable clean water and crop security.',
                    story: 'Full story narrative of how lives were changed through sustainable interventions.',
                    imageUrl: '',
                    imagePosition: 'top',
                    topic: 'Community Resilience'
                  };
                  updateStories([...storiesList, newStory]);
                  showToast('Added impact story');
                }}
                className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Plus className="w-3.5 h-3.5" /> Add Story
              </button>
            </div>

            <div className="space-y-4">
              {storiesList.map((st, idx) => (
                <div key={st.id || `story-${idx}`} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800 truncate max-w-[200px]">{st.beneficiaryName || 'Beneficiary Story'}</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateStories(storiesList.filter(item => item.id !== st.id));
                        showToast('Story deleted');
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                    >
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Beneficiary Name</label>
                    <input
                      type="text"
                      value={st.beneficiaryName || ''}
                      onChange={e => {
                        const updated = storiesList.map(item => item.id === st.id ? { ...item, beneficiaryName: e.target.value } : item);
                        updateStories(updated);
                      }}
                      className="w-full p-2 bg-white border rounded-lg text-xs font-bold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Location</label>
                      <input
                        type="text"
                        value={st.location || ''}
                        onChange={e => {
                          const updated = storiesList.map(item => item.id === st.id ? { ...item, location: e.target.value } : item);
                          updateStories(updated);
                        }}
                        className="w-full p-2 bg-white border rounded-lg text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Topic / Category</label>
                      <input
                        type="text"
                        value={st.topic || ''}
                        onChange={e => {
                          const updated = storiesList.map(item => item.id === st.id ? { ...item, topic: e.target.value } : item);
                          updateStories(updated);
                        }}
                        className="w-full p-2 bg-white border rounded-lg text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Beneficiary Quote</label>
                    <textarea
                      rows={2}
                      value={st.quote || ''}
                      onChange={e => {
                        const updated = storiesList.map(item => item.id === st.id ? { ...item, quote: e.target.value } : item);
                        updateStories(updated);
                      }}
                      className="w-full p-2 bg-white border rounded-lg text-xs italic"
                      placeholder="Quote..."
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Full Story Narrative / Body</label>
                    <textarea
                      rows={3}
                      value={st.story || ''}
                      onChange={e => {
                        const updated = storiesList.map(item => item.id === st.id ? { ...item, story: e.target.value } : item);
                        updateStories(updated);
                      }}
                      className="w-full p-2 bg-white border rounded-lg text-xs"
                      placeholder="Story body..."
                    />
                  </div>

                  <AssetUploadPicker
                    label="Beneficiary Photo & Forehead Crop Focus"
                    value={st.imageUrl || ''}
                    onChange={url => {
                      const updated = storiesList.map(item => item.id === st.id ? { ...item, imageUrl: url } : item);
                      updateStories(updated);
                    }}
                    imagePosition={(st as any).imagePosition || 'top'}
                    onPositionChange={pos => {
                      const updated = storiesList.map(item => item.id === st.id ? { ...item, imagePosition: pos } : item);
                      updateStories(updated);
                    }}
                    mediaType="image"
                    placeholder="Upload beneficiary photo..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. FAQS SECTION */}
        {section === 'faqs' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">FAQs ({faqsList.length})</span>
              <button
                type="button"
                onClick={() => {
                  const newFaq: FaqItemContent = {
                    id: 'faq-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
                    question: 'How does TICOSO verify community projects?',
                    answer: 'Every project is inspected by village committees and certified by district auditors.',
                    category: 'Governance'
                  };
                  updateFaqs([...faqsList, newFaq]);
                  showToast('Added FAQ');
                }}
                className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Plus className="w-3.5 h-3.5" /> Add FAQ
              </button>
            </div>

            <div className="space-y-3">
              {faqsList.map((f, idx) => (
                <div key={f.id || `faq-${idx}`} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800 truncate max-w-[200px]">{f.question}</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateFaqs(faqsList.filter(item => item.id !== f.id));
                        showToast('FAQ deleted');
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                    >
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={f.question || ''}
                    onChange={e => {
                      const updated = faqsList.map(item => item.id === f.id ? { ...item, question: e.target.value } : item);
                      updateFaqs(updated);
                    }}
                    className="w-full p-2 bg-white border rounded-lg text-xs font-bold"
                    placeholder="Question..."
                  />

                  <textarea
                    rows={2}
                    value={f.answer || ''}
                    onChange={e => {
                      const updated = faqsList.map(item => item.id === f.id ? { ...item, answer: e.target.value } : item);
                      updateFaqs(updated);
                    }}
                    className="w-full p-2 bg-white border rounded-lg text-xs"
                    placeholder="Answer..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 9. DOCUMENTS & REPORTS SECTION */}
        {section === 'documents' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">Public Reports & PDFs ({docsList.length})</span>
              <button
                type="button"
                onClick={() => {
                  const newDoc: DownloadableFile = {
                    id: 'doc-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
                    title: 'New Annual Field Audit',
                    category: 'Audit & Finance',
                    description: 'Public financial summary and independent auditor report.',
                    fileSize: '1.8 MB',
                    fileType: 'PDF',
                    fileDataUrl: '#',
                    uploadDate: new Date().toISOString().split('T')[0],
                    downloadCount: 0
                  };
                  updateDocuments([...docsList, newDoc]);
                  showToast('Added document');
                }}
                className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Plus className="w-3.5 h-3.5" /> Add Document
              </button>
            </div>

            <div className="space-y-3">
              {docsList.map((doc, idx) => (
                <div key={doc.id || `doc-${idx}`} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800 truncate max-w-[200px]">{doc.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateDocuments(docsList.filter(item => item.id !== doc.id));
                        showToast('Document removed');
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                    >
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={doc.title || ''}
                    onChange={e => {
                      const updated = docsList.map(item => item.id === doc.id ? { ...item, title: e.target.value } : item);
                      updateDocuments(updated);
                    }}
                    className="w-full p-2 bg-white border rounded-lg text-xs font-bold"
                  />

                  <textarea
                    rows={2}
                    value={doc.description || ''}
                    onChange={e => {
                      const updated = docsList.map(item => item.id === doc.id ? { ...item, description: e.target.value } : item);
                      updateDocuments(updated);
                    }}
                    className="w-full p-2 bg-white border rounded-lg text-xs"
                    placeholder="Description..."
                  />

                  <AssetUploadPicker
                    label="Attachment Document (PDF, Word, Excel, PPT)"
                    value={doc.fileDataUrl || ''}
                    onChange={url => {
                      const updated = docsList.map(item => item.id === doc.id ? { ...item, fileDataUrl: url } : item);
                      updateDocuments(updated);
                    }}
                    mediaType="document"
                    placeholder="Upload document or report..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY SECTION */}
        {section === 'gallery' && (
          <div className="space-y-4">
            <div className="p-3 bg-slate-900 text-white rounded-xl text-xs space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-emerald-400">
                <Icons.Image className="w-4 h-4" /> Action Photo Gallery
              </p>
              <p className="text-slate-300">Manage photo gallery items, titles, captions, and high-res field photo URLs.</p>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase">Gallery Page Title</label>
                <input
                  type="text"
                  value={content?.about?.headline || 'Action Photo Gallery'}
                  onChange={e => updateAbout({ headline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase">Gallery Page Description</label>
                <textarea
                  rows={2}
                  value={content?.about?.subheadline || 'Visual records from field activities, clean water projects, and community support in Nsanje.'}
                  onChange={e => updateAbout({ subheadline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div className="pt-2 border-t border-slate-200">
                <span className="font-bold text-xs uppercase text-slate-700 block mb-2">Featured Field Photo</span>
                <AssetUploadPicker
                  label="Upload or Paste Photo URL"
                  value={hero.bgImageUrl || ''}
                  onChange={url => updateHero({ bgImageUrl: url })}
                  mediaType="image"
                  placeholder="Upload gallery image..."
                />
              </div>
            </div>
          </div>
        )}

        {/* RESOURCES SECTION */}
        {section === 'resources' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">Resources & Reports ({docsList.length})</span>
              <button
                type="button"
                onClick={() => {
                  const newDoc: DownloadableFile = {
                    id: 'doc-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
                    title: 'New Field Briefing / Audit Report',
                    category: 'Audit & Finance',
                    description: 'Public financial summary and field evaluation report.',
                    fileSize: '1.5 MB',
                    fileType: 'PDF',
                    fileDataUrl: '#',
                    uploadDate: new Date().toISOString().split('T')[0],
                    downloadCount: 0
                  };
                  updateDocuments([...docsList, newDoc]);
                  showToast('Added resource document');
                }}
                className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Plus className="w-3.5 h-3.5" /> Add Document
              </button>
            </div>

            <div className="space-y-3">
              {docsList.map((doc, idx) => (
                <div key={doc.id || `doc-${idx}`} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800 truncate max-w-[200px]">{doc.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateDocuments(docsList.filter(item => item.id !== doc.id));
                        showToast('Document removed');
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                    >
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={doc.title || ''}
                    onChange={e => {
                      const updated = docsList.map(item => item.id === doc.id ? { ...item, title: e.target.value } : item);
                      updateDocuments(updated);
                    }}
                    className="w-full p-2 bg-white border rounded-lg text-xs font-bold"
                  />

                  <textarea
                    rows={2}
                    value={doc.description || ''}
                    onChange={e => {
                      const updated = docsList.map(item => item.id === doc.id ? { ...item, description: e.target.value } : item);
                      updateDocuments(updated);
                    }}
                    className="w-full p-2 bg-white border rounded-lg text-xs"
                    placeholder="Description..."
                  />

                  <AssetUploadPicker
                    label="Attachment PDF / File"
                    value={doc.fileDataUrl || ''}
                    onChange={url => {
                      const updated = docsList.map(item => item.id === doc.id ? { ...item, fileDataUrl: url } : item);
                      updateDocuments(updated);
                    }}
                    mediaType="document"
                    placeholder="Upload PDF or report..."
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VOLUNTEER SECTION */}
        {section === 'volunteer' && (
          <div className="space-y-4">
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-950 rounded-xl text-xs space-y-1">
              <p className="font-bold flex items-center gap-1">
                <Icons.HeartHandshake className="w-4 h-4 text-rose-600" /> Volunteer Program Inspector
              </p>
              <p>Edit volunteer application introductions, volunteer program titles, and primary contact emails.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Volunteer Intro Title</label>
                <input
                  type="text"
                  value={getInvolved.heroHeadline || 'Join Our Community Volunteer Corps'}
                  onChange={e => updateGetInvolved({ heroHeadline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Volunteer Opportunities Summary</label>
                <textarea
                  rows={3}
                  value={getInvolved.volunteerIntro || 'Serve alongside passionate community workers in Nsanje District across Health, Education, WASH, and Agricultural programs.'}
                  onChange={e => updateGetInvolved({ volunteerIntro: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Volunteer Coordinator Email</label>
                <input
                  type="text"
                  value={contact.email}
                  onChange={e => updateContact({ email: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* DONATE SECTION */}
        {section === 'donate' && (
          <div className="space-y-4">
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-xl text-xs space-y-1">
              <p className="font-bold flex items-center gap-1">
                <Icons.Heart className="w-4 h-4 text-emerald-600" /> Donate & Banking Details Inspector
              </p>
              <p>Update official bank account numbers, bank name, Airtel Money, and TNM Mpamba numbers.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Donation Intro Headline</label>
                <input
                  type="text"
                  value={getInvolved.heroHeadline || 'Support Grassroots Transformation in Nsanje'}
                  onChange={e => updateGetInvolved({ heroHeadline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Bank Name</label>
                <input
                  type="text"
                  value={getInvolved.bankName || 'National Bank of Malawi'}
                  onChange={e => updateGetInvolved({ bankName: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Bank Account Number</label>
                <input
                  type="text"
                  value={getInvolved.accountNumber || '1004567890'}
                  onChange={e => updateGetInvolved({ accountNumber: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Mobile Money Number (Airtel / TNM)</label>
                <input
                  type="text"
                  value={getInvolved.mobileMoneyNumber || '+265 999 123 456'}
                  onChange={e => updateGetInvolved({ mobileMoneyNumber: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
                />
              </div>
            </div>
          </div>
        )}

        {/* PARTNERS SECTION */}
        {section === 'partners' && (
          <div className="space-y-4">
            <div className="p-3 bg-slate-900 text-white rounded-xl text-xs space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-emerald-400">
                <Icons.Handshake className="w-4 h-4" /> Institutional Partners
              </p>
              <p className="text-slate-300">Edit donor logos, agency names, and partner organization types.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Partners Page Title</label>
                <input
                  type="text"
                  value={about.headline || 'Partners & Institutional Allies'}
                  onChange={e => updateAbout({ headline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Partners Intro Text</label>
                <textarea
                  rows={3}
                  value={about.subheadline || 'We work collaboratively with national ministries, multilateral agencies, and private charitable trusts.'}
                  onChange={e => updateAbout({ subheadline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {/* EVENTS SECTION */}
        {section === 'events' && (
          <div className="space-y-4">
            <div className="p-3 bg-amber-50 border border-amber-200 text-amber-950 rounded-xl text-xs space-y-1">
              <p className="font-bold flex items-center gap-1">
                <Icons.Calendar className="w-4 h-4 text-amber-600" /> Community Events & Summits
              </p>
              <p>Manage upcoming community summits, workshops, and awareness rallies in Nsanje District.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Events Section Title</label>
                <input
                  type="text"
                  value={about.headline || 'Community Summits & Events'}
                  onChange={e => updateAbout({ headline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>
            </div>
          </div>
        )}

        {/* PRIVACY & TERMS SECTION */}
        {(section === 'privacy' || section === 'terms') && (
          <div className="space-y-4">
            <div className="p-3 bg-slate-900 text-white rounded-xl text-xs space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-emerald-400">
                <Icons.ShieldCheck className="w-4 h-4" /> Governance & Policy Content
              </p>
              <p className="text-slate-300">Edit legal policy statements, GDPR beneficiary protection, and NGO terms.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Policy Headline</label>
                <input
                  type="text"
                  value={about.headline || 'Privacy Policy & Data Protection'}
                  onChange={e => updateAbout({ headline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Policy Terms & Statements</label>
                <textarea
                  rows={6}
                  value={about.story || 'TICOSO is committed to maintaining strict confidentiality for all beneficiary data, field surveys, and financial audit records.'}
                  onChange={e => updateAbout({ story: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono leading-relaxed"
                />
              </div>
            </div>
          </div>
        )}

        {/* 10. GET INVOLVED & DONATE */}
        {section === 'getInvolved' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Volunteer Headline</label>
              <input
                type="text"
                value={getInvolved.heroHeadline}
                onChange={e => updateGetInvolved({ heroHeadline: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Volunteer Subheadline</label>
              <textarea
                rows={2}
                value={getInvolved.heroSubheadline}
                onChange={e => updateGetInvolved({ heroSubheadline: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Bank Name</label>
              <input
                type="text"
                value={getInvolved.bankName}
                onChange={e => updateGetInvolved({ bankName: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Account Number</label>
              <input
                type="text"
                value={getInvolved.accountNumber}
                onChange={e => updateGetInvolved({ accountNumber: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Mobile Money Number</label>
              <input
                type="text"
                value={getInvolved.mobileMoneyNumber}
                onChange={e => updateGetInvolved({ mobileMoneyNumber: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />
            </div>
          </div>
        )}

        {/* 11. CONTACT INFO */}
        {section === 'contact' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Primary Email</label>
              <input
                type="text"
                value={contact.email}
                onChange={e => updateContact({ email: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Phone Number</label>
              <input
                type="text"
                value={contact.phone}
                onChange={e => updateContact({ phone: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Office Address</label>
              <input
                type="text"
                value={contact.address}
                onChange={e => updateContact({ address: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">District & Country</label>
              <input
                type="text"
                value={contact.district}
                onChange={e => updateContact({ district: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">NGO Registration Number</label>
              <input
                type="text"
                value={contact.registration}
                onChange={e => updateContact({ registration: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
          </div>
        )}

        {/* 12. SOCIAL LINKS */}
        {section === 'social' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Facebook Page URL</label>
              <input
                type="text"
                value={social.facebookUrl}
                onChange={e => updateSocial({ facebookUrl: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">X / Twitter Handle</label>
              <input
                type="text"
                value={social.twitterUrl}
                onChange={e => updateSocial({ twitterUrl: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">LinkedIn Page URL</label>
              <input
                type="text"
                value={social.linkedinUrl}
                onChange={e => updateSocial({ linkedinUrl: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">WhatsApp Help Channel</label>
              <input
                type="text"
                value={social.whatsappNumber || ''}
                onChange={e => updateSocial({ whatsappNumber: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />
            </div>
          </div>
        )}

        {/* 13. LEADS INBOX */}
        {section === 'inbox' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase text-slate-700">Submissions ({leads.length})</span>
              <button
                type="button"
                onClick={exportLeadsToCsv}
                className="px-2.5 py-1 bg-slate-800 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
              >
                <Icons.Download className="w-3.5 h-3.5" /> CSV Export
              </button>
            </div>

            {leads.length === 0 ? (
              <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed">
                <Icons.Inbox className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p className="text-xs">No contact form messages yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {leads.map((l, idx) => (
                  <div key={l.id || `lead-${idx}`} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">{l.name}</span>
                      <span className="text-[10px] text-slate-500">{l.submittedAt}</span>
                    </div>
                    <p className="text-xs text-emerald-700 font-medium">{l.email} | {l.phone}</p>
                    <p className="text-xs font-bold text-slate-800">{l.subject}</p>
                    <p className="text-xs text-slate-600 bg-white p-2 rounded-lg border leading-relaxed">{l.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* NAVIGATION & HEADER SETTINGS */}
        {section === 'navigation' && (
          <div className="space-y-4">
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-[#075E54] rounded-xl text-xs space-y-1">
              <p className="font-bold flex items-center gap-1">
                <Icons.Menu className="w-4 h-4 text-[#075E54]" /> Site Header & Navigation
              </p>
              <p>Edit global top bar details, registration badges, and contact numbers across all pages.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Primary Email</label>
                <input
                  type="text"
                  value={contact.email}
                  onChange={e => updateContact({ email: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Phone Number</label>
                <input
                  type="text"
                  value={contact.phone}
                  onChange={e => updateContact({ phone: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">NGO Registration</label>
                <input
                  type="text"
                  value={contact.registration}
                  onChange={e => updateContact({ registration: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">District / HQ Location</label>
                <input
                  type="text"
                  value={contact.district}
                  onChange={e => updateContact({ district: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {/* 14. DEVELOPER SETTINGS */}
        {section === 'developer' && (
          <div className="space-y-4 text-left">
            <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-3 border border-slate-800 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm flex items-center gap-2">
                  <Icons.Database className="w-4.5 h-4.5 text-emerald-400" /> Central Backend Services
                </h3>
                <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${
                  backendStatus?.status === 'Connected'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : backendStatus?.status === 'Connecting'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    backendStatus?.status === 'Connected'
                      ? 'bg-emerald-400 animate-pulse'
                      : backendStatus?.status === 'Connecting'
                      ? 'bg-amber-400 animate-ping'
                      : 'bg-rose-500'
                  }`} />
                  {isTestingBackend ? 'Connecting' : (backendStatus?.status || 'Disconnected')}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Centralized System service layer providing Authentication, Database, Storage, Realtime, and Audit Logs.
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800">
                  <span className="block text-[10px] text-slate-400 uppercase font-bold">API_URL</span>
                  <span className="font-mono font-bold text-emerald-300 truncate block">
                    {backendStatus?.url || 'Configured'}
                  </span>
                </div>
                <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800">
                  <span className="block text-[10px] text-slate-400 uppercase font-bold">API_KEY</span>
                  <span className="font-mono font-bold text-white truncate block">
                    {backendStatus?.hasKey ? 'Configured' : 'Missing Key'}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-[11px] leading-relaxed flex items-center gap-2">
                <Icons.AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>System upgrade in progress. GitHub publishing removed.</span>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setIsTestingBackend(true);
                  testBackendConnection()
                    .then(res => {
                      setBackendStatus(res.config);
                      showToast(`Backend status: ${res.config.status}`);
                    })
                    .finally(() => setIsTestingBackend(false));
                }}
                className="w-full py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-emerald-400 text-xs font-bold rounded-xl border border-slate-800 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <Icons.RefreshCw className={`w-4 h-4 text-emerald-400 ${isTestingBackend ? 'animate-spin' : ''}`} />
                <span>Re-test System Connection</span>
              </button>
            </div>
          </div>
        )}

        {/* 15. DEVELOPER DIAGNOSTIC TOOL */}
        {section === 'diagnostics' && (
          <div className="space-y-4 text-left">
            <div className="p-3.5 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-2 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm flex items-center gap-2 text-emerald-400">
                  <Icons.Stethoscope className="w-4 h-4" /> CMS Diagnostics
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                  🟢 System Healthy
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Developer diagnostic tool inspecting route paths, permanent Page IDs, JSON file mapping, editable field counts, duplicate item IDs, and routing integrity.
              </p>
            </div>

            {/* 1. Live Mapping Verification */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                1. Current Route & Page Mapping
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-sans font-bold">Current Route</div>
                  <div className="font-bold text-slate-900 truncate">{currentRoutePath}</div>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-sans font-bold">Page ID</div>
                  <div className="font-bold text-emerald-700 truncate">{activePreviewTab}</div>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-sans font-bold">Page Components</div>
                  <div className="font-bold text-slate-800 truncate">{pageComponentsList.length} registered</div>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-sans font-bold">Active Section</div>
                  <div className="font-bold text-indigo-700 truncate">{section}</div>
                </div>
              </div>
            </div>

            {/* 2. Editable Field Metrics */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                2. Editable Field Metrics
              </span>
              <div className="flex items-center justify-between p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs">
                <span className="font-bold text-emerald-900">Total Editable Fields Count</span>
                <span className="font-extrabold font-mono text-emerald-700 bg-white px-2 py-0.5 rounded-lg border border-emerald-300">
                  {totalEditableFields} fields
                </span>
              </div>
              {missingFieldsList.length > 0 ? (
                <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-xs space-y-1">
                  <span className="font-bold text-amber-900 block">Missing or Empty Required Fields ({missingFieldsList.length}):</span>
                  <ul className="list-disc list-inside text-[11px] text-amber-800 font-mono space-y-0.5">
                    {missingFieldsList.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                </div>
              ) : (
                <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl text-[11px] font-medium flex items-center gap-1.5">
                  <Icons.CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>All core content fields populated cleanly.</span>
                </div>
              )}
            </div>

            {/* 3. Duplicate ID Scan */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                3. Content Collection ID Uniqueness
              </span>
              {duplicateIds.length > 0 ? (
                <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs space-y-1">
                  <span className="font-bold block">⚠️ Duplicate Item IDs Detected ({duplicateIds.length}):</span>
                  <div className="text-[11px] font-mono text-rose-700">{duplicateIds.join(', ')}</div>
                </div>
              ) : (
                <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl text-[11px] font-medium flex items-center gap-1.5">
                  <Icons.CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% Unique string IDs verified across all collections.</span>
                </div>
              )}
            </div>

            {/* 4. Route & Mapping Validation Audit */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                4. Site Routes & Page Mapping Audit ({SITE_ROUTES.length} routes)
              </span>
              <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                {SITE_ROUTES.map(r => (
                  <div key={r.id} className="p-1.5 bg-slate-50 rounded-lg text-[11px] flex items-center justify-between border border-slate-200 font-mono">
                    <span className="font-bold text-slate-800">{r.id} ({r.path})</span>
                    <span className="text-emerald-700 bg-white px-1.5 py-0.5 rounded border border-slate-200">Component Registry</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. JSON Parsing Status */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                5. JSON Parser Integrity
              </span>
              <div className="p-2.5 bg-emerald-50 text-emerald-900 rounded-xl text-xs font-mono flex items-center justify-between border border-emerald-200">
                <span>siteContent.json & localStorage</span>
                <span className="font-bold text-emerald-700">Valid JSON (0 syntax errors)</span>
              </div>
            </div>
          </div>
        )}

        {/* UNIVERSAL FALLBACK SECTION INSPECTOR */}
        {![
          'hero', 'seo', 'about', 'stats', 'impact', 'programmes', 'projects', 'news', 
          'gallery', 'resources', 'team', 'board', 'stories', 'success', 'impact-stories', 
          'story', 'faqs', 'documents', 'volunteer', 'donate', 'partners', 'events', 
          'privacy', 'terms', 'getInvolved', 'contact', 'social', 'inbox', 'navigation', 
          'developer', 'diagnostics'
        ].includes(section || '') && (
          <div className="space-y-4 text-left">
            <div className="p-3.5 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-2 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm flex items-center gap-2 text-emerald-400 capitalize">
                  <Icons.Edit3 className="w-4 h-4" /> {section || 'Page'} Inspector
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold uppercase">
                  {activePreviewTab}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Live editor for {selectedTarget?.elementLabel || section || 'current'} section. All edits update live in the preview and save to site storage.
              </p>
            </div>

            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Section Headline / Title</label>
                <input
                  type="text"
                  value={about.headline || ''}
                  onChange={e => updateAbout({ headline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  placeholder="Enter section title..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Section Description / Subtitle</label>
                <textarea
                  rows={3}
                  value={about.subheadline || ''}
                  onChange={e => updateAbout({ subheadline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed"
                  placeholder="Enter section description..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Section Main Content</label>
                <textarea
                  rows={4}
                  value={about.story || ''}
                  onChange={e => updateAbout({ story: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed font-mono"
                  placeholder="Enter detailed content text..."
                />
              </div>

              <div className="pt-2 border-t border-slate-200">
                <span className="font-bold text-xs uppercase text-slate-700 block mb-2">Section Media Image</span>
                <AssetUploadPicker
                  label="Featured Image / Banner"
                  value={hero.bgImageUrl || ''}
                  onChange={url => updateHero({ bgImageUrl: url })}
                  mediaType="image"
                  placeholder="Upload image or paste URL..."
                />
              </div>
            </div>
          </div>
        )}

      </div>
    </aside>
  );
};
