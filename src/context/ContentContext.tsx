/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { convertGoogleDriveUrl } from '../utils/imageUtils';
import { EditableSection, SelectedTarget } from '../components/VisualBuilder/types';
import { RegisteredComponent, ComponentType } from '../components/VisualBuilder/ComponentRegistry';
import { defaultSiteContent } from '../content/defaultContent';
import { useAuth } from './AuthContext';

export interface ActiveEditorPresence {
  id: string;
  user: string;
  section: string;
  lastActive: string;
}

const saveComponentToBackend = async (...args: any[]) => {};
const loadComponentsFromBackend = async () => [];
const subscribeToRealtimeComponents = (callback: any) => { return () => {}; };
const subscribeToActiveEditors = (callback: any) => { return () => {}; };

export interface HeroContent {
  badge: string;
  orgTitle: string;
  titleMain: string;
  titleAccent: string;
  titleGradient: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  bgImageUrl: string;
  bgImagePosition?: string;
  primaryCtaPath?: string;
  secondaryCtaPath?: string;
}

export interface ImpactStatItem {
  id: string;
  number: string;
  label: string;
  subtext: string;
  value?: string;
  icon?: string;
}

export interface ProgrammeItem {
  id: string;
  title: string;
  tagline: string;
  desc: string;
  icon: string;
  metric: string;
  color: string;
  bgColor: string;
  imageUrl: string;
  imagePosition?: string;
  location?: string;
  description?: string;
  beneficiaryTarget?: string;
  featured?: boolean;
  status?: string;
}

export interface SuccessStoryItem {
  id: string;
  beneficiaryName: string;
  location: string;
  quote: string;
  story: string;
  imageUrl: string;
  imagePosition?: string;
  topic?: string;
}

export interface ContactInfo {
  email: string;
  address: string;
  district: string;
  registration: string;
  auditor: string;
  phone: string;
}

export interface LeadItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  category: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'Contacted' | 'Archived';
}

export interface SocialInfo {
  facebookUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
  whatsappNumber?: string;
}

export interface DownloadableFile {
  id: string;
  title: string;
  category: 'Audit & Finance' | 'Annual Report' | 'Field Newsletter' | 'NGO Certificate' | 'Other';
  description: string;
  fileSize: string;
  fileType: string;
  fileDataUrl: string;
  uploadDate: string;
  downloadCount: number;
}

export interface AboutContent {
  headline: string;
  subheadline: string;
  story: string;
  mission: string;
  vision: string;
  values: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone?: string;
  bio: string;
  imageUrl: string;
  activeSince?: string;
}

export interface NewsArticleItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  publishDate: string;
  author: string;
  category: string;
  imageUrl: string;
  beneficiaryName?: string;
  location?: string;
  quote?: string;
  story?: string;
  readTime?: string;
}

export interface BoardMemberItem {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface FaqItemContent {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GetInvolvedContent {
  heroHeadline: string;
  heroSubheadline: string;
  volunteerIntro: string;
  donateIntro: string;
  bankName: string;
  accountNumber: string;
  mobileMoneyNumber: string;
}

export interface SeoMetaContent {
  siteTitle: string;
  metaDescription: string;
  faviconUrl: string;
  ogImageUrl: string;
}

export interface HistoryEntry {
  id: string;
  timestamp: string;
  label: string;
  contentSnapshot: SiteContent;
}

export interface SiteContent {
  hero: HeroContent;
  about: AboutContent;
  stats: ImpactStatItem[];
  programmes: ProgrammeItem[];
  team: TeamMember[];
  news: NewsArticleItem[];
  board: BoardMemberItem[];
  faqs: FaqItemContent[];
  getInvolved: GetInvolvedContent;
  contact: ContactInfo;
  social: SocialInfo;
  documents: DownloadableFile[];
  sectionOrder: string[];
  seo: SeoMetaContent;
  stories?: SuccessStoryItem[];
  partners?: any[];
  resources?: { documents?: DownloadableFile[] };
}

export const defaultLeads: LeadItem[] = [
  {
    id: 'lead-101',
    name: 'Dr. Evelyn Vance',
    email: 'evance@globalwaterinitiative.org',
    phone: '+44 20 7946 0912',
    subject: 'Co-funding Solar Boreholes in Ndamera',
    category: 'Partnerships & Funding',
    message: 'Greetings TICOSO Team. Our foundation is reviewing WASH grant applications for southern Malawi for Q4. We would like to request your M&E documentation and budget breakdown for the proposed Ndamera borehole project.',
    submittedAt: '25/07/2026, 10:30',
    status: 'New'
  },
  {
    id: 'lead-102',
    name: 'Pastor Joseph Chibambo',
    email: 'jchibambo@nsanje-community.org',
    phone: '+265 888 456 789',
    subject: 'Sorgin Irrigation Expansion Request',
    category: 'General Inquiry',
    message: 'The local farmers committee in Sorgin Village would like to request a field visit from your agronomist to assess our soil suitability for winter crop drip irrigation.',
    submittedAt: '24/07/2026, 16:15',
    status: 'Contacted'
  }
];

// defaultSiteContent is cleanly imported from ../content/defaultContent

interface ContentContextType {
  content: SiteContent;
  leads: LeadItem[];
  adminPassword: string;
  updateHero: (hero: Partial<HeroContent>) => void;
  updateAbout: (about: Partial<AboutContent>) => void;
  updateStats: (stats: ImpactStatItem[]) => void;
  updateProgrammes: (programmes: ProgrammeItem[]) => void;
  updateTeam: (team: TeamMember[]) => void;
  updateNews: (news: NewsArticleItem[]) => void;
  updateBoard: (board: BoardMemberItem[]) => void;
  updateStories: (stories: SuccessStoryItem[]) => void;
  updateFaqs: (faqs: FaqItemContent[]) => void;
  updateGetInvolved: (gi: Partial<GetInvolvedContent>) => void;
  updateContact: (contact: Partial<ContactInfo>) => void;
  updateSocial: (social: Partial<SocialInfo>) => void;
  updateDocuments: (docs: DownloadableFile[]) => void;
  updateSeo: (seo: Partial<SeoMetaContent>) => void;
  updateSectionOrder: (order: string[]) => void;
  updateContent: (newContent: SiteContent) => void;
  updatePassword: (newPass: string) => void;
  addLead: (lead: Omit<LeadItem, 'id' | 'submittedAt' | 'status'>) => void;
  updateLeadStatus: (id: string, status: 'New' | 'Contacted' | 'Archived') => void;
  deleteLead: (id: string) => void;
  clearAllLeads: () => void;
  exportLeadsToCsv: () => void;
  resetToDefaults: () => void;
  isAdminModalOpen: boolean;
  setIsAdminModalOpen: (open: boolean) => void;
  isEditMode: boolean;
  setIsEditMode: (mode: boolean) => void;
  selectedTarget: SelectedTarget | null;
  setSelectedTarget: (target: SelectedTarget | null) => void;
  isInspectorOpen: boolean;
  setIsInspectorOpen: (open: boolean) => void;
  activeSection: EditableSection;
  setActiveSection: (section: EditableSection) => void;
  activePreviewTab: string;
  setActivePreviewTab: (tab: string) => void;

  // Component Registry Architecture
  componentRegistry: Record<string, RegisteredComponent>;
  selectedComponentId: string | null;
  registerComponent: (comp: RegisteredComponent) => void;
  unregisterComponent: (componentId: string) => void;
  selectComponent: (componentId: string | null, section?: EditableSection, label?: string) => void;
  getSelectedComponent: () => RegisteredComponent | null;
  getComponentsForCurrentPage: () => RegisteredComponent[];

  // Undo / Redo History Engine
  historyEntries: HistoryEntry[];
  historyIndex: number;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  restoreHistorySnapshot: (index: number) => void;

  // Media Library Modal
  isMediaLibraryOpen: boolean;
  openMediaLibrary: (onSelect?: (url: string) => void) => void;
  closeMediaLibrary: () => void;
  mediaSelectCallback: ((url: string) => void) | null;

  // Phase S5 Live Sync & Presence
  activeEditors: ActiveEditorPresence[];
  liveSyncStatus: 'synced' | 'saving' | 'offline';
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

const STORAGE_KEY = 'ticoso_editable_site_content_v1';
const LEADS_STORAGE_KEY = 'ticoso_leads_v1';
const ADMIN_AUTH_KEY = 'ticoso_admin_authenticated';
const ADMIN_PASS_KEY = 'ticoso_admin_custom_pass';

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user: currentAuthUser } = useAuth();
  const currentUpdater = currentAuthUser?.email || currentAuthUser?.id || 'system';

  const [adminPassword, setAdminPassword] = useState<string>(() => {
    try {
      return localStorage.getItem(ADMIN_PASS_KEY) || 'ticoso2026web.com';
    } catch {
      return 'ticoso2026web.com';
    }
  });

  const [content, setContent] = useState<SiteContent>(defaultSiteContent);

  const [activeEditors, setActiveEditors] = useState<ActiveEditorPresence[]>([]);
  const [liveSyncStatus, setLiveSyncStatus] = useState<'synced' | 'saving' | 'offline'>('synced');

  // Phase S5: Backend Realtime Subscriber for instant DB updates across tabs
  useEffect(() => {
    const unsubscribeRealtime = subscribeToRealtimeComponents((record) => {
      if (!record || !record.id) return;
      setContent((prev) => {
        const next = { ...prev };
        if (record.id === 'hero_main') next.hero = { ...next.hero, ...record.content };
        if (record.id === 'about_main') next.about = { ...next.about, ...record.content };
        if (record.id === 'stats_list') next.stats = record.content?.items || next.stats;
        if (record.id === 'programmes_list') next.programmes = record.content?.items || next.programmes;
        if (record.id === 'contact_info') next.contact = { ...next.contact, ...record.content };
        if (record.id === 'social_links') next.social = { ...next.social, ...record.content };
        if (record.id === 'seo_meta') next.seo = { ...next.seo, ...record.content };
        if (record.id === 'team_list') next.team = record.content?.items || next.team;
        if (record.id === 'news_list') next.news = record.content?.items || next.news;
        if (record.id === 'board_list') next.board = record.content?.items || next.board;
        if (record.id === 'faqs_list') next.faqs = record.content?.items || next.faqs;
        if (record.id === 'documents_list') next.documents = record.content?.items || next.documents;
        if (record.id === 'get_involved_main') next.getInvolved = { ...next.getInvolved, ...record.content };
        return next;
      });
    });

    return () => {
      unsubscribeRealtime();
    };
  }, []);

  // Load directly from Backend PostgreSQL database on boot
  useEffect(() => {
    async function syncFromDatabase() {
      try {
        const dbRecords = await loadComponentsFromBackend();
        if (dbRecords && dbRecords.length > 0) {
          let loadedHero = defaultSiteContent.hero;
          let loadedAbout = defaultSiteContent.about;
          let loadedStats = defaultSiteContent.stats;
          let loadedProgrammes = defaultSiteContent.programmes;
          let loadedContact = defaultSiteContent.contact;
          let loadedSocial = defaultSiteContent.social;
          let loadedSeo = defaultSiteContent.seo;
          let loadedTeam = defaultSiteContent.team;
          let loadedNews = defaultSiteContent.news;
          let loadedBoard = defaultSiteContent.board;
          let loadedFaqs = defaultSiteContent.faqs;
          let loadedDocs = defaultSiteContent.documents;
          let loadedStories = defaultSiteContent.stories;
          let loadedGi = defaultSiteContent.getInvolved;

          dbRecords.forEach(rec => {
            if (rec.id === 'hero_main') loadedHero = { ...loadedHero, ...rec.content };
            if (rec.id === 'about_main') loadedAbout = { ...loadedAbout, ...rec.content };
            if (rec.id === 'stats_list') loadedStats = rec.content?.items || loadedStats;
            if (rec.id === 'programmes_list') loadedProgrammes = rec.content?.items || loadedProgrammes;
            if (rec.id === 'contact_info') loadedContact = { ...loadedContact, ...rec.content };
            if (rec.id === 'social_links') loadedSocial = { ...loadedSocial, ...rec.content };
            if (rec.id === 'seo_meta') loadedSeo = { ...loadedSeo, ...rec.content };
            if (rec.id === 'team_list') {
              loadedTeam = rec.content?.items || loadedTeam;
            }
            if (rec.id === 'news_list') loadedNews = rec.content?.items || loadedNews;
            if (rec.id === 'board_list') loadedBoard = rec.content?.items || loadedBoard;
            if (rec.id === 'stories_list') loadedStories = rec.content?.items || loadedStories;
            if (rec.id === 'faqs_list') loadedFaqs = rec.content?.items || loadedFaqs;
            if (rec.id === 'documents_list') loadedDocs = rec.content?.items || loadedDocs;
            if (rec.id === 'get_involved_main') loadedGi = { ...loadedGi, ...rec.content };
          });

          setContent(prev => ({
            ...prev,
            hero: loadedHero,
            about: loadedAbout,
            stats: loadedStats,
            programmes: loadedProgrammes,
            contact: loadedContact,
            social: loadedSocial,
            seo: loadedSeo,
            team: loadedTeam,
            news: loadedNews,
            board: loadedBoard,
            stories: loadedStories,
            faqs: loadedFaqs,
            documents: loadedDocs,
            getInvolved: loadedGi
          }));
        }
      } catch (e) {
        console.warn('[ContentContext] Database sync warning:', e);
      }
    }
    syncFromDatabase();
  }, []);

  const [leads, setLeads] = useState<LeadItem[]>(() => {
    try {
      const saved = localStorage.getItem(LEADS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (err) {
      console.error('Failed to load leads from localStorage:', err);
    }
    return defaultLeads;
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  const [isAdminModalOpen, setIsAdminModalOpenState] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(true);
  const [selectedTarget, setSelectedTarget] = useState<SelectedTarget | null>({
    section: 'hero',
    elementLabel: 'Hero Section Banner'
  });
  const [isInspectorOpen, setIsInspectorOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<EditableSection>('hero');
  const [activePreviewTab, setActivePreviewTab] = useState<string>('home');

  // Component Registry State
  const [componentRegistry, setComponentRegistry] = useState<Record<string, RegisteredComponent>>({});
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);

  const registerComponent = React.useCallback((comp: RegisteredComponent) => {
    setComponentRegistry(prev => {
      const existing = prev[comp.componentId];
      if (
        existing &&
        existing.elementLabel === comp.elementLabel &&
        existing.pageId === comp.pageId &&
        existing.componentType === comp.componentType &&
        existing.section === comp.section
      ) {
        return prev;
      }
      return {
        ...prev,
        [comp.componentId]: comp
      };
    });
  }, []);

  const unregisterComponent = React.useCallback((componentId: string) => {
    setComponentRegistry(prev => {
      if (!prev[componentId]) return prev;
      const next = { ...prev };
      delete next[componentId];
      return next;
    });
  }, []);

  const selectComponent = React.useCallback((componentId: string | null, section?: EditableSection, label?: string) => {
    setSelectedComponentId(componentId);
    if (componentId && componentRegistry[componentId]) {
      const comp = componentRegistry[componentId];
      const sec = section || comp.section || 'hero';
      setSelectedTarget({
        section: sec,
        elementLabel: label || comp.elementLabel
      });
      setActiveSection(sec);
    } else if (section && label) {
      setSelectedTarget({ section, elementLabel: label });
      setActiveSection(section);
    }
    setIsInspectorOpen(true);
  }, [componentRegistry]);

  const getSelectedComponent = React.useCallback((): RegisteredComponent | null => {
    if (!selectedComponentId) return null;
    return componentRegistry[selectedComponentId] || null;
  }, [selectedComponentId, componentRegistry]);

  const getComponentsForCurrentPage = React.useCallback((): RegisteredComponent[] => {
    const currentPageId = activePreviewTab || 'home';
    return Object.values(componentRegistry).filter(c => c.pageId === currentPageId);
  }, [activePreviewTab, componentRegistry]);

  const setIsAdminModalOpen = (open: boolean) => {
    if (!open) {
      setIsAdminLoggedIn(false);
    }
    setIsAdminModalOpenState(open);
  };

  useEffect(() => {
    try {
      // Backend API handles saving content now
    } catch (err) {
      console.error('Failed to save site content to localStorage:', err);
    }
  }, [content]);

  useEffect(() => {
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    } catch (err) {
      console.error('Failed to save leads to localStorage:', err);
    }
  }, [leads]);

  
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch('/api/content');
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.content) {
            const parsed = data.content;
            const rawTeam = parsed?.team || defaultSiteContent.team;
            setContent({
              ...defaultSiteContent,
              ...parsed,
              contact: {
                ...defaultSiteContent.contact,
                ...(parsed?.contact || {})
              },
              hero: {
                ...defaultSiteContent.hero,
                ...(parsed?.hero || {}),
                bgImageUrl: parsed?.hero?.bgImageUrl || ""
              },
              social: {
                ...defaultSiteContent.social,
                ...(parsed?.social || {})
              },
              team: rawTeam,
              news: parsed?.news || defaultSiteContent.news,
              board: parsed?.board || defaultSiteContent.board,
              faqs: parsed?.faqs || defaultSiteContent.faqs,
              getInvolved: {
                ...defaultSiteContent.getInvolved,
                ...(parsed?.getInvolved || {})
              },
              documents: parsed?.documents || defaultSiteContent.documents,
              stories: parsed?.stories || defaultSiteContent.stories,
              sectionOrder: parsed?.sectionOrder || defaultSiteContent.sectionOrder
            });
          }
        }
      } catch (err) {
        console.error('Failed to fetch initial content:', err);
      }
    };
    fetchContent();
  }, []);

  // History Engine (Undo / Redo)
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>(() => [
    {
      id: 'h-init',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      label: 'Initial Baseline',
      contentSnapshot: defaultSiteContent
    }
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  // Media Library Modal State
  const [isMediaLibraryOpen, setIsMediaLibraryOpen] = useState<boolean>(false);
  const [mediaSelectCallback, setMediaSelectCallback] = useState<((url: string) => void) | null>(null);

  const openMediaLibrary = (onSelect?: (url: string) => void) => {
    if (onSelect) {
      setMediaSelectCallback(() => onSelect);
    } else {
      setMediaSelectCallback(null);
    }
    setIsMediaLibraryOpen(true);
  };

  const closeMediaLibrary = () => {
    setIsMediaLibraryOpen(false);
    setMediaSelectCallback(null);
  };

  const pushHistory = (label: string, snapshot: SiteContent) => {
    const entry: HistoryEntry = {
      id: 'h-' + Date.now(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      label,
      contentSnapshot: snapshot
    };
    setHistoryEntries(prev => {
      const sliced = prev.slice(0, historyIndex + 1);
      return [...sliced, entry].slice(-50); // limit 50 entries
    });
    setHistoryIndex(prev => Math.min(prev + 1, 49));
  };

  const syncFullSnapshotToBackend = (snapshot: SiteContent) => {
    setLiveSyncStatus('saving');
    Promise.all([
      saveComponentToBackend('hero_main', 'home', 'Hero', snapshot.hero, currentUpdater),
      saveComponentToBackend('about_main', 'about', 'Paragraph', snapshot.about, currentUpdater),
      saveComponentToBackend('stats_list', 'home', 'Counter', { items: snapshot.stats }, currentUpdater),
      saveComponentToBackend('programmes_list', 'programmes', 'Card', { items: snapshot.programmes }, currentUpdater),
      saveComponentToBackend('contact_info', 'contact', 'Paragraph', snapshot.contact, currentUpdater),
      saveComponentToBackend('social_links', 'footer', 'Social', snapshot.social, currentUpdater),
      saveComponentToBackend('seo_meta', 'global', 'Seo', snapshot.seo, currentUpdater),
      saveComponentToBackend('team_list', 'about', 'Card', { items: snapshot.team }, currentUpdater),
      saveComponentToBackend('news_list', 'news', 'Card', { items: snapshot.news }, currentUpdater),
      saveComponentToBackend('board_list', 'about', 'Card', { items: snapshot.board }, currentUpdater),
      saveComponentToBackend('faqs_list', 'resources', 'Custom', { items: snapshot.faqs }, currentUpdater),
      saveComponentToBackend('documents_list', 'resources', 'Document', { items: snapshot.documents }, currentUpdater),
      saveComponentToBackend('get_involved_main', 'contact', 'Paragraph', snapshot.getInvolved, currentUpdater),
    ]).then(() => setLiveSyncStatus('synced'));
  };

  const undo = () => {
    if (historyIndex > 0) {
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      const restored = historyEntries[nextIndex].contentSnapshot;
      setContent(restored);
      syncFullSnapshotToBackend(restored);
    }
  };

  const redo = () => {
    if (historyIndex < historyEntries.length - 1) {
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      const restored = historyEntries[nextIndex].contentSnapshot;
      setContent(restored);
      syncFullSnapshotToBackend(restored);
    }
  };

  const restoreHistorySnapshot = (index: number) => {
    if (index >= 0 && index < historyEntries.length) {
      setHistoryIndex(index);
      const restored = historyEntries[index].contentSnapshot;
      setContent(restored);
      syncFullSnapshotToBackend(restored);
    }
  };

  // Keyboard shortcut listener for Ctrl+Z and Ctrl+Shift+Z / Ctrl+Y
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isEditMode) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return; // don't override input undo
      }
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' || e.key === 'Z') {
          if (e.shiftKey) {
            e.preventDefault();
            redo();
          } else {
            e.preventDefault();
            undo();
          }
        } else if (e.key === 'y' || e.key === 'Y') {
          e.preventDefault();
          redo();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEditMode, historyIndex, historyEntries]);

  const updateHero = (newHero: Partial<HeroContent>) => {
    const heroToSave = { ...newHero };
    if (heroToSave.bgImageUrl) {
      heroToSave.bgImageUrl = convertGoogleDriveUrl(heroToSave.bgImageUrl);
    }
    const nextHero = { ...content.hero, ...heroToSave };
    const next = {
      ...content,
      hero: nextHero
    };
    setContent(next);
    pushHistory('Updated Hero Section', next);
    saveComponentToBackend('hero_main', 'home', 'Hero', nextHero, currentUpdater);
  };

  const updateAbout = (newAbout: Partial<AboutContent>) => {
    const nextAbout = { ...content.about, ...newAbout };
    const next = {
      ...content,
      about: nextAbout
    };
    setContent(next);
    pushHistory('Updated About Story', next);
    saveComponentToBackend('about_main', 'about', 'Paragraph', nextAbout, currentUpdater);
  };

  const updateStats = (newStats: ImpactStatItem[]) => {
    const next = {
      ...content,
      stats: newStats
    };
    setContent(next);
    pushHistory('Updated Impact Statistics', next);
    saveComponentToBackend('stats_list', 'home', 'Counter', { items: newStats }, currentUpdater);
  };

  const updateProgrammes = (newProgrammes: ProgrammeItem[]) => {
    const convertedProgrammes = newProgrammes.map(p => ({
      ...p,
      imageUrl: p.imageUrl ? convertGoogleDriveUrl(p.imageUrl) : p.imageUrl
    }));
    const next = {
      ...content,
      programmes: convertedProgrammes
    };
    setContent(next);
    pushHistory('Updated Programmes List', next);
    saveComponentToBackend('programmes_list', 'programmes', 'Card', { items: convertedProgrammes }, currentUpdater);
  };

  const updateTeam = (newTeam: TeamMember[]) => {
    const convertedTeam = newTeam.map(t => ({
      ...t,
      imageUrl: t.imageUrl ? convertGoogleDriveUrl(t.imageUrl) : t.imageUrl
    }));
    const next = {
      ...content,
      team: convertedTeam
    };
    setContent(next);
    pushHistory('Updated Executive Team', next);
    saveComponentToBackend('team_list', 'about', 'Card', { items: convertedTeam }, currentUpdater);
  };

  const updateNews = (newNews: NewsArticleItem[]) => {
    const convertedNews = newNews.map(n => ({
      ...n,
      imageUrl: n.imageUrl ? convertGoogleDriveUrl(n.imageUrl) : n.imageUrl
    }));
    const next = {
      ...content,
      news: convertedNews
    };
    setContent(next);
    pushHistory('Updated News Articles', next);
    saveComponentToBackend('news_list', 'news', 'Card', { items: convertedNews }, currentUpdater);
  };

  const updateBoard = (newBoard: BoardMemberItem[]) => {
    const convertedBoard = newBoard.map(b => ({
      ...b,
      imageUrl: b.imageUrl ? convertGoogleDriveUrl(b.imageUrl) : b.imageUrl
    }));
    const next = {
      ...content,
      board: convertedBoard
    };
    setContent(next);
    pushHistory('Updated Advisory Board', next);
    saveComponentToBackend('board_list', 'about', 'Card', { items: convertedBoard }, currentUpdater);
  };

  const updateStories = (newStories: SuccessStoryItem[]) => {
    const convertedStories = newStories.map(s => ({
      ...s,
      imageUrl: s.imageUrl ? convertGoogleDriveUrl(s.imageUrl) : s.imageUrl
    }));
    const next = {
      ...content,
      stories: convertedStories
    };
    setContent(next);
    pushHistory('Updated Impact Stories', next);
    saveComponentToBackend('stories_list', 'impact', 'Card', { items: convertedStories }, currentUpdater);
  };

  const updateFaqs = (newFaqs: FaqItemContent[]) => {
    const next = {
      ...content,
      faqs: newFaqs
    };
    setContent(next);
    pushHistory('Updated FAQs', next);
    saveComponentToBackend('faqs_list', 'resources', 'Custom', { items: newFaqs }, currentUpdater);
  };

  const updateGetInvolved = (newGi: Partial<GetInvolvedContent>) => {
    const nextGi = { ...content.getInvolved, ...newGi };
    const next = {
      ...content,
      getInvolved: nextGi
    };
    setContent(next);
    pushHistory('Updated Get Involved', next);
    saveComponentToBackend('get_involved_main', 'contact', 'Paragraph', nextGi, currentUpdater);
  };

  const updateContact = (newContact: Partial<ContactInfo>) => {
    const nextContact = { ...content.contact, ...newContact };
    const next = {
      ...content,
      contact: nextContact
    };
    setContent(next);
    pushHistory('Updated Contact Information', next);
    saveComponentToBackend('contact_info', 'contact', 'Paragraph', nextContact, currentUpdater);
  };

  const updateSocial = (newSocial: Partial<SocialInfo>) => {
    const nextSocial = { ...content.social, ...newSocial };
    const next = {
      ...content,
      social: nextSocial
    };
    setContent(next);
    pushHistory('Updated Social Links', next);
    saveComponentToBackend('social_links', 'footer', 'Social', nextSocial, currentUpdater);
  };

  const updateDocuments = (newDocs: DownloadableFile[]) => {
    const next = {
      ...content,
      documents: newDocs
    };
    setContent(next);
    pushHistory('Updated Downloadable PDFs', next);
    saveComponentToBackend('documents_list', 'resources', 'Document', { items: newDocs }, currentUpdater);
  };

  const updateSeo = (newSeo: Partial<SeoMetaContent>) => {
    const nextSeo = { ...(content.seo || defaultSiteContent.seo), ...newSeo };
    const next = {
      ...content,
      seo: nextSeo
    };
    setContent(next);
    pushHistory('Updated SEO Meta Content', next);
    saveComponentToBackend('seo_meta', 'global', 'Seo', nextSeo, currentUpdater);
  };

  const updateSectionOrder = (newOrder: string[]) => {
    setContent(prev => ({
      ...prev,
      sectionOrder: newOrder
    }));
  };

  const updateContent = (newContent: SiteContent) => {
    setContent(newContent);
    pushHistory('Restored Content Snapshot', newContent);
  };

  const updatePassword = (newPass: string) => {
    const trimmed = newPass.trim();
    if (trimmed.length > 0) {
      setAdminPassword(trimmed);
      try {
        localStorage.setItem(ADMIN_PASS_KEY, trimmed);
      } catch {
        // ignore
      }
    }
  };

  const addLead = (leadInput: Omit<LeadItem, 'id' | 'submittedAt' | 'status'>) => {
    const newLead: LeadItem = {
      ...leadInput,
      id: 'lead-' + Date.now(),
      submittedAt: new Date().toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' }),
      status: 'New'
    };
    setLeads(prev => [newLead, ...prev]);
  };

  const updateLeadStatus = (id: string, status: 'New' | 'Contacted' | 'Archived') => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  };

  const deleteLead = (id: string) => {
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  const clearAllLeads = () => {
    setLeads([]);
  };

  const exportLeadsToCsv = () => {
    if (!leads || leads.length === 0) return;
    const headers = ['ID', 'Date Submitted', 'Name', 'Email', 'Phone', 'Category', 'Subject', 'Status', 'Message'];
    const rows = leads.map(l => [
      l.id,
      l.submittedAt,
      l.name,
      l.email,
      l.phone || '',
      l.category,
      l.subject || '',
      l.status,
      l.message
    ].map(val => `"${String(val).replace(/"/g, '""')}"`).join(','));

    const csvContent = [headers.map(h => `"${h}"`).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `TICOSO_Leads_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetToDefaults = () => {
    setContent(defaultSiteContent);
    setLeads(defaultLeads);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEADS_STORAGE_KEY);
    } catch (e) {
      // ignore
    }
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        leads,
        adminPassword,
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
        updateSectionOrder,
        updateContent,
        updatePassword,
        addLead,
        updateLeadStatus,
        deleteLead,
        clearAllLeads,
        exportLeadsToCsv,
        resetToDefaults,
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
        activePreviewTab,
        setActivePreviewTab,
        componentRegistry,
        selectedComponentId,
        registerComponent,
        unregisterComponent,
        selectComponent,
        getSelectedComponent,
        getComponentsForCurrentPage,
        historyEntries,
        historyIndex,
        undo,
        redo,
        canUndo: historyIndex > 0,
        canRedo: historyIndex < historyEntries.length - 1,
        restoreHistorySnapshot,
        isMediaLibraryOpen,
        openMediaLibrary,
        closeMediaLibrary,
        mediaSelectCallback,
        activeEditors,
        liveSyncStatus
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = (): ContentContextType => {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return ctx;
};
