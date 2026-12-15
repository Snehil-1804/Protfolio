import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS, PROJECTS_SECTION_COPY, ProjectItem } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span>Projects</span>
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[var(--foreground)]">
            {PROJECTS_SECTION_COPY.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[var(--muted)]">
            {PROJECTS_SECTION_COPY.subtitle}
          </p>
        </motion.div>

        {/* Responsive Grid: 3 columns desktop (clean 3x2 grid for 6 cards), 2 columns tablet, 1 column mobile */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenUseCase={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
