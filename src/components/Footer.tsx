import React from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface FooterProps {
  onDownloadResume: () => void;
  isCheckingResume: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onDownloadResume,
  isCheckingResume,
}) => {
  const currentYear = new Date().getFullYear();

  const handleQuickNav = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface-subtle)]/60 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--foreground)] text-xs font-bold text-[var(--background)]">
                {SITE_CONFIG.monogram}
              </span>
              <span className="text-lg font-bold text-[var(--foreground)]">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {SITE_CONFIG.footerRoleLine}
            </p>
            <p className="mt-3 font-editorial italic text-base text-[var(--foreground-soft)]">
              {SITE_CONFIG.footerClosingLine}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Navigation">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
              Quick Navigation
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleQuickNav(item.href);
                    }}
                    className="text-sm font-medium text-[var(--foreground-soft)] transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect & Resume */}
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
              Connect &amp; Resume
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card-background)] px-3.5 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card-background)] px-3.5 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.socials.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card-background)] px-3.5 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                disabled={isCheckingResume}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] cursor-pointer disabled:opacity-70"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--muted)]">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono-tech">
            Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
