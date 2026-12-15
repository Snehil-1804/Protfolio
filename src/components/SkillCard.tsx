import React from 'react';
import { motion } from 'framer-motion';
import { SkillCategory } from '../data/skills';
import { TechIcon } from './TechIcon';

interface SkillCardProps {
  category: SkillCategory;
  index: number;
}

export const SkillCard: React.FC<SkillCardProps> = ({ category, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group rounded-3xl border border-[var(--border)] bg-[var(--card-background)] p-5 sm:p-6 transition-all duration-200 hover:border-[var(--accent-border)]"
    >
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          {category.title}
        </h3>
        <span className="font-mono-tech text-[11px] text-[var(--muted)]">
          0{index + 1}
        </span>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2.5">
        {category.items.map((skill) => (
          <li key={skill.id}>
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2 text-sm font-medium text-[var(--foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50">
              <TechIcon iconKey={skill.iconKey} className="h-5 w-5 shrink-0" />
              <span>{skill.name}</span>
            </div>
          </li>
        ))}
      </ul>
    </motion.article>
  );
};
