import { useState, useCallback } from 'react';
import { RESUME_CONFIG } from '../config/resume';
import { resolveAssetPath } from '../utils/assets';

export interface ResumeFallbackState {
  isOpen: boolean;
  reason: string;
}

/**
 * Centralized resume download hook.
 * Checks if the PDF exists and is actually a PDF (avoiding SPA HTML fallback),
 * triggers a clean download with `Snehil_Priyam_Resume.pdf`, or opens a graceful fallback.
 */
export function useResumeDownload() {
  const [isChecking, setIsChecking] = useState(false);
  const [fallbackState, setFallbackState] = useState<ResumeFallbackState>({
    isOpen: false,
    reason: '',
  });

  const closeFallback = useCallback(() => {
    setFallbackState({ isOpen: false, reason: '' });
  }, []);

  const handleDownloadResume = useCallback(async () => {
    setIsChecking(true);
    const resumeUrl = resolveAssetPath(RESUME_CONFIG.filePath);
    try {
      const response = await fetch(resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || contentType.includes('text/html')) {
        setFallbackState({
          isOpen: true,
          reason:
            'The resume PDF file has not been uploaded to public/assets/resume/Snehil_Priyam_Resume.pdf yet.',
        });
        return;
      }

      const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = RESUME_CONFIG.downloadFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setFallbackState({
        isOpen: true,
        reason:
          'Unable to verify the resume PDF right now. You can request a copy directly via email.',
      });
    } finally {
      setIsChecking(false);
    }
  }, []);

  return {
    isChecking,
    fallbackState,
    closeFallback,
    handleDownloadResume,
  };
}
