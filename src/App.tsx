import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { SITE_CONFIG } from './config/site';
import { useResumeDownload } from './hooks/useResumeDownload';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeFallbackModal } from './components/ResumeFallbackModal';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const { isChecking, fallbackState, closeFallback, handleDownloadResume } =
    useResumeDownload();

  useEffect(() => {
    const sectionIds = SITE_CONFIG.navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onDownloadResume={handleDownloadResume}
          isCheckingResume={isChecking}
        />

        <main id="main-content">
          <Hero
            onDownloadResume={handleDownloadResume}
            isCheckingResume={isChecking}
          />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer
          onDownloadResume={handleDownloadResume}
          isCheckingResume={isChecking}
        />

        <ResumeFallbackModal
          isOpen={fallbackState.isOpen}
          reason={fallbackState.reason}
          onClose={closeFallback}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
