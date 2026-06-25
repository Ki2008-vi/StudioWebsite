/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { RouteState } from './types';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomeHero from './components/sections/home/HomeHero';
import ProjectsView from './components/sections/projects/ProjectsView';
import ProjectDetailView from './components/sections/projects/ProjectDetailView';
import AboutView from './components/sections/about/AboutView';
import ContactView from './components/sections/contact/ContactView';
import FooterCTA from './components/sections/shared/FooterCTA';
import { AnimatePresence, motion } from 'motion/react';

// Slide-up page transition variants
const pageVariants = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function App() {
  const [route, setRoute] = useState<RouteState>({ path: 'home' });

  // Custom function to safely change state and scroll smoothly to top
  const handleRouteNavigate = (newRoute: RouteState) => {
    setRoute(newRoute);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Dynamic page titles for SEO / UX
  useEffect(() => {
    let title = 'Rolen Studio | Cinematic Production & Digital Design';
    if (route.path === 'projects') title = 'Projects | Rolen Studio';
    else if (route.path === 'about') title = 'About | Rolen Studio';
    else if (route.path === 'contact') title = 'Contact | Rolen Studio';
    else if (route.path === 'project-detail' && route.projectSlug) {
      const cleanSlug = route.projectSlug
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      title = `${cleanSlug} | Rolen Studio`;
    }
    document.title = title;
  }, [route]);

  // Sync hash routing so users can refresh or go back/forward in tabs elegantly
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#home') {
        setRoute({ path: 'home' });
      } else if (hash === '#projects') {
        setRoute({ path: 'projects' });
      } else if (hash === '#about') {
        setRoute({ path: 'about' });
      } else if (hash === '#contact') {
        setRoute({ path: 'contact' });
      } else if (hash.startsWith('#project/')) {
        const slug = hash.replace('#project/', '');
        setRoute({ path: 'project-detail', projectSlug: slug });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Trigger initial on load
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Update hash when router state updates internally
  useEffect(() => {
    const currentHash = window.location.hash;
    let targetHash = '#home';

    if (route.path === 'home') targetHash = '#home';
    else if (route.path === 'projects') targetHash = '#projects';
    else if (route.path === 'about') targetHash = '#about';
    else if (route.path === 'contact') targetHash = '#contact';
    else if (route.path === 'project-detail' && route.projectSlug) {
      targetHash = `#project/${route.projectSlug}`;
    }

    if (currentHash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, [route]);

  // Derive a stable key for AnimatePresence — project detail uses slug for per-project transitions
  const pageKey =
    route.path === 'project-detail' && route.projectSlug
      ? `project-detail-${route.projectSlug}`
      : route.path;

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between selection:bg-white selection:text-black">
      {/* Transparent overlay floating navigation */}
      <Navbar currentRoute={route} setRoute={handleRouteNavigate} />

      {/* Page Content Viewport — overflow-hidden clips the slide motion */}
      <main className="flex-1 w-full bg-[#000000] flex flex-col overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageKey}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex flex-col flex-1 w-full"
          >
            {route.path === 'home' && (
              <HomeHero setRoute={handleRouteNavigate} />
            )}

            {route.path === 'projects' && (
              <ProjectsView currentRoute={route} setRoute={handleRouteNavigate} />
            )}

            {route.path === 'project-detail' && route.projectSlug && (
              <ProjectDetailView slug={route.projectSlug} setRoute={handleRouteNavigate} />
            )}

            {route.path === 'about' && (
              <AboutView setRoute={handleRouteNavigate} />
            )}

            {route.path === 'contact' && (
              <ContactView setRoute={handleRouteNavigate} />
            )}

            {/* Shared bottom section triggers on all views EXCEPT Home */}
            {route.path !== 'home' && (
              <FooterCTA setRoute={handleRouteNavigate} />
            )}

            {/* Editorial low-key footer */}
            <Footer setRoute={handleRouteNavigate} />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

