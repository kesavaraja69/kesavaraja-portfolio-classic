import { useReducedMotion } from 'framer-motion';

/**
 * `prefers-reduced-motion` as a plain boolean.
 *
 * Framer Motion's hook can return null before it has read the media query on
 * first paint; this wrapper normalises that to `false` so call sites can use
 * it directly in conditionals.
 */
export function useReducedMotionSafe(): boolean {
  return useReducedMotion() ?? false;
}
