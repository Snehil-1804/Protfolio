import React, { useState } from 'react';
import { ProjectItem } from '../data/projects';
import { resolveAssetPath } from '../utils/assets';

interface ProjectThumbnailProps {
  project: ProjectItem;
}

/**
 * Keeps the existing DBSCAN circle/dot visualization for the movie clustering card,
 * and renders standard <img> placeholders for all other cards.
 */
export const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({ project }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.visualTheme === 'movies') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="400" height="300" fill="#FAF9F5" />
        {/* DBSCAN Cluster visualization */}
        <circle cx="135" cy="145" r="56" fill="#F9EDE8" stroke="#E5B9A8" strokeDasharray="5 4" />
        <circle cx="268" cy="155" r="48" fill="#F3F0E8" stroke="#D6CFC3" strokeDasharray="5 4" />
        <circle cx="118" cy="132" r="6" fill="#c15f3c" />
        <circle cx="145" cy="152" r="6" fill="#c15f3c" />
        <circle cx="130" cy="168" r="5" fill="#2b2118" />
        <circle cx="156" cy="126" r="5" fill="#2b2118" />
        <circle cx="252" cy="144" r="6" fill="#2b2118" />
        <circle cx="282" cy="164" r="6" fill="#88847D" />
        <circle cx="266" cy="176" r="5" fill="#2b2118" />
        <circle cx="326" cy="84" r="4" fill="#88847D" />
        <rect x="28" y="28" width="160" height="28" rx="14" fill="#FFFFFF" stroke="#EAE5DC" />
        <text x="44" y="46" fill="#2b2118" fontSize="11" fontFamily="JetBrains Mono">
          DBSCAN · TOP-5
        </text>
      </svg>
    );
  }

  const rawImageSrc = project.thumbnail || `/images/${project.id}.png`;
  const imageSrc = resolveAssetPath(rawImageSrc);

  return (
    <div className="relative h-full w-full bg-[var(--surface-subtle)]">
      {imgFailed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center select-none">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
            Image Placeholder
          </span>
          <span className="mt-1 font-mono-tech text-[10px] text-[var(--muted)]/80">
            public{rawImageSrc}
          </span>
        </div>
      )}
      <img
        src={imageSrc}
        alt={`${project.title} preview`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
          imgFailed ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
};
