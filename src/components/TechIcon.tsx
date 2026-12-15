import React from 'react';
import { SkillItem } from '../data/skills';

interface TechIconProps {
  iconKey: SkillItem['iconKey'];
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({
  iconKey,
  className = 'h-5 w-5',
}) => {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v2h3.9v.7H6.4S3.5 6.2 3.5 10.6c0 4.4 2.5 4.2 2.5 4.2h1.5v-2.1s-.1-2.5 2.5-2.5h4.2s2.4 0 2.4-2.3V4.4S17 2 11.9 2Zm-2.2 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-2H12v-.7h5.6s2.9.3 2.9-4.1c0-4.4-2.5-4.2-2.5-4.2h-1.5v2.1s.1 2.5-2.5 2.5H9.8s-2.4 0-2.4 2.3v3.5S7 22 12.1 22Zm2.2-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2L3.5 6.8v10.4L12 22l8.5-4.8V6.8L12 2Z" stroke="#4D77CF" strokeWidth="1.7" />
          <path d="M12 2v20M3.5 6.8L12 11.6l8.5-4.8" stroke="#4D77CF" strokeWidth="1.5" />
          <circle cx="12" cy="11.6" r="2.1" fill="#c15f3c" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="5" y="3" width="3" height="8" rx="1" fill="#150458" />
          <rect x="5" y="13" width="3" height="8" rx="1" fill="#150458" />
          <rect x="10.5" y="7" width="3" height="10" rx="1" fill="#E70488" />
          <rect x="16" y="3" width="3" height="8" rx="1" fill="#150458" />
          <rect x="16" y="13" width="3" height="8" rx="1" fill="#FFCA00" />
        </svg>
      );
    case 'matplotlib':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#2b2118" strokeWidth="1.6" />
          <path d="M12 12L17.5 6.5A8 8 0 0 1 20 12H12Z" fill="#c15f3c" />
          <path d="M12 12L6.5 8A8 8 0 0 1 12 4v8Z" fill="#3776AB" />
          <path d="M12 12L7 17.5A8 8 0 0 1 4.5 12H12Z" fill="#88847D" />
        </svg>
      );
    case 'seaborn':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M3 16c3-7 5-9 8-4s5 4 10-5"
            stroke="#4C72B0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M3 19c4-4 7-3 10 0s5-2 8-6"
            stroke="#c15f3c"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="11" cy="12" r="2" fill="#4C72B0" />
        </svg>
      );
    case 'scikit':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="9.5" cy="14" r="6" fill="#F89939" fillOpacity="0.85" />
          <circle cx="15.5" cy="9.5" r="5" fill="#3499CD" fillOpacity="0.85" />
          <circle cx="12.5" cy="11.8" r="1.6" fill="#2b2118" />
        </svg>
      );
    case 'tensorflow':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5L3.5 7.3v4.2l5.2-3v12l3.3 1.9V8.5l5 2.9v3.8l3.5-2V7.3L12 2.5Z"
            fill="#FF6F00"
          />
          <path d="M12 13.5l3.2-1.8v3.6L12 17.1v-3.6Z" fill="#FFA000" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M13.2 5.5L7.5 13h4.2l-.9 5.5 5.7-7.5h-4.2l.9-5.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="9" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="9.6" y="9" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="13.2" y="9" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="9.6" y="5.8" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="13.2" y="5.8" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <path
            d="M3 13.2h15.2c1.1 0 2-.5 2.6-1.4.4.7.3 2-.3 3-1 1.8-3 3.2-6.5 3.2H9c-3.8 0-6-2-6-4.8Z"
            fill="#2496ED"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="12"
            y="2.5"
            width="13.4"
            height="13.4"
            rx="2.4"
            transform="rotate(45 12 2.5)"
            fill="#F05032"
          />
          <circle cx="10" cy="9.5" r="1.4" fill="#FFFFFF" />
          <circle cx="14.5" cy="12" r="1.4" fill="#FFFFFF" />
          <circle cx="10" cy="15" r="1.4" fill="#FFFFFF" />
          <path d="M10 9.5V15M10 9.5l4.5 2.5" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.13-4.55-5.05 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.04.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );
    case 'antigravity':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3.5L19.5 19.5H15.8L12 11.2L8.2 19.5H4.5L12 3.5Z"
            fill="#c15f3c"
          />
          <circle cx="12" cy="17.2" r="1.7" fill="#2b2118" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M17.5 3L9.6 10.2 5.4 7l-2.4 1.2v7.6L5.4 17l4.2-3.2L17.5 21 21 19.3V4.7L17.5 3Zm-.2 4.6v8.8L11.8 12l5.5-4.4Z"
            fill="#007ACC"
          />
        </svg>
      );
    default:
      return null;
  }
};
