/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { BackToTop, TicosoLogo } from '../components/GlobalComponents';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { EditableSectionWrapper } from '../components/EditableSectionWrapper';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { defaultNavigationContent as navigationContent } from '../content/defaultContent';

// ----------------------------------------------------
// MAIN WEBSITE LAYOUT
// ----------------------------------------------------
export const MainLayout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { content, isAdminModalOpen, setIsAdminModalOpen } = useContent();

  // Close menus on path change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close dropdown on click outside or Escape key
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.nav-dropdown-container')) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeydown);
    window.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeydown);
      window.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const navGroups = navigationContent.navGroups;

  return (
    <div className={`min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800 ${isAdminModalOpen && user ? 'pt-[57px]' : ''}`}>
      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 max-w-[1920px] mx-auto h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6 py-1">
          {/* Logo & Names Positioned to Far Left Start */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0 text-left min-w-0">
            <TicosoLogo className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 transform group-hover:scale-105 transition-transform duration-300 shrink-0 filter drop-shadow-xs" />
            <div className="flex flex-col text-left items-start justify-center min-w-0">
              <span className="font-sans font-extrabold text-slate-900 text-xs sm:text-sm lg:text-base leading-tight tracking-tight text-left truncate max-w-[240px] sm:max-w-none">
                Tiphedzane Community Support Organisation
              </span>
              <span className="text-[11px] sm:text-xs font-sans text-brand-green-700 font-extrabold tracking-wider leading-none mt-0.5 text-left">
                TICOSO Malawi
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 font-semibold shrink-0">
            <Link 
              to="/" 
              className={`px-3 py-2 xl:px-4 xl:py-2.5 rounded-xl text-xs lg:text-sm font-bold transition-all duration-200 whitespace-nowrap ${
                location.pathname === '/' 
                  ? 'text-brand-green-700 bg-brand-green-50 shadow-2xs ring-1 ring-brand-green-100' 
                  : 'text-slate-700 hover:text-brand-green-600 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            {navGroups.map(group => {
              const isGroupActive = group.items.some(item => location.pathname === item.path);
              return (
                <div 
                  key={group.trigger} 
                  className="relative nav-dropdown-container"
                  onMouseEnter={() => setActiveDropdown(group.trigger)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button 
                    onClick={() => setActiveDropdown(activeDropdown === group.trigger ? null : group.trigger)}
                    className={`px-3 py-2 xl:px-4 xl:py-2.5 rounded-xl text-xs lg:text-sm font-bold transition-all duration-200 flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                      isGroupActive 
                        ? 'text-brand-green-700 bg-brand-green-50 shadow-2xs ring-1 ring-brand-green-100' 
                        : 'text-slate-700 hover:text-brand-green-600 hover:bg-slate-50'
                    }`}
                  >
                    {group.label} <Icons.ChevronDown className={`w-3.5 h-3.5 xl:w-4 xl:h-4 opacity-70 transition-transform duration-200 ${activeDropdown === group.trigger ? 'rotate-180 text-brand-green-600' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === group.trigger && (
                      <motion.div 
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full pt-1.5 w-60 xl:w-68 bg-white border border-slate-100 rounded-2xl shadow-xl py-2.5 px-1.5 z-50 text-slate-800"
                      >
                        <div className="space-y-0.5">
                          {group.items.map(item => {
                            const isItemActive = location.pathname === item.path;
                            return (
                              <Link 
                                key={item.path} 
                                to={item.path}
                                onClick={() => setActiveDropdown(null)}
                                className={`block px-3.5 py-2 text-xs xl:text-sm transition-colors rounded-xl font-medium ${
                                  isItemActive 
                                    ? 'bg-brand-green-50 text-brand-green-700 font-bold shadow-2xs' 
                                    : 'text-slate-700 hover:bg-slate-50 hover:text-brand-green-600'
                                }`}
                              >
                                {item.label}
                              </Link>
                            );
                          })}
                        </div>

                        {/* Special full-width green Donate Now action inside Get Involved dropdown */}
                        {group.trigger === 'involved' && (
                          <div className="mt-2 pt-2 border-t border-slate-100 px-1">
                            <Link 
                              to="/donate"
                              onClick={() => setActiveDropdown(null)}
                              className="w-full bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold py-2 px-3.5 rounded-xl text-xs xl:text-sm flex items-center justify-center gap-2 shadow-xs hover:shadow-md transition-all duration-200 active:scale-98"
                            >
                              <Icons.Heart className="w-3.5 h-3.5 text-white fill-white shrink-0" />
                              <span>Donate Now</span>
                            </Link>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Mobile Hamburguer */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-lg cursor-pointer shrink-0"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <Icons.X className="w-6 h-6" /> : <Icons.Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Flyout Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t border-slate-200 overflow-y-auto font-sans font-semibold text-xs text-slate-700 px-6 py-6 pb-24 shadow-xl absolute top-full left-0 right-0 h-[calc(100vh-80px)] z-40"
            >
              <div className="space-y-4">
                <Link 
                  to="/" 
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 px-3 rounded-lg transition-all duration-200 ${
                    location.pathname === '/' 
                      ? 'text-brand-green-700 bg-brand-green-50 font-bold' 
                      : 'hover:text-brand-green-600 hover:bg-slate-50'
                  }`}
                >
                  Home
                </Link>

                {navGroups.map(group => {
                  const isGroupActive = group.items.some(item => location.pathname === item.path);
                  return (
                    <div 
                      key={group.trigger} 
                      className={`space-y-2 border-l-2 pl-4 py-1 transition-colors ${
                        isGroupActive ? 'border-brand-green-500 bg-brand-green-50/10' : 'border-slate-100'
                      }`}
                    >
                      <span className={`text-[10px] uppercase tracking-widest block font-extrabold ${
                        isGroupActive ? 'text-brand-green-700' : 'text-slate-400'
                      }`}>{group.label}</span>
                      <div className="space-y-1 pt-1">
                        {group.items.map(item => {
                          const isItemActive = location.pathname === item.path;
                          return (
                            <Link 
                              key={item.path} 
                              to={item.path}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block py-1.5 px-2.5 rounded-md transition-all duration-200 ${
                                isItemActive 
                                  ? 'text-brand-green-700 bg-brand-green-50 font-bold' 
                                  : 'text-slate-600 hover:text-brand-green-600 hover:bg-slate-50'
                              }`}
                            >
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                <Link 
                  to="/contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 px-3 rounded-lg transition-all duration-200 ${
                    location.pathname === '/contact' 
                      ? 'text-brand-green-700 bg-brand-green-50 font-bold' 
                      : 'hover:text-brand-green-600 hover:bg-slate-50'
                  }`}
                >
                  Contact
                </Link>

                <div className="pt-4 border-t border-slate-100">
                  <button 
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate('/donate');
                    }}
                    className="w-full bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold py-3 px-4 rounded-xl text-center text-sm flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                  >
                    <Icons.Heart className="w-4 h-4 text-white fill-white" /> Donate Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Public Content Outlet */}
      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
          >
            <ErrorBoundary sectionName="Page View">
              <Outlet />
            </ErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Corporate NGO Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/60 text-xs xl:text-sm py-16 lg:py-20 mt-auto font-sans relative overflow-hidden">
        {/* Ambient background light */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green-950/20 rounded-full blur-3xl pointer-events-none -mr-40 -mt-40" />
        
        <EditableSectionWrapper section="social" label="Footer & Social Links" className="responsive-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 relative z-10">
          {/* Organization Info */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-4 text-white">
              <TicosoLogo className="w-14 h-14 sm:w-16 sm:h-16 lg:w-18 lg:h-18 shrink-0 rounded-full border border-white/20 shadow-md" />
              <div className="flex flex-col text-left">
                <span className="font-display font-extrabold text-white text-lg lg:text-xl tracking-tight leading-snug">Tiphedzane Community Support Organisation</span>
                <span className="text-xs sm:text-sm font-sans text-brand-green-400 font-extrabold tracking-wider leading-none mt-1">TICOSO Malawi</span>
              </div>
            </div>
            <p className="text-slate-350 font-normal leading-relaxed text-xs lg:text-sm max-w-lg">
              Tiphedzane Community Support Organisation is a registered grassroots non-governmental organisation based in Nsanje Boma, Southern Region, Malawi. Dedicated to localized development, disaster resilience, youth empowerment, and sustainable climate adaptation.
            </p>
            <div className="flex items-center gap-3 text-slate-400 pt-2">
              <a 
                href={content.social?.facebookUrl || 'https://facebook.com/ticosomalawi'} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-slate-900 border border-slate-800 rounded-xl hover:text-white hover:bg-brand-green-600 hover:border-brand-green-500 transition-all duration-200 group" 
                aria-label="Facebook Page"
                title="Follow us on Facebook"
              >
                <Icons.Facebook className="w-4 h-4 text-brand-green-400 group-hover:text-white transition-colors" />
              </a>
              <a 
                href={content.social?.twitterUrl || 'https://x.com/ticosomalawi'} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-slate-900 border border-slate-800 rounded-xl hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all duration-200" 
                aria-label="Twitter / X"
                title="Follow us on Twitter / X"
              >
                <Icons.Twitter className="w-4 h-4" />
              </a>
              <a 
                href={content.social?.instagramUrl || 'https://instagram.com/ticosomalawi'} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-slate-900 border border-slate-800 rounded-xl hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all duration-200" 
                aria-label="Instagram"
                title="Follow us on Instagram"
              >
                <Icons.Instagram className="w-4 h-4" />
              </a>
              <a 
                href={content.social?.linkedinUrl || 'https://linkedin.com/company/ticosomalawi'} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-slate-900 border border-slate-800 rounded-xl hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all duration-200" 
                aria-label="LinkedIn"
                title="Connect with us on LinkedIn"
              >
                <Icons.Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Core Focus */}
          <div className="md:col-span-2.5 space-y-4">
            <h4 className="font-sans font-bold text-white text-xs lg:text-sm uppercase tracking-widest border-b border-slate-800/60 pb-2.5">Core Focus</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/programmes" className="hover:text-white transition-colors text-slate-350 text-xs lg:text-sm">Climate Smart Farming</Link>
              </li>
              <li>
                <Link to="/programmes" className="hover:text-white transition-colors text-slate-350 text-xs lg:text-sm">Community Health & WASH</Link>
              </li>
              <li>
                <Link to="/programmes" className="hover:text-white transition-colors text-slate-350 text-xs lg:text-sm">Youth & Education</Link>
              </li>
              <li>
                <Link to="/programmes" className="hover:text-white transition-colors text-slate-350 text-xs lg:text-sm">Disaster Management</Link>
              </li>
            </ul>
          </div>

          {/* Resources & Links */}
          <div className="md:col-span-2.5 space-y-4">
            <h4 className="font-sans font-bold text-white text-xs lg:text-sm uppercase tracking-widest border-b border-slate-800/60 pb-2.5">Resources</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/resources" className="hover:text-white transition-colors text-slate-350 text-xs lg:text-sm">Publications & Reports</Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-white transition-colors text-slate-350 text-xs lg:text-sm">News & Updates</Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-white transition-colors text-slate-350 text-xs lg:text-sm">Upcoming Events</Link>
              </li>
              <li>
                <Link to="/donate" className="text-brand-green-400 hover:text-brand-green-300 font-bold transition-colors text-xs lg:text-sm">Donate Now</Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white transition-colors text-slate-350 text-xs lg:text-sm">Careers & Opportunities</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-sans font-bold text-white text-xs lg:text-sm uppercase tracking-widest border-b border-slate-800/60 pb-2.5">Head Office</h4>
            <address className="not-italic text-slate-350 leading-relaxed font-normal space-y-2 text-xs lg:text-sm">
              <span className="block font-semibold text-slate-200">{content?.contact?.address || 'Plot 14, Boma Road'}</span>
              <span className="block">{content?.contact?.district || 'Nsanje District, Malawi'}</span>
              <a 
                href={`mailto:${content?.contact?.email || 'info@tiphedzane.org'}`}
                className="block pt-1 font-sans text-xs lg:text-sm text-brand-green-400 hover:text-brand-green-300 font-bold tracking-tight transition-colors"
              >
                {content?.contact?.email || 'info@tiphedzane.org'}
              </a>
            </address>
          </div>
          </div>
        </EditableSectionWrapper>

        {/* Copyright */}
        <div className="responsive-container border-t border-slate-800/60 mt-14 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs lg:text-sm text-slate-400 font-sans">
          <span>&copy; {new Date().getFullYear()} Tiphedzane Community Support Organisation. All rights reserved. Registered Malawi NGO.</span>
          <div className="flex items-center gap-4 font-medium text-xs lg:text-sm flex-wrap">
            <span>REG: {content?.contact?.registration || 'NGO/R/14/08'}</span>
            <span className="text-slate-800">|</span>
            <span>AUDITED BY {content?.contact?.auditor || 'HLB MALAWI'}</span>
            <span className="text-slate-800">|</span>
            <button
              onClick={() => setIsAdminModalOpen(true)}
              className="text-slate-400 hover:text-brand-green-400 font-bold cursor-pointer transition-colors flex items-center gap-1 text-xs"
              title="Open TICOSO Admin Dashboard"
            >
              <Icons.Lock className="w-3.5 h-3.5 text-brand-green-500" />
              <span>{user ? 'Dashboard (Active)' : 'Admin Dashboard'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <BackToTop />
    </div>
  );
};

// ----------------------------------------------------
// PUBLIC LAYOUT WRAPPER
// ----------------------------------------------------
export const PublicLayout: React.FC = () => {
  return <MainLayout />;
};

// ----------------------------------------------------
// 404 / ERROR PAGE LAYOUT
// ----------------------------------------------------
export const ErrorLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <Outlet />
    </div>
  );
};
