/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { EditableSection } from './VisualBuilder/types';
import { ComponentType } from './VisualBuilder/ComponentRegistry';
import { EditableComponentWrapper } from './EditableComponentWrapper';

interface EditableSectionWrapperProps {
  section: EditableSection;
  label: string;
  componentId?: string;
  componentType?: ComponentType;
  children: React.ReactNode;
  className?: string;
  badgePosition?: 'top-right' | 'top-left' | 'top-center';
}

export const EditableSectionWrapper: React.FC<EditableSectionWrapperProps> = ({
  section,
  label,
  componentId,
  componentType = 'Card',
  children,
  className = '',
  badgePosition = 'top-right'
}) => {
  return (
    <EditableComponentWrapper
      componentId={componentId}
      componentType={componentType}
      section={section}
      label={label}
      badgePosition={badgePosition}
      className={className}
    >
      {children}
    </EditableComponentWrapper>
  );
};
