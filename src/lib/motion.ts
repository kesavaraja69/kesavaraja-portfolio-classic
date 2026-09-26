/**
 * lib/motion.ts — shared Framer Motion primitives.
 *
 * Every animation on the site is defined here so timing stays consistent and
 * reduced-motion handling can be applied in one place.
 */

import type { Transition, Variants } from 'framer-motion';

/** Signature easing used for entrances. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Standard fade + rise. Used for elements inside a stagger container. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

export type RevealVariant = 'up' | 'left' | 'right' | 'fade' | 'scale';

/**
 * Builds a reveal variant set with the delay baked into the variant's own
 * transition.
 *
 * This matters: Framer Motion gives a variant's `transition` precedence over
 * the component's `transition` prop, so passing `delay` through the prop alone
 * would be silently ignored.
 */
export function revealVariants(variant: RevealVariant, delay = 0): Variants {
  const transition: Transition = { duration: 0.7, ease: EASE_OUT, delay };

  switch (variant) {
    case 'left':
      return { hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0, transition } };
    case 'right':
      return { hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0, transition } };
    case 'fade':
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { ...transition, duration: 0.8 } },
      };
    case 'scale':
      return {
        hidden: { opacity: 0, scale: 0.96 },
        visible: { opacity: 1, scale: 1, transition: { ...transition, duration: 0.65 } },
      };
    case 'up':
    default:
      return { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition } };
  }
}

/** Default fraction of an element that must be visible before it animates. */
export const REVEAL_AMOUNT = 0.2;
