/**
 * lib/utils.ts — tiny shared helpers. No external dependency needed.
 */

/** Joins conditional class names. Falsy values are dropped. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** True when the user has asked the OS to minimise animation. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Smooth-scrolls to an in-page section, respecting reduced-motion. */
export function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}

/**
 * Navigates to an in-page anchor: scrolls without a full jump, then mirrors
 * the hash into the address bar so the URL stays shareable and the browser's
 * back button behaves sensibly.
 */
export function navigateToSection(href: string): void {
  const id = href.startsWith('#') ? href.slice(1) : href;
  scrollToSection(id);
  if (typeof window !== 'undefined' && window.history?.replaceState) {
    window.history.replaceState(null, '', `#${id}`);
  }
}
