/**
 * Resolves a path inside `public/` against Vite's configured `BASE_URL`
 * so assets load cleanly on both root domains (Netlify) and subpaths (GitHub Pages).
 */
export function resolveAssetPath(path: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}
