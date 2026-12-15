import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { EDUCATION_SECTION_COPY, EDUCATION_TIMELINE } from '../data/education';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 sm:py-24 border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span>Education</span>
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[var(--foreground)]">
            {EDUCATION_SECTION_COPY.heading}
          </h2>
          {/* <p className="mt-3 text-base sm:text-lg text-[var(--muted)]">
            {EDUCATION_SECTION_COPY.subtitle}
          </p> */}
        </motion.div>

        {/* Chronological Vertical Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-[var(--border-strong)]"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((entry, index) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative"
              >
                {/* Timeline Node Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[31px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 ${entry.isCurrent
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_0_0_5px_var(--accent-soft)]'
                      : 'border-[var(--foreground)] bg-[var(--card-background)]'
                    }`}
                >
                  {entry.isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>

                <div
                  className={`rounded-3xl border p-6 sm:p-7 transition-all duration-200 ${entry.isCurrent
                      ? 'border-[var(--accent)] bg-[var(--card-background)] shadow-[0_12px_32px_rgba(193,95,60,0.08)]'
                      : 'border-[var(--border)] bg-[var(--card-background)] hover:border-[var(--border-strong)]'
                    }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-xs font-semibold ${entry.isCurrent
                              ? 'bg-[var(--accent)] text-white'
                              : 'bg-[var(--surface-subtle)] text-[var(--foreground)]'
                            }`}
                        >
                          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{entry.period}</span>
                        </span>

                        {entry.isCurrent && (
                          <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                            Current Milestone
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[var(--foreground)]">
                        {entry.institution}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium text-[var(--foreground-soft)]">
                        {entry.level} · {entry.degreeOrBoard}
                      </p>

                      {entry.note && (
                        <p className="mt-2 font-mono-tech text-[11px] text-[var(--muted)]">
                          {entry.note}
                        </p>
                      )}
                    </div>

                    {/* Score / CGPA Badge */}
                    <div
                      className={`shrink-0 rounded-2xl border px-4 py-3 text-left sm:text-right ${entry.isCurrent
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]/50'
                          : 'border-[var(--border)] bg-[var(--background)]'
                        }`}
                    >
                      <p className="inline-flex items-center gap-1 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                        <Award className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>{entry.metricLabel}</span>
                      </p>
                      <p className="mt-0.5 text-2xl font-bold text-[var(--foreground)]">
                        {entry.metricValue}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
