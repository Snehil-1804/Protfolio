import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../config/site';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Label & Heading */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
              <span className="h-px w-6 bg-[var(--accent)]" />
              <span>{SITE_CONFIG.about.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight text-[var(--foreground)]">
              {SITE_CONFIG.about.heading}
            </h2>
          </div>

          {/* Right Bio & Structured Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[var(--foreground-soft)]">
              {SITE_CONFIG.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {SITE_CONFIG.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--card-background)] p-4 transition-colors duration-200 hover:border-[var(--accent-border)]"
                >
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--foreground)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
