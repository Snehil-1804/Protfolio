import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  activeSection: string;
  onDownloadResume: () => void;
  isCheckingResume: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onDownloadResume,
  isCheckingResume,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'border-[var(--border-strong)] bg-[var(--card-background)]/95 shadow-[0_8px_30px_rgba(43,33,24,0.06)] backdrop-blur-md'
              : 'border-[var(--border)] bg-[var(--card-background)]/95 shadow-[0_4px_20px_rgba(43,33,24,0.03)] backdrop-blur-sm'
          }`}
        >
          {/* Left: Minimal SP Monogram + Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            aria-label="Snehil Priyam — Home"
            className="group flex items-center gap-2.5 rounded-full py-0.5 pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--foreground)] text-[11px] font-bold tracking-wider text-[var(--background)] transition-colors duration-200 group-hover:bg-[var(--accent)]">
              {SITE_CONFIG.monogram}
            </span>
            <span className="hidden sm:inline-block whitespace-nowrap text-sm font-semibold tracking-tight text-[var(--foreground)]">
              {SITE_CONFIG.name}
            </span>
          </a>

          {/* Center: Clean Editorial Nav Links with Dot Separators */}
          <ul className="hidden lg:flex items-center gap-1" role="menubar">
            {SITE_CONFIG.navItems.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} role="none" className="flex items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-1.5 text-[10px] text-[var(--border-strong)] select-none"
                    >
                      &bull;
                    </span>
                  )}
                  <a
                    href={item.href}
                    role="menuitem"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`relative px-2 py-1 text-[13px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-full ${
                      isActive
                        ? 'font-semibold text-[var(--foreground)]'
                        : 'font-medium text-[var(--muted)] hover:text-[var(--foreground)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute left-2 right-2 -bottom-0.5 h-[1.5px] rounded-full bg-[var(--accent)]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Download Resume + Let's Connect */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={onDownloadResume}
              disabled={isCheckingResume}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:opacity-70 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[var(--foreground)] bg-transparent px-4 py-2 text-xs font-semibold text-[var(--foreground)] transition-all duration-200 hover:bg-[var(--foreground)] hover:text-[var(--background)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Compact Actions + Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onDownloadResume}
              disabled={isCheckingResume}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:border-[var(--foreground)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="mt-2 rounded-3xl border border-[var(--border)] bg-[var(--card-background)] p-4 shadow-lg lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {SITE_CONFIG.navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.href);
                        }}
                        className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[var(--surface-subtle)] text-[var(--foreground)]'
                            : 'text-[var(--muted)] hover:bg-[var(--surface-subtle)]/60 hover:text-[var(--foreground)]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 pt-3 border-t border-[var(--border)] flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onDownloadResume();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#contact');
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--foreground)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)]"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
