/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EditableSection } from './types';

export type ComponentType =
  | 'Heading'
  | 'Paragraph'
  | 'Image'
  | 'Button'
  | 'Card'
  | 'Gallery'
  | 'Video'
  | 'Logo'
  | 'Partner'
  | 'Counter'
  | 'Timeline'
  | 'Document'
  | 'Footer'
  | 'Navigation'
  | 'Social'
  | 'Map'
  | 'Custom';

export interface RegisteredComponent {
  componentId: string;
  componentType: ComponentType;
  pageId: string; // Auto-derived from current URL (e.g., 'home', 'about', 'projects', 'contact', etc.)
  elementLabel: string;
  section?: EditableSection;
  properties?: Record<string, any>;
  currentValue?: any;
  onSave?: (newValue: any) => void;
}

export const ROUTE_PAGE_MAP: Record<string, { pageId: string; pageTitle: string }> = {
  '/': { pageId: 'home', pageTitle: 'Home' },
  '/about': { pageId: 'about', pageTitle: 'About TICOSO' },
  '/about/vision': { pageId: 'vision', pageTitle: 'Vision & Mission' },
  '/about/story': { pageId: 'story', pageTitle: 'Our Story' },
  '/programmes': { pageId: 'programmes', pageTitle: 'Programmes' },
  '/projects': { pageId: 'projects', pageTitle: 'Featured Projects' },
  '/news': { pageId: 'news', pageTitle: 'Latest News' },
  '/gallery': { pageId: 'gallery', pageTitle: 'Media Gallery' },
  '/resources': { pageId: 'resources', pageTitle: 'Resources' },
  '/partners': { pageId: 'partners', pageTitle: 'Partners' },
  '/volunteer': { pageId: 'volunteer', pageTitle: 'Volunteer' },
  '/careers': { pageId: 'careers', pageTitle: 'Careers' },
  '/contact': { pageId: 'contact', pageTitle: 'Contact Us' },
  '/impact': { pageId: 'impact', pageTitle: 'Impact Statistics' },
  '/impact/success': { pageId: 'success', pageTitle: 'Success Stories' },
  '/events': { pageId: 'events', pageTitle: 'Events' },
  '/donate': { pageId: 'donate', pageTitle: 'Donate' },
  '/privacy': { pageId: 'privacy', pageTitle: 'Privacy Policy' },
  '/terms': { pageId: 'terms', pageTitle: 'Terms of Service' },
};

/**
 * Automatically resolves the permanent pageId and Title from any React Router URL or path.
 */
export function getPageIdFromPath(pathname: string): { pageId: string; pageTitle: string } {
  const cleanPath = (pathname || '/').split('?')[0].split('#')[0];
  
  if (ROUTE_PAGE_MAP[cleanPath]) {
    return ROUTE_PAGE_MAP[cleanPath];
  }

  // Fallback for sub-routes or unknown paths
  const segments = cleanPath.split('/').filter(Boolean);
  if (segments.length === 0) {
    return { pageId: 'home', pageTitle: 'Home' };
  }

  const rawId = segments.join('_');
  const formattedTitle = segments[segments.length - 1]
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase());

  return {
    pageId: rawId,
    pageTitle: formattedTitle
  };
}
