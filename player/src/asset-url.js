/**
 * Resolve repository asset paths relative to the current page base URI so the
 * player works identically at `/` (local dev) and `/zippieland/` (GitHub Pages).
 */
export function assetUrl(relPath) {
  const clean = String(relPath || '').replace(/^\/+/, '');
  if (typeof document !== 'undefined' && document.baseURI) {
    return new URL(clean, document.baseURI).href;
  }
  return `/${clean}`;
}
