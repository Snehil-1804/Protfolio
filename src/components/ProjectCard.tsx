import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Github,
  Sparkles,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpenUseCase: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onOpenUseCase,
}) => {
  const [urlNotice, setUrlNotice] = useState(false);

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);
  const hasGithubUrl = Boolean(project.githubUrl && project.githubUrl.trim().length > 0);
  const primaryButtonLabel = project.isDeployed ? 'Live Demo' : 'View Project';

  const handleMissingUrlClick = () => {
    setUrlNotice(true);
    window.setTimeout(() => setUrlNotice(false), 3200);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className={`group flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 ${
        project.featured
          ? 'border-[var(--accent)] bg-[var(--card-background)] shadow-[0_12px_36px_rgba(193,95,60,0.09)] hover:-translate-y-1'
          : 'border-[var(--border)] bg-[var(--card-background)] hover:-translate-y-1 hover:border-[var(--accent-border)] hover:shadow-[0_10px_28px_rgba(43,33,24,0.06)]'
      }`}
    >
      {/* Thumbnail (4:3 Aspect Ratio) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)]">
        <ProjectThumbnail project={project} />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          {project.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Featured Project</span>
            </span>
          ) : project.isDeployed ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--foreground)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--background)]">
              <CheckCircle2 className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
              <span>Deployed App</span>
            </span>
          ) : project.previewBadge ? (
            <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card-background)]/95 px-2.5 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[var(--foreground)] shadow-sm">
              {project.previewBadge}
            </span>
          ) : (
            <span />
          )}

          {/* Hover indicator arrow */}
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card-background)]/95 text-[var(--foreground)] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)]">
            {project.category}
          </span>
          {hasGithubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>

        <h3 className="mt-2 text-base sm:text-lg font-bold leading-snug text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>

        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--muted)] line-clamp-2">
          {project.description}
        </p>

        {/* Model Performance Indicators (Hriday Vayu) */}
        {project.performanceMetrics && project.performanceMetrics.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)]/50 p-2.5">
            {project.performanceMetrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono-tech text-[10px] uppercase tracking-wide text-[var(--muted)]">
                  {metric.label}
                </p>
                <p className="text-sm font-bold text-[var(--foreground)]">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Technology Stack Pills */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--foreground-soft)]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Pending URL Notice (non-broken fallback when liveUrl is not yet set) */}
        {urlNotice && (
          <p className="mt-3 flex items-center gap-1.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--foreground)]">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span>Deployment URL pending configuration in projects.ts</span>
          </p>
        )}

        {/* Two Separate Card Actions */}
        <div className="mt-auto pt-4 flex items-center gap-2">
          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                project.featured || project.isDeployed
                  ? 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]'
                  : 'bg-[var(--foreground)] text-[var(--background)] hover:bg-[var(--accent)] hover:text-white'
              }`}
            >
              <span>{primaryButtonLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={handleMissingUrlClick}
              title="Deployment URL to be configured in src/data/projects.ts"
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                project.featured || project.isDeployed
                  ? 'bg-[var(--accent)]/90 text-white hover:bg-[var(--accent)]'
                  : 'border border-[var(--border-strong)] bg-[var(--surface-subtle)] text-[var(--foreground-soft)] hover:border-[var(--foreground)]'
              }`}
            >
              <span>{primaryButtonLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenUseCase(project)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--foreground)] bg-transparent px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] transition-all duration-200 hover:bg-[var(--foreground)] hover:text-[var(--background)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Use Case</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};
