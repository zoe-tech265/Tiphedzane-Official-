/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EditorMode = 'view' | 'edit';
export type ViewportMode = 'desktop' | 'tablet' | 'mobile';
export type UserRole = 'Developer' | 'Administrator' | 'Editor' | 'Content Manager' | 'Viewer';

export type EditableSection = 
  | 'hero'
  | 'about'
  | 'vision'
  | 'story'
  | 'stats'
  | 'impact'
  | 'programmes'
  | 'projects'
  | 'news'
  | 'gallery'
  | 'team'
  | 'board'
  | 'faqs'
  | 'documents'
  | 'resources'
  | 'getInvolved'
  | 'volunteer'
  | 'donate'
  | 'contact'
  | 'social'
  | 'partners'
  | 'careers'
  | 'events'
  | 'success'
  | 'stories'
  | 'impact-stories'
  | 'privacy'
  | 'terms'
  | 'navigation'
  | 'inbox'
  | 'developer'
  | 'diagnostics'
  | 'aboutPreview'
  | 'callToAction'
  | 'cta'
  | 'seo';

export interface SelectedTarget {
  section: EditableSection;
  itemId?: string; // Optional ID for collection items (stats, programmes, news, team, etc.)
  subField?: string; // e.g. 'titleMain', 'description', 'bgImageUrl', 'primaryCta'
  elementLabel?: string;
}

export type AutoSaveStatus = 'saved' | 'unsaved' | 'saving' | 'publishing';
