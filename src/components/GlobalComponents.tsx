/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, Link, useNavigationType } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { convertGoogleDriveUrl, extractDriveFileId, handleImageError, NEUTRAL_IMAGE_PLACEHOLDER, upgradeImageQuality } from '../utils/imageUtils';

export interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  imagePosition?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = '',
  fallbackSrc = NEUTRAL_IMAGE_PLACEHOLDER,
  imagePosition,
  objectFit,
  className = '',
  style,
  onError,
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState<string>(() => upgradeImageQuality(convertGoogleDriveUrl(src)));
  const [retryStage, setRetryStage] = useState<number>(0);

  useEffect(() => {
    setImgSrc(upgradeImageQuality(convertGoogleDriveUrl(src)));
    setRetryStage(0);
  }, [src]);

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const driveId = extractDriveFileId(src || '');
    if (driveId) {
      if (retryStage === 0) {
        // Try Google Drive thumbnail endpoint
        setRetryStage(1);
        setImgSrc(`https://drive.google.com/thumbnail?id=${driveId}&sz=w2560`);
        return;
      } else if (retryStage === 1) {
        // Try uc?export=view endpoint
        setRetryStage(2);
        setImgSrc(`https://drive.google.com/uc?export=view&id=${driveId}`);
        return;
      }
    }

    // Final fallback: neutral placeholder card
    setImgSrc(fallbackSrc || NEUTRAL_IMAGE_PLACEHOLDER);
    if (onError) {
      onError(e);
    }
  };

  // Compute precise object-fit and position.
  // Default to 'center 15%' (top/forehead-focused crop) so head tops are NEVER cut off!
  let computedFit = objectFit || (imagePosition === 'contain' ? 'contain' : 'cover');
  let computedPosition = 'center 15%';

  if (imagePosition) {
    if (imagePosition === 'top') computedPosition = 'center 5%';
    else if (imagePosition === 'top-center') computedPosition = 'center 10%';
    else if (imagePosition === 'center') computedPosition = 'center center';
    else if (imagePosition === 'bottom') computedPosition = 'center 90%';
    else if (imagePosition === 'left') computedPosition = 'left center';
    else if (imagePosition === 'right') computedPosition = 'right center';
    else if (imagePosition === 'top-left') computedPosition = 'left top';
    else if (imagePosition === 'top-right') computedPosition = 'right top';
    else if (imagePosition === 'contain') {
      computedFit = 'contain';
      computedPosition = 'center center';
    } else {
      computedPosition = imagePosition;
    }
  }

  const safeFallback = (fallbackSrc && fallbackSrc.trim() !== '') ? fallbackSrc : NEUTRAL_IMAGE_PLACEHOLDER;
  const resolvedSrc = (imgSrc && imgSrc.trim() !== '') ? imgSrc : safeFallback;

  const { src: _ignoredSrc, ...restProps } = props as any;

  return (
    <img
      {...restProps}
      src={resolvedSrc}
      alt={alt}
      onError={handleError}
      className={className}
      style={{
        objectFit: computedFit,
        objectPosition: computedPosition,
        ...style,
      }}
      referrerPolicy="no-referrer"
    />
  );
};

// Dynamic Icon Resolver Helper
export const DynamicIcon = ({ name, className = "w-5 h-5" }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

// Section Title
interface SectionTitleProps {
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center' | 'right';
  badge?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  alignment = 'center',
  badge
}) => {
  const isCenter = alignment === 'center';
  const isRight = alignment === 'right';

  return (
    <div className={`mb-12 lg:mb-16 ${isCenter ? 'text-center max-w-3xl mx-auto' : isRight ? 'text-right' : 'text-left'}`}>
      {badge && (
        <span className="inline-block px-4 py-1.5 text-xs lg:text-sm font-bold uppercase tracking-wider text-brand-green-700 bg-brand-green-50 rounded-full mb-3.5">
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 lg:mt-6 text-base md:text-lg lg:text-xl text-slate-600 leading-relaxed font-sans font-normal">
          {subtitle}
        </p>
      )}
      <div className={`h-1.5 w-20 bg-brand-green-500 rounded-full mt-5 ${isCenter ? 'mx-auto' : isRight ? 'ml-auto' : 'mr-auto'}`} />
    </div>
  );
};

// Buttons
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  iconPosition?: 'left' | 'right';
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  className = '',
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center font-bold rounded-xl transition-all duration-300 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-offset-2 active:scale-98 select-none";
  
  const variants = {
    primary: "bg-brand-green-600 hover:bg-brand-green-700 text-white shadow-md hover:shadow-lg hover:shadow-brand-green-600/15 focus:ring-brand-green-500",
    secondary: "bg-brand-blue-600 hover:bg-brand-blue-700 text-white shadow-md hover:shadow-lg hover:shadow-brand-blue-600/15 focus:ring-brand-blue-500",
    outline: "border-2 border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-slate-500",
    ghost: "text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:ring-slate-500",
    accent: "bg-brand-warm-500 hover:bg-brand-warm-600 text-white shadow-md hover:shadow-lg hover:shadow-brand-warm-500/15 focus:ring-brand-warm-500"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs lg:text-sm gap-1.5",
    md: "px-5 lg:px-6 py-2.5 lg:py-3 text-sm lg:text-base gap-2",
    lg: "px-7 lg:px-9 py-3.5 lg:py-4 text-base lg:text-lg gap-3"
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <DynamicIcon name={icon} className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />}
      {children}
      {icon && iconPosition === 'right' && <DynamicIcon name={icon} className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />}
    </button>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = (props) => {
  return <PrimaryButton variant="secondary" {...props} />;
};

// Theme Toggle Prepared placeholder
export const ThemeToggle: React.FC = () => {
  return (
    <button
      onClick={() => alert("Note: Dark mode design system is prepared and will be fully configured in a future turn.")}
      className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
      title="Toggle Dark Mode"
    >
      <Icons.Sun className="w-5 h-5 block dark:hidden" />
      <Icons.Moon className="w-5 h-5 hidden dark:block" />
    </button>
  );
};

// Card Wrapper
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverEffect = true
}) => {
  const interactive = !!onClick;
  return (
    <div
      onClick={onClick}
      className={`bg-white border border-slate-100/80 rounded-2xl overflow-hidden p-6 shadow-[0_2px_12px_rgba(15,23,42,0.02)] 
        ${hoverEffect ? 'hover:shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:border-slate-200/50 transition-all duration-300 transform hover:-translate-y-1' : ''} 
        ${interactive ? 'cursor-pointer' : ''} 
        ${className}`}
    >
      {children}
    </div>
  );
};

// Feature Card
export const FeatureCard: React.FC<{
  title: string;
  description: string;
  icon: string;
  color?: string;
}> = ({ title, description, icon, color = 'bg-brand-green-50 text-brand-green-600' }) => {
  return (
    <Card hoverEffect={true} className="flex flex-col items-start text-left h-full">
      <div className={`p-3.5 rounded-xl mb-4.5 ${color} shadow-2xs`}>
        <DynamicIcon name={icon} className="w-6 h-6" />
      </div>
      <h3 className="font-display text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed font-sans">{description}</p>
    </Card>
  );
};

// Statistic Card
export const StatisticCard: React.FC<{
  value: string;
  label: string;
  subtext?: string;
  icon: string;
}> = ({ value, label, subtext, icon }) => {
  return (
    <Card hoverEffect={true} className="flex flex-col items-center text-center p-8 lg:p-10 xl:p-12 bg-white border border-slate-100">
      <div className="p-4 bg-brand-green-50 text-brand-green-600 rounded-full mb-5 shadow-2xs">
        <DynamicIcon name={icon} className="w-8 h-8 lg:w-10 lg:h-10" />
      </div>
      <span className="font-display text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-extrabold text-brand-green-600 tracking-tight">
        {value}
      </span>
      <h4 className="font-sans font-bold text-slate-800 mt-3 text-base lg:text-lg xl:text-xl">{label}</h4>
      {subtext && <p className="text-xs lg:text-sm text-slate-500 mt-1.5 font-sans leading-relaxed max-w-xs">{subtext}</p>}
    </Card>
  );
};

// Animated Counter
export const AnimatedCounter: React.FC<{
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}> = ({ target, suffix = '', duration = 1800, className = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [target, duration]);

  return (
    <span className={className || "font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-brand-green-600 tracking-tight block"}>
      {(count ?? 0).toLocaleString()}{suffix}
    </span>
  );
};

// Programme Card
export const ProgrammeCard: React.FC<{
  title: string;
  description: string;
  icon: string;
  beneficiaries: number;
  colorClass: string;
  onClickDetails?: () => void;
}> = ({ title, description, icon, beneficiaries, colorClass, onClickDetails }) => {
  return (
    <Card hoverEffect={true} className="flex flex-col justify-between h-full border border-slate-100/80 p-6 lg:p-8 xl:p-10">
      <div>
        <div className={`p-4 rounded-2xl inline-flex mb-6 bg-brand-green-50/40 text-${colorClass} shadow-2xs`}>
          <DynamicIcon name={icon} className="w-8 h-8 lg:w-9 lg:h-9" />
        </div>
        <h3 className="font-display text-xl lg:text-2xl xl:text-3xl font-extrabold text-slate-900 mb-3.5 leading-snug">{title}</h3>
        <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-6 font-sans">{description}</p>
      </div>

      <div className="pt-5 border-t border-slate-100/80 flex items-center justify-between mt-auto">
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 uppercase tracking-wider font-mono font-semibold">Impact Reached</span>
          <span className="text-base lg:text-lg font-extrabold text-slate-900">{(beneficiaries ?? 0).toLocaleString()}+</span>
        </div>
        <button 
          onClick={onClickDetails}
          className="text-brand-green-600 hover:text-brand-green-700 font-bold text-xs lg:text-sm inline-flex items-center gap-1.5 cursor-pointer"
        >
          Details <Icons.ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </Card>
  );
};

// Project Card
export const ProjectCard: React.FC<{
  title: string;
  description: string;
  location: string;
  status: 'planning' | 'ongoing' | 'completed';
  beneficiaries: number;
  imageUrl: string;
  onClickDetails?: () => void;
}> = ({ title, description, location, status, beneficiaries, imageUrl, onClickDetails }) => {
  
  const statusLabels = {
    planning: { bg: 'bg-amber-50 text-amber-700 border-amber-200/60', label: 'Planning Phase' },
    ongoing: { bg: 'bg-blue-50 text-blue-700 border-blue-200/60', label: 'Active Implementation' },
    completed: { bg: 'bg-emerald-50 text-emerald-700 border-emerald-200/60', label: 'Completed Outcome' }
  };

  const statusConfig = statusLabels[status] || statusLabels.ongoing;

  return (
    <div className="bg-white border border-slate-100/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(15,23,42,0.02)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:border-slate-200/50 transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full group">
      <div className="relative h-52 lg:h-60 xl:h-64 overflow-hidden bg-slate-50">
        <SafeImage 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
          loading="lazy"
        />
        <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-lg border ${statusConfig.bg} shadow-2xs`}>
          {statusConfig.label}
        </span>
      </div>

      <div className="p-6 lg:p-8 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs lg:text-sm text-slate-500 mb-2 font-mono">
          <Icons.MapPin className="w-4 h-4 text-brand-green-600" />
          <span>{location}</span>
        </div>

        <h3 className="font-display text-lg lg:text-xl xl:text-2xl font-bold text-slate-900 mb-2.5 group-hover:text-brand-green-600 transition-colors line-clamp-1">{title}</h3>
        <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-5 line-clamp-2 font-sans">{description}</p>
        
        <div className="mt-auto pt-4.5 border-t border-slate-100/80 flex items-center justify-between">
          <span className="text-xs lg:text-sm text-slate-500 font-sans">
            Target: <strong className="text-slate-800 font-bold">{(beneficiaries ?? 0).toLocaleString()} residents</strong>
          </span>
          <button 
            onClick={onClickDetails}
            className="text-brand-green-600 hover:text-brand-green-700 text-xs lg:text-sm font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            Read Brief <Icons.ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Gallery Card
export const GalleryCard: React.FC<{
  title: string;
  description: string;
  imageUrl: string;
  location: string;
  category: string;
  date: string;
}> = ({ title, description, imageUrl, location, category, date }) => {
  return (
    <div className="group relative rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(15,23,42,0.02)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-all duration-300 bg-slate-100 aspect-4/3 transform hover:-translate-y-1">
      <SafeImage 
        src={imageUrl} 
        alt={title} 
        className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white flex flex-col justify-end">
        <span className="text-xs uppercase font-bold tracking-wider text-brand-green-300 mb-1.5">
          {category.replace('-', ' ')}
        </span>
        <h3 className="font-display text-lg lg:text-xl font-bold mb-1.5 line-clamp-1">{title}</h3>
        <p className="text-xs lg:text-sm text-slate-300 line-clamp-2 font-sans mb-3.5">{description}</p>
        <div className="flex items-center justify-between text-xs text-slate-400 border-t border-white/10 pt-2.5 font-mono">
          <span className="flex items-center gap-1">
            <Icons.MapPin className="w-3.5 h-3.5 text-brand-green-400" /> {location}
          </span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
};

// News Card
export const NewsCard: React.FC<{
  title: string;
  summary: string;
  category: string;
  publishDate: string;
  readTime: string;
  imageUrl: string;
  onClick?: () => void;
}> = ({ title, summary, category, publishDate, readTime, imageUrl, onClick }) => {
  return (
    <Card hoverEffect={true} className="p-0 flex flex-col h-full border border-slate-100/80 group">
      <div className="relative h-52 lg:h-60 xl:h-64 overflow-hidden bg-slate-50">
        <SafeImage 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
          loading="lazy"
        />
        <span className="absolute top-4 left-4 px-3 py-1 text-xs font-extrabold tracking-widest text-white uppercase bg-brand-green-600 rounded-lg shadow-sm">
          {category}
        </span>
      </div>

      <div className="p-6 lg:p-8 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs lg:text-sm text-slate-500 mb-2.5 font-mono">
          <span>{publishDate}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          <span>{readTime}</span>
        </div>

        <h3 className="font-display text-lg lg:text-xl xl:text-2xl font-bold text-slate-900 group-hover:text-brand-green-600 transition-colors mb-3 line-clamp-2 leading-tight">
          {title}
        </h3>
        
        <p className="text-sm lg:text-base text-slate-600 leading-relaxed line-clamp-3 mb-6 font-sans">
          {summary}
        </p>

        <button 
          onClick={onClick}
          className="mt-auto text-brand-green-600 hover:text-brand-green-700 font-bold text-xs lg:text-sm inline-flex items-center gap-1.5 cursor-pointer align-bottom self-start"
        >
          Read Full Report <Icons.ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </Card>
  );
};

const VARIANT_THEMES = {
  programmes: {
    bgImage: '',
    accentColor: 'bg-emerald-500',
    badge: 'Pillars of Impact',
    badgeColor: 'bg-emerald-950/85 text-emerald-300 border-emerald-500/30',
    accentGlow: 'bg-emerald-500/20',
    overlayGradient: 'from-emerald-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-emerald-400',
  },
  projects: {
    bgImage: '',
    accentColor: 'bg-blue-500',
    badge: 'Field Deliverables',
    badgeColor: 'bg-blue-950/85 text-blue-300 border-blue-500/30',
    accentGlow: 'bg-blue-500/20',
    overlayGradient: 'from-blue-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-blue-400',
  },
  gallery: {
    bgImage: '',
    accentColor: 'bg-amber-500',
    badge: 'Community Media',
    badgeColor: 'bg-amber-950/85 text-amber-300 border-amber-500/30',
    accentGlow: 'bg-amber-500/20',
    overlayGradient: 'from-amber-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-amber-400',
  },
  news: {
    bgImage: '',
    accentColor: 'bg-rose-500',
    badge: 'Press & Bulletins',
    badgeColor: 'bg-rose-950/85 text-rose-300 border-rose-500/30',
    accentGlow: 'bg-rose-500/20',
    overlayGradient: 'from-rose-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-rose-400',
  },
  contact: {
    bgImage: '',
    accentColor: 'bg-slate-500',
    badge: 'Get in Touch',
    badgeColor: 'bg-slate-900/85 text-slate-300 border-slate-700/30',
    accentGlow: 'bg-slate-500/10',
    overlayGradient: 'from-slate-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-slate-400',
  },
  about: {
    bgImage: '',
    accentColor: 'bg-emerald-600',
    badge: 'Our Identity',
    badgeColor: 'bg-emerald-950/85 text-emerald-300 border-emerald-500/30',
    accentGlow: 'bg-emerald-500/20',
    overlayGradient: 'from-emerald-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-emerald-400',
  },
  impact: {
    bgImage: '',
    accentColor: 'bg-teal-500',
    badge: 'Evidence of Change',
    badgeColor: 'bg-teal-950/85 text-teal-300 border-teal-500/30',
    accentGlow: 'bg-teal-500/20',
    overlayGradient: 'from-teal-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-teal-400',
  },
  volunteer: {
    bgImage: '',
    accentColor: 'bg-orange-500',
    badge: 'Join the Mission',
    badgeColor: 'bg-orange-950/85 text-orange-300 border-orange-500/30',
    accentGlow: 'bg-orange-500/20',
    overlayGradient: 'from-orange-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-orange-400',
  },
  donate: {
    bgImage: '',
    accentColor: 'bg-emerald-500',
    badge: 'Support Our Work',
    badgeColor: 'bg-emerald-950/85 text-emerald-300 border-emerald-500/30',
    accentGlow: 'bg-emerald-500/20',
    overlayGradient: 'from-emerald-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-emerald-400',
  },
  events: {
    bgImage: '',
    accentColor: 'bg-indigo-500',
    badge: 'Upcoming Events',
    badgeColor: 'bg-indigo-950/85 text-indigo-300 border-indigo-500/30',
    accentGlow: 'bg-indigo-500/20',
    overlayGradient: 'from-indigo-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-indigo-400',
  },
  default: {
    bgImage: '',
    accentColor: 'bg-brand-green-600',
    badge: 'Tiphedzane Community',
    badgeColor: 'bg-emerald-950/85 text-emerald-300 border-emerald-500/30',
    accentGlow: 'bg-emerald-500/20',
    overlayGradient: 'from-slate-950 via-slate-950/95 to-slate-950/70',
    themeText: 'text-emerald-400',
  }
};

// Breadcrumb
export const Breadcrumb: React.FC<{
  items: { label: string; path?: string }[];
  variant?: keyof typeof VARIANT_THEMES;
}> = ({ items, variant = 'default' }) => {
  const theme = VARIANT_THEMES[variant] || VARIANT_THEMES.default;
  return (
    <nav className="flex items-center space-x-1.5 text-xs text-slate-350/90 font-sans mb-4.5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full w-fit backdrop-blur-xs shadow-xs">
      <Link to="/" className="hover:text-white transition-colors flex items-center gap-1 font-semibold text-slate-250">
        <Icons.Home className="w-3.5 h-3.5" /> Home
      </Link>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <Icons.ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          {item.path ? (
            <Link to={item.path} className="hover:text-white transition-colors text-slate-300">
              {item.label}
            </Link>
          ) : (
            <span className={`font-semibold ${theme.themeText}`}>{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

// Page Header (Simple and Premium)
export const PageHeader: React.FC<{
  title: string;
  description?: string;
  breadcrumbs?: { label: string; path?: string }[];
  variant?: keyof typeof VARIANT_THEMES;
  accentColor?: string; // fallback if variant is not matching
}> = ({ title, description, breadcrumbs, variant = 'default', accentColor }) => {
  const theme = VARIANT_THEMES[variant] || VARIANT_THEMES.default;
  const badgeText = theme.badge;
  
  return (
    <div className="relative min-h-[160px] sm:min-h-[190px] lg:min-h-[220px] bg-slate-950 text-white flex items-center py-8 lg:py-12 border-b border-slate-900 overflow-hidden">
      {/* Background Image with Deep Overlays */}
      <div className="absolute inset-0 z-0">
        <SafeImage 
          src={theme.bgImage} 
          alt={title} 
          className="w-full h-full object-cover object-center opacity-25 scale-102 transition-transform duration-10000"
        />
        <div className={`absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r ${theme.overlayGradient}`} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.08),transparent_70%)]" />
        {/* Glow ambient circle */}
        <div className={`absolute -right-20 -top-20 w-96 h-96 rounded-full ${theme.accentGlow} blur-3xl pointer-events-none`} />
      </div>

      <div className="responsive-container w-full relative z-10 flex flex-col justify-center">
        {/* Breadcrumb Navigation */}
        {breadcrumbs && <Breadcrumb items={breadcrumbs} variant={variant} />}
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mt-2">
          <div className="space-y-4 max-w-5xl text-left">
            {/* Category Badge */}
            <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full border shadow-sm ${theme.badgeColor}`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-current"></span>
              </span>
              {badgeText}
            </span>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight leading-tight">
              {title}
            </h1>
            
            {description && (
              <p className="text-base sm:text-lg lg:text-xl text-slate-200/90 max-w-3xl font-sans font-light leading-relaxed">
                {description}
              </p>
            )}
          </div>
          
          <div className="shrink-0 flex items-center">
            <span className={`inline-block w-20 h-2 rounded-full ${accentColor || theme.accentColor} shadow-md`} />
          </div>
        </div>
      </div>
    </div>
  );
};

// Hero Banner
export const HeroBanner: React.FC<{
  badge?: string;
  title: React.ReactNode;
  subtitle: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  onPrimaryClick: () => void;
  onSecondaryClick: () => void;
  bgImageUrl?: string;
}> = ({
  badge,
  title,
  subtitle,
  primaryCtaText,
  secondaryCtaText,
  onPrimaryClick,
  onSecondaryClick,
  bgImageUrl = ''
}) => {
  return (
    <div className="relative min-h-[520px] lg:min-h-[640px] xl:min-h-[720px] bg-slate-950 text-white flex items-center justify-center py-20 lg:py-28 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <SafeImage 
          src={bgImageUrl} 
          alt="TICOSO Community Work" 
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/60" />
      </div>

      <div className="responsive-container w-full relative z-10 text-left">
        <div className="max-w-4xl">
          {badge && (
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs lg:text-sm font-bold uppercase tracking-widest text-brand-green-200 bg-brand-green-900/60 border border-brand-green-800 rounded-full mb-6">
              <Icons.Sparkles className="w-4 h-4 text-brand-green-400" /> {badge}
            </span>
          )}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-none mb-6 lg:mb-8">
            {title}
          </h1>
          <p className="font-sans text-base sm:text-xl lg:text-2xl text-slate-300 font-light leading-relaxed mb-8 lg:mb-10 max-w-3xl">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-4 lg:gap-6">
            <PrimaryButton variant="primary" size="lg" icon="ArrowRight" onClick={onPrimaryClick}>
              {primaryCtaText}
            </PrimaryButton>
            <PrimaryButton variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10" onClick={onSecondaryClick}>
              {secondaryCtaText}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
};

// Loading Spinner
export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-brand-green-100" />
        <div className="absolute inset-0 rounded-full border-4 border-brand-green-600 border-t-transparent animate-spin" />
      </div>
      <p className="mt-4 text-sm font-sans text-slate-500 font-medium">Securing resources...</p>
    </div>
  );
};

// Empty State
export const EmptyState: React.FC<{
  title: string;
  description: string;
  icon?: string;
  actionText?: string;
  onAction?: () => void;
}> = ({ title, description, icon = 'Inbox', actionText, onAction }) => {
  return (
    <div className="text-center py-12 px-6 border-2 border-dashed border-slate-100 rounded-xl max-w-md mx-auto">
      <div className="p-3.5 bg-slate-50 text-slate-400 rounded-full inline-flex mb-4">
        <DynamicIcon name={icon} className="w-8 h-8" />
      </div>
      <h3 className="font-display text-lg font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 mb-5 font-sans leading-relaxed">{description}</p>
      {actionText && onAction && (
        <PrimaryButton size="sm" onClick={onAction} icon="Plus">
          {actionText}
        </PrimaryButton>
      )}
    </div>
  );
};

// Partner Logo Card
export const PartnerLogo: React.FC<{
  name: string;
  logoUrl: string;
  type: string;
}> = ({ name, logoUrl, type }) => {
  return (
    <div className="bg-white border border-slate-100 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-xs hover:shadow-sm transition-shadow duration-200 aspect-16/9">
      <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center mb-2 overflow-hidden text-slate-400 font-bold text-sm">
        {name.substring(0, 2).toUpperCase()}
      </div>
      <span className="font-display font-bold text-xs text-slate-800 line-clamp-1">{name}</span>
      <span className="text-[10px] text-slate-400 uppercase font-mono mt-1 font-bold tracking-wider">{type} Partner</span>
    </div>
  );
};

// Back to Top button
export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isModalOpen = !!document.querySelector('.fixed.inset-0.z-50') || 
                          !!document.querySelector('[role="dialog"]') ||
                          document.body.style.overflow === 'hidden';
      setVisible(window.scrollY > 0 && !isModalOpen);
    };
    window.addEventListener('scroll', handleScroll);
    const interval = setInterval(handleScroll, 150);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-brand-green-600 hover:bg-brand-green-700 text-white rounded-full shadow-lg transition-colors cursor-pointer z-50 focus:outline-hidden"
          title="Back to Top"
        >
          <Icons.ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// Scroll to Top on Route change & Restore Scroll on Back/Forward (POP)
export const ScrollToTop: React.FC = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  // Save the scroll position of the current page as the user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY >= 0) {
        if (location.key) {
          sessionStorage.setItem(`scroll_key_${location.key}`, scrollY.toString());
        }
        sessionStorage.setItem(`scroll_path_${location.pathname}`, scrollY.toString());
      }
    };

    // Passive scroll listener for high performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.key, location.pathname]);

  // Handle scrolling when the route or navigation action changes
  useEffect(() => {
    if (navigationType === 'POP') {
      // User pressed Back/Forward in their browser
      const savedKeyScroll = location.key ? sessionStorage.getItem(`scroll_key_${location.key}`) : null;
      const savedPathScroll = sessionStorage.getItem(`scroll_path_${location.pathname}`);
      
      const targetScroll = savedKeyScroll !== null 
        ? parseInt(savedKeyScroll, 10) 
        : (savedPathScroll !== null ? parseInt(savedPathScroll, 10) : 0);

      // Restore the scroll with a small delay to align perfectly with our page transitions.
      // This allows the DOM to render and mount the component before restoring scroll.
      const timer = setTimeout(() => {
        window.scrollTo({
          top: targetScroll,
          behavior: 'instant'
        });
      }, 150);

      return () => clearTimeout(timer);
    } else {
      // Standard forward navigation (PUSH or REPLACE) -> reset to the very top
      const timer = setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: 'instant'
        });
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [location.key, location.pathname, navigationType]);

  return null;
};

// Page Meta SEO helper to update document.title and description tags dynamically
interface PageMetaProps {
  title: string;
  description?: string;
}

export const PageMeta: React.FC<PageMetaProps> = ({ title, description }) => {
  useEffect(() => {
    document.title = `${title} | Tiphedzane Community Support Organisation (TICOSO)`;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    
    const baseDesc = "Tiphedzane Community Support Organisation (TICOSO) is an NGO based in Nsanje, Malawi, working in community development, education, agricultural sustainability, and health promotion.";
    metaDescription.setAttribute('content', description || baseDesc);
  }, [title, description]);

  return null;
};

// ==========================================
// CUSTOM TICOSO BRAND LOGO COMPONENT
// ==========================================
export const OFFICIAL_TICOSO_LOGO = "https://res.cloudinary.com/zv3kqqqa/image/upload/v1786647560/IMG-20260725-WA0006_3_b9fmo5.jpg";

export const TicosoLogo: React.FC<{ className?: string; size?: number; showText?: boolean }> = ({ 
  className = "w-12 h-12 sm:w-14 sm:h-14", 
  size,
  showText = false
}) => {
  return (
    <div className={`inline-flex items-center gap-2 ${showText ? '' : 'shrink-0'}`}>
      <img 
        src={OFFICIAL_TICOSO_LOGO}
        alt="TICOSO Official Logo"
        className={`object-cover rounded-full shadow-2xs shrink-0 ${className}`}
        style={size ? { width: `${size}px`, height: `${size}px` } : undefined}
        referrerPolicy="no-referrer"
      />

      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-display font-bold text-slate-900 text-xs sm:text-sm tracking-tight leading-tight">Tiphedzane Community Support Organisation - Ticoso</span>
          <span className="text-[9px] sm:text-[10px] font-sans text-slate-500 font-bold tracking-wider leading-none mt-1">Community Organization</span>
        </div>
      )}
    </div>
  );
};

