import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileWarning, Mail, X, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { RESUME_CONFIG } from '../config/resume';

interface ResumeFallbackModalProps {
  isOpen: boolean;
  reason: string;
  onClose: () => void;
}

export const ResumeFallbackModal: React.FC<ResumeFallbackModalProps> = ({
  isOpen,
  reason,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-fallback-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--card-background)] p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <FileWarning className="h-5 w-5" aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume notice"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] hover:border-[var(--foreground)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="resume-fallback-title"
              className="mt-4 text-xl font-bold text-[var(--foreground)]"
            >
              Resume PDF Being Updated
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {reason}
            </p>
            <p className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 font-mono-tech text-xs text-[var(--foreground-soft)]">
              Expected path: public{RESUME_CONFIG.filePath}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
              <a
                href={`mailto:${SITE_CONFIG.socials.email}?subject=Resume%20Request%20%E2%80%94%20Snehil%20Priyam`}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Request via Email</span>
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--foreground)]"
              >
                <span>LinkedIn Profile</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
