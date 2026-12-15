import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, User } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { resolveAssetPath } from '../utils/assets';

export const ProfileModule: React.FC = () => {
  const { profilePhotoUrl } = SITE_CONFIG.hero;
  const { name, role, bio, ctaLabel } = SITE_CONFIG.profileModule;
  const resolvedPhotoUrl = resolveAssetPath(profilePhotoUrl);

  return (
    <motion.aside
      aria-label="Profile Module"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
      className="group relative mx-auto w-full max-w-[420px] rounded-3xl border border-[var(--border)] bg-[var(--card-background)] p-5 sm:p-6 shadow-[0_14px_40px_rgba(43,33,24,0.05)] transition-all duration-300 hover:border-[var(--accent-border)] hover:shadow-[0_18px_46px_rgba(43,33,24,0.08)]"
    >
      {/* Prominent Portrait Frame */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] aspect-[4/3]">
        {resolvedPhotoUrl ? (
          <img
            src={resolvedPhotoUrl}
            alt={name}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-[var(--surface-subtle)]/70">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card-background)] text-[var(--muted)]">
              <User className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
            </div>
            <p className="mt-3 text-xs font-medium text-[var(--muted)]">
              Profile photo not configured
            </p>
          </div>
        )}
      </div>

      {/* Profile Identity & Introduction */}
      <div className="mt-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-[1.35rem] font-bold tracking-tight text-[var(--foreground)]">
              {name}
            </h2>
            <p className="mt-1 font-mono-tech text-xs font-medium text-[var(--accent)]">
              {role}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          {bio}
        </p>

        {/* Action Footer */}
        <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
            LinkedIn
          </span>

          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)]/75 px-4 py-1.5 text-xs font-semibold text-[var(--accent)] transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </motion.aside>
  );
};
