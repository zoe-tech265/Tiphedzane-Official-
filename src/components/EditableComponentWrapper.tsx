/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableSection } from './VisualBuilder/types';
import { ComponentType, RegisteredComponent } from './VisualBuilder/ComponentRegistry';
import { ErrorBoundary } from './ErrorBoundary';

interface EditableComponentWrapperProps {
  componentId?: string;
  componentType?: ComponentType;
  section: EditableSection;
  label: string;
  properties?: Record<string, any>;
  currentValue?: any;
  onSave?: (newValue: any) => void;
  children: React.ReactNode;
  className?: string;
  badgePosition?: 'top-right' | 'top-left' | 'top-center';
}

export const EditableComponentWrapper: React.FC<EditableComponentWrapperProps> = ({
  componentId,
  componentType = 'Card',
  section,
  label,
  properties,
  currentValue,
  onSave,
  children,
  className = '',
  badgePosition = 'top-right'
}) => {
  const {
    isAdminModalOpen,
    isEditMode,
    activePreviewTab,
    selectedComponentId,
    selectComponent,
    registerComponent,
    unregisterComponent,
  } = useContent();

  const [isHovered, setIsHovered] = useState(false);

  const effectivePageId = activePreviewTab || 'home';
  const effectiveComponentId = componentId || `${effectivePageId}_${section}_${label.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;

  const isSelected = selectedComponentId === effectiveComponentId;

  // Automatically register this rendered component in the Visual CMS Component Registry
  useEffect(() => {
    const comp: RegisteredComponent = {
      componentId: effectiveComponentId,
      componentType,
      pageId: effectivePageId,
      elementLabel: label,
      section,
      properties,
      currentValue,
      onSave,
    };

    registerComponent(comp);

    return () => {
      unregisterComponent(effectiveComponentId);
    };
  }, [
    effectiveComponentId,
    componentType,
    effectivePageId,
    label,
    section,
    properties,
    currentValue,
    onSave,
    registerComponent,
    unregisterComponent,
  ]);

  // If Admin Studio is closed OR Edit Mode is disabled, render standard children
  if (!isAdminModalOpen || !isEditMode) {
    return <ErrorBoundary sectionName={label}>{children}</ErrorBoundary>;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      selectComponent(effectiveComponentId, section, label);
    } catch (err) {
      console.error('Error selecting target visual component:', err);
    }
  };

  const getBadgePositionClass = () => {
    if (badgePosition === 'top-left') return 'top-3 left-3';
    if (badgePosition === 'top-center') return 'top-3 left-1/2 -translate-x-1/2';
    return 'top-3 right-3';
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClickCapture={handleClick}
      className={`relative transition-all duration-200 cursor-pointer rounded-2xl ${
        isSelected
          ? 'outline outline-3 outline-emerald-600 ring-4 ring-emerald-500/30 bg-emerald-500/[0.06] shadow-2xl z-20'
          : isHovered
          ? 'outline outline-2 outline-emerald-400 bg-emerald-500/[0.04] shadow-lg z-10'
          : 'outline outline-1 outline-emerald-500/40 hover:outline-emerald-500'
      } ${className}`}
      title={`Click to edit ${componentType}: ${label}`}
    >
      {/* Canva-Style Selection & Hover Header Badge */}
      {(isHovered || isSelected) && (
        <div className={`absolute ${getBadgePositionClass()} z-40 pointer-events-none animate-fade-in flex items-center gap-1.5`}>
          <div
            className={`font-sans text-xs font-extrabold px-3 py-1 rounded-full shadow-2xl flex items-center gap-1.5 backdrop-blur-md border ${
              isSelected
                ? 'bg-emerald-600 text-white border-emerald-300 ring-2 ring-emerald-400/50'
                : 'bg-[#075E54] text-emerald-100 border-emerald-400/40'
            }`}
          >
            <Icons.Pencil className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>
              {isSelected ? 'Editing' : 'Click to Edit'} {componentType}: {label}
            </span>
          </div>
        </div>
      )}

      {/* Canva-Style Corner Control Handles when selected */}
      {isSelected && (
        <>
          <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-emerald-600 border-2 border-white rounded-full z-30 shadow-md" />
          <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-emerald-600 border-2 border-white rounded-full z-30 shadow-md" />
          <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-emerald-600 border-2 border-white rounded-full z-30 shadow-md" />
          <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-emerald-600 border-2 border-white rounded-full z-30 shadow-md" />
        </>
      )}

      <ErrorBoundary sectionName={label}>{children}</ErrorBoundary>
    </div>
  );
};
