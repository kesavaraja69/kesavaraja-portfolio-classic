import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrolled } from '../../hooks/useScrolled';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { prefersReducedMotion } from '../../lib/utils';
import { Tooltip } from './Tooltip';

/**
 * Floating "back to top" control. Appears once the visitor is a viewport down,
 * and is rendered as a real button so it is reachable by keyboard.
 */
export function ScrollToTop() {
  const visible = useScrolled(600);
  const reduced = useReducedMotionSafe();

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-20 z-[70] sm:right-7 sm:bottom-24"
        >
          <Tooltip label="Back to top" side="top">
            <button
              type="button"
              onClick={handleClick}
              aria-label="Scroll back to top"
              className="glass flex size-11 items-center justify-center rounded-2xl text-muted shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/45 hover:text-ink"
            >
              <ArrowUp className="size-[18px]" aria-hidden="true" />
            </button>
          </Tooltip>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
