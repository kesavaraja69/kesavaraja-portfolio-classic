import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface TooltipProps {
  /** Text revealed on hover / keyboard focus. */
  label: string;
  children: ReactNode;
  /** Placement relative to the trigger. */
  side?: 'top' | 'bottom';
  className?: string;
}

/**
 * Accessible tooltip for icon-only controls.
 *
 * Purely CSS-driven (no portal, no JS state) so it costs nothing at runtime.
 * It shows on hover *and* on focus-within, which keeps it usable by keyboard.
 */
export function Tooltip({ label, children, side = 'top', className }: TooltipProps) {
  return (
    <span className={cn('group/tip relative inline-flex', className)}>
      {children}
      <span
        role="tooltip"
        className={cn(
          'pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap',
          'rounded-lg border border-hairline bg-elevated px-2.5 py-1.5',
          'text-[0.6875rem] font-medium text-ink shadow-lift',
          'opacity-0 transition-all duration-200 ease-out',
          'group-hover/tip:opacity-100 group-focus-within/tip:opacity-100',
          side === 'top'
            ? 'bottom-[calc(100%+0.5rem)] translate-y-1 group-hover/tip:translate-y-0 group-focus-within/tip:translate-y-0'
            : 'top-[calc(100%+0.5rem)] -translate-y-1 group-hover/tip:translate-y-0 group-focus-within/tip:translate-y-0',
        )}
      >
        {label}
      </span>
    </span>
  );
}
