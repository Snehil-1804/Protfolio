import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { ProfileModule } from './ProfileModule';

interface HeroProps {
  onDownloadResume: () => void;
  isCheckingResume: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onDownloadResume,
  isCheckingResume,
}) => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-swiss-grid border-b border-[var(--border)] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-background)] px-3.5 py-1.5 text-[11px] font-mono-tech uppercase tracking-wider text-[var(--muted)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span>VIT BHOPAL &middot; B.TECH CSE &apos;27</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mt-6 text-lg sm:text-xl font-normal text-[var(--muted)]"
            >
              {SITE_CONFIG.hero.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-2.5 text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] font-bold leading-[1.06] tracking-tight text-[var(--foreground)]"
            >
              I build{' '}
              <span className="font-editorial italic font-normal text-[var(--accent)]">
                intelligent
              </span>
              <br className="hidden sm:block" /> solutions{' '}
              <span className="text-[var(--muted)] font-semibold">with</span>
              <br className="hidden sm:block" />{' '}
              <span className="text-[var(--accent)]">Python</span>{' '}
              <span className="text-[var(--muted)] font-semibold">&amp;</span>{' '}
              <span className="relative inline-block">
                <span className="text-[var(--accent)]">AI</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 88 12"
                  className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[var(--accent)]"
                  fill="none"
                >
                  <path
                    d="M2 8.5C24 3 56 2.5 86 7.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-7 font-mono-tech text-xs sm:text-[13px] font-medium tracking-wider text-[var(--foreground-soft)] uppercase"
            >
              {SITE_CONFIG.hero.supportingLine}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-3.5 max-w-lg text-base sm:text-[17px] leading-relaxed text-[var(--muted)]"
            >
              {SITE_CONFIG.hero.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3.5 text-sm font-semibold text-[var(--background)] transition-all duration-200 hover:bg-[var(--accent)] hover:text-white active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                <span>{SITE_CONFIG.hero.primaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                disabled={isCheckingResume}
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:opacity-70 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                <Download
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>
                  {isCheckingResume ? 'Preparing Resume...' : SITE_CONFIG.hero.secondaryCta}
                </span>
              </button>
            </motion.div>

            {/* Quick Recruiter Metadata Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-10 pt-6 border-t border-[var(--border)] grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  Core Stack
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                  Python &middot; FastAPI
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  ML / Vision
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                  Scikit-learn &middot; TF
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  CGPA
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                  8.41 / 10
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Redesigned Profile Module */}
          <div className="lg:col-span-5">
            <ProfileModule />
          </div>
        </div>
      </div>
    </section>
  );
};
