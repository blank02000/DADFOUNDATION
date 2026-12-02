/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useLayoutEffect, useCallback } from 'react';
import { FirebaseProvider } from './components/FirebaseProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ProgramsView } from './components/ProgramsView';
import { SuccessStoriesView } from './components/SuccessStoriesView';
import { VolunteerView } from './components/VolunteerView';
import { GalleryView } from './components/GalleryView';
import { ContactView } from './components/ContactView';
import { PrivacyTermsView } from './components/PrivacyTermsView';
import { DonationView } from './components/DonationView';
import { EventsView } from './components/EventsView';
import { AdminDashboardView } from './components/AdminDashboardView';

const VALID_TABS = new Set([
  'home',
  'about',
  'programs',
  'impact',
  'volunteer',
  'contact',
  'privacy',
  'donation',
  'admin'
]);

function getTabFromHash(): string {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').trim();
  return VALID_TABS.has(hash) ? hash : 'home';
}

export default function App() {
  const [currentTab, setCurrentTabState] = useState<string>(() => getTabFromHash());

  // Synchronously reset scroll position to the very top whenever currentTab changes
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [currentTab]);

  // Support browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const nextTab = getTabFromHash();
      setCurrentTabState(nextTab);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setCurrentTab = useCallback((tab: string) => {
    const targetTab = VALID_TABS.has(tab) ? tab : 'home';
    setCurrentTabState((prevTab) => {
      if (prevTab === targetTab) {
        // Clicking the currently active tab from Footer or Navbar scrolls back to top
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        return prevTab;
      }
      if (typeof window !== 'undefined') {
        const nextHash = targetTab === 'home' ? window.location.pathname : `#${targetTab}`;
        window.history.pushState({ tab: targetTab }, '', nextHash);
      }
      return targetTab;
    });
  }, []);

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return <HomeView setCurrentTab={setCurrentTab} />;
      case 'about':
        return <AboutView setCurrentTab={setCurrentTab} />;
      case 'programs':
        return <ProgramsView setCurrentTab={setCurrentTab} />;
      case 'impact':
        return (
          <div className="space-y-16">
            <SuccessStoriesView />
            <GalleryView />
          </div>
        );
      case 'volunteer':
        return (
          <div className="space-y-16">
            <VolunteerView />
            <EventsView />
          </div>
        );
      case 'contact':
        return <ContactView />;
      case 'privacy':
        return <PrivacyTermsView />;
      case 'donation':
        return <DonationView />;
      case 'admin':
        return <AdminDashboardView />;
      default:
        return <HomeView setCurrentTab={setCurrentTab} />;
    }
  };

  return (
    <FirebaseProvider>
      <div className="min-h-screen flex flex-col justify-between font-sans selection:bg-[#1B7330]/20 selection:text-[#0A2240]">
        {/* Navigation Headings */}
        <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Dynamic page layers */}
        <main className="flex-grow">
          {renderContent()}
        </main>

        {/* Corporate footer details */}
        <Footer setCurrentTab={setCurrentTab} />
      </div>
    </FirebaseProvider>
  );
}
