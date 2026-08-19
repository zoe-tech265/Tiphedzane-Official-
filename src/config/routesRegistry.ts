/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EditableSection } from '../components/VisualBuilder/types';

export interface RouteRegistryItem {
  id: string; // Permanent Unique Page ID (e.g., 'home', 'about', 'projects', 'news', 'gallery', 'donate')
  name: string;
  path: string;
  jsonFile: string; // Exact JSON file for this page ID (e.g., 'home.json', 'projects.json')
  iconName: string;
  category: string;
  description: string;
  editableSections: EditableSection[];
  isGlobalSection?: boolean;
}

export const SITE_ROUTES: RouteRegistryItem[] = [
  {
    id: 'home',
    name: 'Home',
    path: '/',
    jsonFile: 'home.json',
    iconName: 'Home',
    category: 'Core Pages',
    description: 'Main homepage featuring hero banner, statistics, programmes, and news.',
    editableSections: ['hero', 'stats', 'programmes', 'projects', 'news', 'about', 'faqs']
  },
  {
    id: 'about',
    name: 'About',
    path: '/about',
    jsonFile: 'about.json',
    iconName: 'Info',
    category: 'About',
    description: 'TICOSO background, history, governance, leadership staff, and board.',
    editableSections: ['about', 'team', 'board']
  },
  {
    id: 'vision',
    name: 'Vision & Mission',
    path: '/about/vision',
    jsonFile: 'vision.json',
    iconName: 'Target',
    category: 'About',
    description: 'Strategic vision, core mission, and organizational values.',
    editableSections: ['vision']
  },
  {
    id: 'story',
    name: 'Our Story',
    path: '/about/story',
    jsonFile: 'story.json',
    iconName: 'BookOpen',
    category: 'About',
    description: 'Historical journey and establishment in Nsanje District, Malawi.',
    editableSections: ['story']
  },
  {
    id: 'work',
    name: 'Work',
    path: '/programmes',
    jsonFile: 'programmes.json',
    iconName: 'Briefcase',
    category: 'Work & Projects',
    description: 'Community development programmes in Health, Education, WASH, and Agriculture.',
    editableSections: ['programmes']
  },
  {
    id: 'programmes',
    name: 'Programmes',
    path: '/programmes',
    jsonFile: 'programmes.json',
    iconName: 'Briefcase',
    category: 'Work & Projects',
    description: 'Community development programmes in Health, Education, WASH, and Agriculture.',
    editableSections: ['programmes']
  },
  {
    id: 'projects',
    name: 'Projects',
    path: '/projects',
    jsonFile: 'projects.json',
    iconName: 'FolderKanban',
    category: 'Work & Projects',
    description: 'Active and completed field projects across Nsanje District.',
    editableSections: ['projects']
  },
  {
    id: 'news',
    name: 'News',
    path: '/news',
    jsonFile: 'news.json',
    iconName: 'Newspaper',
    category: 'Media & News',
    description: 'Latest news, press releases, and community field updates.',
    editableSections: ['news']
  },
  {
    id: 'resources',
    name: 'Resources',
    path: '/resources',
    jsonFile: 'resources.json',
    iconName: 'FileText',
    category: 'Publications',
    description: 'Public documents, governance policies, and annual reports.',
    editableSections: ['resources', 'documents']
  },
  {
    id: 'gallery',
    name: 'Gallery',
    path: '/gallery',
    jsonFile: 'gallery.json',
    iconName: 'Image',
    category: 'Media & News',
    description: 'High-resolution photo and video gallery of field activities.',
    editableSections: ['gallery']
  },
  {
    id: 'publications',
    name: 'Publications',
    path: '/resources',
    jsonFile: 'resources.json',
    iconName: 'FileSpreadsheet',
    category: 'Publications',
    description: 'Downloadable financial audits, research papers, and newsletters.',
    editableSections: ['documents', 'resources']
  },
  {
    id: 'volunteer',
    name: 'Volunteer',
    path: '/volunteer',
    jsonFile: 'volunteer.json',
    iconName: 'HeartHandshake',
    category: 'Get Involved',
    description: 'Volunteer opportunities, application details, and community roles.',
    editableSections: ['volunteer', 'getInvolved']
  },
  {
    id: 'donate',
    name: 'Donate',
    path: '/donate',
    jsonFile: 'donate.json',
    iconName: 'Heart',
    category: 'Get Involved',
    description: 'Bank transfers, mobile money, and donor giving options.',
    editableSections: ['donate', 'getInvolved']
  },
  {
    id: 'contact',
    name: 'Contact',
    path: '/contact',
    jsonFile: 'contact.json',
    iconName: 'Mail',
    category: 'Contact',
    description: 'Office location, email, telephone, and online inquiry form.',
    editableSections: ['contact']
  },
  {
    id: 'impact',
    name: 'Impact Statistics',
    path: '/impact',
    jsonFile: 'impact.json',
    iconName: 'BarChart3',
    category: 'Impact',
    description: 'Audited impact metrics and community reach statistics.',
    editableSections: ['impact', 'stats']
  },
  {
    id: 'success',
    name: 'Success Stories',
    path: '/impact/success',
    jsonFile: 'success.json',
    iconName: 'Award',
    category: 'Impact',
    description: 'First-person beneficiary testimonials and impact case studies.',
    editableSections: ['success']
  },
  {
    id: 'partners',
    name: 'Partners',
    path: '/partners',
    jsonFile: 'partners.json',
    iconName: 'Handshake',
    category: 'Resources',
    description: 'Donor agencies, government partners, and strategic allies.',
    editableSections: ['partners']
  },
  {
    id: 'careers',
    name: 'Careers',
    path: '/careers',
    jsonFile: 'careers.json',
    iconName: 'UserPlus',
    category: 'Get Involved',
    description: 'Job vacancies, consultancy calls, and internships.',
    editableSections: ['careers', 'getInvolved']
  },
  {
    id: 'events',
    name: 'Events',
    path: '/events',
    jsonFile: 'events.json',
    iconName: 'Calendar',
    category: 'Media & News',
    description: 'Upcoming community summits, workshops, and awareness drives.',
    editableSections: ['events']
  },
  {
    id: 'privacy',
    name: 'Privacy Policy',
    path: '/privacy',
    jsonFile: 'privacy.json',
    iconName: 'ShieldCheck',
    category: 'Legal & Governance',
    description: 'TICOSO privacy notice, beneficiary data protection, and GDPR policy.',
    editableSections: ['privacy']
  },
  {
    id: 'terms',
    name: 'Terms of Service',
    path: '/terms',
    jsonFile: 'terms.json',
    iconName: 'FileCheck',
    category: 'Legal & Governance',
    description: 'Website terms of use, NGO registration, and governance disclaimers.',
    editableSections: ['terms']
  }
];

export interface GlobalSectionItem {
  id: string;
  name: string;
  jsonFile: string;
  iconName: string;
  section: EditableSection;
  description: string;
}

export const GLOBAL_EDITABLE_SECTIONS: GlobalSectionItem[] = [
  {
    id: 'navigation',
    name: 'Navigation',
    jsonFile: 'navigation.json',
    iconName: 'Menu',
    section: 'navigation',
    description: 'Header logo, district motto, registration label, and menu bar.'
  },
  {
    id: 'footer',
    name: 'Footer',
    jsonFile: 'footer.json',
    iconName: 'LayoutFooter',
    section: 'social',
    description: 'Social media links, footer text, copyright, and district address.'
  },
  {
    id: 'settings',
    name: 'Settings',
    jsonFile: 'settings.json',
    iconName: 'Settings',
    section: 'developer',
    description: 'System settings, performance diagnostics, and developer options.'
  },
  {
    id: 'inbox',
    name: 'Inbox',
    jsonFile: 'inbox.json',
    iconName: 'Inbox',
    section: 'inbox',
    description: 'Contact submissions, volunteer inquiries, and partnership leads.'
  },
  {
    id: 'diagnostics',
    name: 'CMS Diagnostics',
    jsonFile: 'diagnostics.json',
    iconName: 'Stethoscope',
    section: 'diagnostics',
    description: 'Developer diagnostic tool for route, Page ID, JSON, and mapping checks.'
  }
];

export function getAllWebsitePages(): RouteRegistryItem[] {
  return SITE_ROUTES;
}

export function getRouteByIdOrPath(idOrPath: string): RouteRegistryItem | undefined {
  return SITE_ROUTES.find(r => r.id === idOrPath || r.path === idOrPath);
}

export interface PageMappingValidationResult {
  valid: boolean;
  routePath: string;
  pageId: string;
  jsonFile: string;
  section: string;
  error?: string;
  fieldCount: number;
  missingFields: string[];
}

export function validateCmsPageMapping(
  currentRoutePath: string,
  pageId: string,
  section: EditableSection,
  content: any
): PageMappingValidationResult {
  const route = getRouteByIdOrPath(pageId);
  const globalSec = GLOBAL_EDITABLE_SECTIONS.find(g => g.id === pageId || g.section === section);

  if (!route && !globalSec) {
    return {
      valid: false,
      routePath: currentRoutePath,
      pageId,
      jsonFile: `${pageId}.json`,
      section,
      error: `CRITICAL MAPPING FAILURE: Page ID '${pageId}' is not registered in SITE_ROUTES or GLOBAL_EDITABLE_SECTIONS.`,
      fieldCount: 0,
      missingFields: ['pageId_unregistered'],
    };
  }

  const expectedJsonFile = route ? route.jsonFile : globalSec?.jsonFile || `${pageId}.json`;
  const expectedPath = route ? route.path : currentRoutePath;

  // Verify route section alignment
  if (route && !route.editableSections.includes(section)) {
    return {
      valid: false,
      routePath: currentRoutePath,
      pageId,
      jsonFile: expectedJsonFile,
      section,
      error: `PAGE MAPPING MISMATCH: Route '${currentRoutePath}' (Page ID '${pageId}', File '${expectedJsonFile}') cannot open section '${section}'. Allowed sections for this page: [${route.editableSections.join(', ')}].`,
      fieldCount: 0,
      missingFields: ['section_mismatch'],
    };
  }

  const missingFields: string[] = [];
  let fieldCount = 0;

  if (content) {
    if (section === 'hero' && content.hero) {
      fieldCount = Object.keys(content.hero).length;
      if (!content.hero.titleMain) missingFields.push('hero.titleMain');
    } else if (section === 'about' && content.about) {
      fieldCount = Object.keys(content.about).length;
      if (!content.about.headline) missingFields.push('about.headline');
    } else if (section === 'contact' && content.contact) {
      fieldCount = Object.keys(content.contact).length;
      if (!content.contact.email) missingFields.push('contact.email');
    } else if (section === 'projects' && content.projects) {
      fieldCount = Array.isArray(content.projects) ? content.projects.length : 0;
    } else if (section === 'news' && content.news) {
      fieldCount = Array.isArray(content.news) ? content.news.length : 0;
    } else if (section === 'programmes' && content.programmes) {
      fieldCount = Array.isArray(content.programmes) ? content.programmes.length : 0;
    } else {
      fieldCount = 5;
    }
  }

  return {
    valid: true,
    routePath: expectedPath,
    pageId,
    jsonFile: expectedJsonFile,
    section,
    fieldCount,
    missingFields,
  };
}
