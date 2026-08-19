/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout, ErrorLayout } from './layouts/Layouts';
import { ScrollToTop } from './components/GlobalComponents';
import { OfflineDetector } from './components/OfflineDetector';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ContentProvider } from './context/ContentContext';
import { AuthProvider } from './context/AuthContext';
import { AdminPanelModal } from './components/AdminPanelModal';
import { ErrorBoundary } from './components/ErrorBoundary';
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
  NotFound 
} from './pages/Placeholders';

export default function App() {
  const [showSplash, setShowSplash] = useState(() => {
    try {
      return !sessionStorage.getItem('ticoso_splash_seen');
    } catch (e) {
      return true;
    }
  });

  const handleSplashComplete = () => {
    try {
      sessionStorage.setItem('ticoso_splash_seen', 'true');
    } catch (e) {
      // Ignore sessionStorage exceptions
    }
    setShowSplash(false);
  };

  return (
    <ErrorBoundary sectionName="Application Root">
      <AuthProvider>
        <ContentProvider>
          {showSplash && <WelcomeScreen onComplete={handleSplashComplete} />}
          <OfflineDetector />
          <BrowserRouter>
            <ErrorBoundary sectionName="Visual Studio Admin Modal">
              <AdminPanelModal />
            </ErrorBoundary>
            <ScrollToTop />
            <Routes>
              {/* PUBLIC NGO CORPORATE WEBSITE ROUTING */}
              <Route path="/" element={<MainLayout />}>
                <Route index element={<ErrorBoundary sectionName="Home Page"><Home /></ErrorBoundary>} />
                <Route path="about" element={<ErrorBoundary sectionName="About Page"><AboutUs /></ErrorBoundary>} />
                <Route path="about/vision" element={<ErrorBoundary sectionName="Vision & Mission Page"><VisionMission /></ErrorBoundary>} />
                <Route path="about/story" element={<ErrorBoundary sectionName="Our Story Page"><OurStory /></ErrorBoundary>} />
                <Route path="programmes" element={<ErrorBoundary sectionName="Programmes Page"><Programmes /></ErrorBoundary>} />
                <Route path="projects" element={<ErrorBoundary sectionName="Projects Page"><Projects /></ErrorBoundary>} />
                <Route path="impact" element={<ErrorBoundary sectionName="Impact Page"><Impact /></ErrorBoundary>} />
                <Route path="impact/success" element={<ErrorBoundary sectionName="Success Stories Page"><SuccessStories /></ErrorBoundary>} />
                <Route path="news" element={<ErrorBoundary sectionName="News Page"><News /></ErrorBoundary>} />
                <Route path="gallery" element={<ErrorBoundary sectionName="Gallery Page"><Gallery /></ErrorBoundary>} />
                <Route path="resources" element={<ErrorBoundary sectionName="Resources Page"><Resources /></ErrorBoundary>} />
                <Route path="partners" element={<ErrorBoundary sectionName="Partners Page"><Partners /></ErrorBoundary>} />
                <Route path="volunteer" element={<ErrorBoundary sectionName="Volunteer Page"><Volunteer /></ErrorBoundary>} />
                <Route path="careers" element={<ErrorBoundary sectionName="Careers Page"><Careers /></ErrorBoundary>} />
                <Route path="contact" element={<ErrorBoundary sectionName="Contact Page"><Contact /></ErrorBoundary>} />
                <Route path="events" element={<ErrorBoundary sectionName="Events Page"><Events /></ErrorBoundary>} />
                <Route path="donate" element={<ErrorBoundary sectionName="Donate Page"><Donate /></ErrorBoundary>} />
                <Route path="privacy" element={<ErrorBoundary sectionName="Privacy Policy Page"><PrivacyPolicy /></ErrorBoundary>} />
                <Route path="terms" element={<ErrorBoundary sectionName="Terms of Service Page"><TermsOfService /></ErrorBoundary>} />
              </Route>

              {/* 404 CATCH-ALL ROUTING */}
              <Route element={<ErrorLayout />}>
                <Route path="404" element={<NotFound />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ContentProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
