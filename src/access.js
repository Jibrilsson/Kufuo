export const accountsEnabled = false;
export const inquiriesEnabled = false;

export function publicFallback(path, enabled = accountsEnabled) {
  if (!enabled && (path === '/login' || path === '/signup')) return '/experts';
  if (!enabled && /^\/(admin|app|auth|onboarding|application-received)(\/|$)/.test(path)) return '/';
  return path;
}
