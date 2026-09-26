import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { ToastState } from '../../hooks/useToast';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

interface ToastViewportProps {
  toasts: ToastState[];
  onDismiss: (id: number) => void;
}

/**
 * Bottom-centred toast stack. Announced politely so screen readers hear the
 * confirmation without the focus moving.
 */
export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  const reduced = useReducedMotionSafe();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[80] flex flex-col items-center gap-2 px-4 sm:bottom-7"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout={!reduced}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto"
          >
            <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lift">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand"
              >
                <Check className="size-3.5" strokeWidth={2.75} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{toast.message}</p>
                {toast.description ? (
                  <p className="truncate text-xs text-muted">{toast.description}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                className="ml-1 rounded-md px-1.5 text-xs text-muted transition-colors hover:text-ink"
                aria-label="Dismiss notification"
              >
                ✕
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
