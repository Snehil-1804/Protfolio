import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, SKILLS_SECTION_COPY } from '../data/skills';
import { SkillCard } from './SkillCard';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-[var(--border)]">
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
            <span>Technical Toolkit</span>
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[var(--foreground)]">
            {SKILLS_SECTION_COPY.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[var(--muted)]">
            {SKILLS_SECTION_COPY.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
