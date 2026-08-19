/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import {
  Home,
  AboutUs,
  VisionMission,
  OurStory,
  Programmes,
  Projects,
  Impact,
  SuccessStories,
  News,
  Gallery,
  Resources,
  Partners,
  Volunteer,
  Careers,
  Contact,
  Events,
  Donate,
  PrivacyPolicy,
  TermsOfService,
} from '../../pages/Placeholders';
import { EditorMode, ViewportMode, EditableSection, SelectedTarget } from './types';
import { SITE_ROUTES, getRouteByIdOrPath } from '../../config/routesRegistry';

interface VisualCanvasProps {
  mode: EditorMode;
  viewport: ViewportMode;
  selectedTarget: SelectedTarget | null;
  onSelectTarget: (target: SelectedTarget) => void;
  activeSection: EditableSection;
  setActiveSection: (section: EditableSection) => void;
}

const PAGE_COMPONENTS: Record<string, React.ReactNode> = {
  home: <Home />,
  about: <AboutUs />,
  vision: <VisionMission />,
  story: <OurStory />,
  work: <Programmes />,
  programmes: <Programmes />,
  projects: <Projects />,
  news: <News />,
  gallery: <Gallery />,
  resources: <Resources />,
  publications: <Resources />,
  partners: <Partners />,
  volunteer: <Volunteer />,
  careers: <Careers />,
  contact: <Contact />,
  impact: <Impact />,
  success: <SuccessStories />,
  events: <Events />,
  donate: <Donate />,
  privacy: <PrivacyPolicy />,
  terms: <TermsOfService />,
};

export const VisualCanvas: React.FC<VisualCanvasProps> = ({
  mode,
  viewport,
  selectedTarget,
  onSelectTarget,
  activeSection,
  setActiveSection,
}) => {
  const { content, activePreviewTab, setActivePreviewTab } = useContent();

  // Determine width based on viewport mode
  const getViewportWidthClass = () => {
    if (viewport === 'mobile') return 'max-w-[395px] my-6 rounded-[40px] border-[12px] border-slate-900 shadow-2xl overflow-hidden';
    if (viewport === 'tablet') return 'max-w-[780px] my-6 rounded-3xl border-[8px] border-slate-900 shadow-2xl overflow-hidden';
    return 'w-full';
  };

  const handleWrapperClick = (sec: EditableSection, label: string, e: React.MouseEvent) => {
    if (mode !== 'edit') return;
    e.stopPropagation();
    onSelectTarget({ section: sec, elementLabel: label });
    setActiveSection(sec);
  };

  return (
    <div className="flex-1 bg-slate-100 overflow-y-auto flex flex-col items-center relative p-2 sm:p-4 select-none">
      
      {/* Studio Dynamic Page Selector Bar generated from React Routes */}
      <div className="bg-white/95 backdrop-blur-md px-3 py-2 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-1.5 mb-3 z-10 text-xs font-bold text-slate-700 overflow-x-auto max-w-full">
        <span className="text-[10px] uppercase font-bold text-slate-400 px-2 shrink-0 flex items-center gap-1">
          <Icons.Layers className="w-3.5 h-3.5 text-[#075E54]" /> Pages ({SITE_ROUTES.length}):
        </span>
        {SITE_ROUTES.map((route) => {
          const isActive = activePreviewTab === route.id;
          return (
            <button
              key={route.id}
              type="button"
              onClick={() => {
                setActivePreviewTab(route.id);
                if (route.editableSections.length > 0) {
                  setActiveSection(route.editableSections[0]);
                }
              }}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#075E54] text-white shadow-sm ring-2 ring-emerald-400/40 font-extrabold'
                  : 'hover:bg-slate-100 text-slate-600 font-medium'
              }`}
            >
              <span>{route.name}</span>
            </button>
          );
        })}
      </div>

      {/* Viewport Frame */}
      <div className={`transition-all duration-300 bg-white shadow-lg relative min-h-[800px] ${getViewportWidthClass()}`}>
        
        {/* Mobile / Tablet notch header */}
        {viewport !== 'desktop' && (
          <div className="bg-slate-900 text-white h-6 flex items-center justify-between px-6 text-[10px] font-mono">
            <span>9:41 AM</span>
            <div className="w-16 h-3 bg-slate-800 rounded-full" />
            <div className="flex items-center gap-1">
              <span>5G</span>
              <div className="w-3 h-2 bg-emerald-400 rounded-xs" />
            </div>
          </div>
        )}

        {/* Live Canvas Content Wrapper */}
        <div className={`relative ${mode === 'edit' ? 'cursor-pointer' : ''}`}>
          <div className="relative">
            {PAGE_COMPONENTS[activePreviewTab] || <Home />}
          </div>
        </div>

      </div>
    </div>
  );
};
