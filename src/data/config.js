export const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';
export const FORCE_MOCK = import.meta.env.VITE_FORCE_MOCK === 'true';
export const SHOW_DATA_SOURCE_BADGE = import.meta.env.VITE_SHOW_DATA_SOURCE_BADGE !== 'false';
export const REQUEST_TIMEOUT_MS = 6000;

const ALLOWED_REDIRECT_DOMAINS = (import.meta.env.VITE_ALLOWED_REDIRECT_DOMAINS || 'localhost,127.0.0.1,pikeswop.com')
  .split(',')
  .map((d) => d.trim().toLowerCase())
  .filter(Boolean);

export function isAllowedRedirectUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url, window.location.origin);
    if (!['http:', 'https:'].includes(parsed.protocol)) return false;
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_REDIRECT_DOMAINS.some((d) => host === d || host.endsWith('.' + d));
  } catch {
    return false;
  }
}
