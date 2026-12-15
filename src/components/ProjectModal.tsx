import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  Github,
  AlertTriangle,
  Users,
  Cpu,
  CheckCircle2,
  Linkedin,
} from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const isValidHttpUrl = (url?: string): url is string => {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const hasLiveUrl = Boolean(project?.liveUrl && project.liveUrl.trim().length > 0);
  const hasGithubUrl = Boolean(project?.githubUrl && project.githubUrl.trim().length > 0);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-background)] shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--background)] px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      Featured
                    </span>
                  )}
                  {project.isDeployed && (
                    <span className="rounded-full bg-[var(--foreground)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--background)]">
                      Deployed
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-xl sm:text-2xl font-bold text-[var(--foreground)]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card-background)] text-[var(--foreground)] transition-colors hover:border-[var(--foreground)] hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="modal-scroll flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Model Performance Block (when provided, e.g. Hriday Vayu) */}
              {(project.algorithm ||
                (project.performanceMetrics && project.performanceMetrics.length > 0)) && (
                <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)]/50 p-4">
                  <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[var(--accent)]">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span>Model &amp; Performance</span>
                  </div>
                  {project.algorithm && (
                    <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
                      Algorithm: <span className="font-semibold">{project.algorithm}</span>
                    </p>
                  )}
                  {project.performanceMetrics && (
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {project.performanceMetrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-[var(--border)] bg-[var(--card-background)] p-3"
                        >
                          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                            {metric.label}
                          </p>
                          <p className="mt-1 text-xl font-bold text-[var(--foreground)]">
                            {metric.value}
                          </p>
                          {metric.note && (
                            <p className="mt-0.5 text-[11px] text-[var(--muted)]">
                              {metric.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Structured Sections */}
              <div className="grid grid-cols-1 gap-5">
                <section>
                  <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                    Project Overview
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[var(--foreground-soft)]">
                    {project.useCase.overview}
                  </p>
                </section>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <section className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                    <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                      Problem Statement
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                      {project.useCase.problemStatement}
                    </p>
                  </section>

                  <section className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                    <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                      Why I Built This Project
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                      {project.useCase.whyBuilt}
                    </p>
                  </section>
                </div>

                {(project.useCase.objective || project.useCase.approach) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {project.useCase.objective && (
                      <section className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                        <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                          Objective
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                          {project.useCase.objective}
                        </p>
                      </section>
                    )}
                    {project.useCase.approach && (
                      <section className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                        <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                          Approach
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                          {project.useCase.approach}
                        </p>
                      </section>
                    )}
                  </div>
                )}

                {(project.useCase.inputFeatures || project.useCase.mlApproach) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {project.useCase.inputFeatures && (
                      <section className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                        <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                          Input Features
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                          {project.useCase.inputFeatures}
                        </p>
                      </section>
                    )}
                    {project.useCase.mlApproach && (
                      <section className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                        <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                          Machine Learning Approach
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                          {project.useCase.mlApproach}
                        </p>
                      </section>
                    )}
                  </div>
                )}

                <section>
                  <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                    Real-World Use Case
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                    {project.useCase.realWorldUseCase}
                  </p>
                </section>

                <section>
                  <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                    How It Works
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                    {project.useCase.howItWorks}
                  </p>
                </section>

                {/* Key Features & Technologies */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <section>
                    <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                      Key Features
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {project.keyFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-[var(--foreground-soft)]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                      Technologies Used
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-xs font-medium text-[var(--foreground)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Contribution & Collaborators */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[var(--border)]">
                  <section>
                    <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                      My Contribution
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                      {project.useCase.myContribution}
                    </p>
                  </section>

                  <section>
                    <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                      Collaborators / Team Members
                    </h4>
                    {project.collaborators.length > 0 ? (
                      <div className="mt-2 space-y-2">
                        <ul className="flex flex-wrap gap-2">
                          {project.collaborators.map((member) => {
                            const hasLinkedin = isValidHttpUrl(member.linkedin);

                            if (hasLinkedin) {
                              const profileUrl = member.linkedin!.trim();
                              return (
                                <li key={member.name}>
                                  <a
                                    href={profileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${member.name} on LinkedIn`}
                                    className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-xs font-medium text-[var(--foreground)] cursor-pointer transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50 hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                                  >
                                    <span>{member.name}</span>
                                    <Linkedin
                                      className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:scale-110"
                                      aria-hidden="true"
                                    />
                                  </a>
                                </li>
                              );
                            }

                            return (
                              <li key={member.name}>
                                <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-xs font-medium text-[var(--foreground-soft)]">
                                  {member.name}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                        {project.isIndividualProject && (
                          <p className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
                            <Users className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                            <span>Individual Project</span>
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)]">
                        <Users className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        <span>
                          {project.isIndividualProject
                            ? 'Individual Project'
                            : 'To be updated'}
                        </span>
                      </p>
                    )}
                  </section>
                </div>

                {project.useCase.limitations && (
                  <section>
                    <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                      Limitations
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground-soft)]">
                      {project.useCase.limitations}
                    </p>
                  </section>
                )}

                {project.useCase.disclaimer && (
                  <div className="flex items-start gap-3 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
                    <AlertTriangle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                        Medical &amp; Educational Disclaimer
                      </p>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--foreground-soft)]">
                        {project.useCase.disclaimer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--background)] px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {hasLiveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <span>Live Deployment</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card-background)] px-3.5 py-2 text-xs text-[var(--muted)]">
                    Live Deployment URL: To be provided
                  </span>
                )}

                {hasGithubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--foreground)] px-4 py-2 text-xs font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card-background)] px-3.5 py-2 text-xs text-[var(--muted)]">
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub: To be provided</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--foreground)] hover:border-[var(--foreground)] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
