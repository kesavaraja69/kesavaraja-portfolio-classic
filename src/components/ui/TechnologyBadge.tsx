import { cn } from '../../lib/utils';

interface TechnologyBadgeProps {
  label: string;
  /** Highlighted style for the primary technologies (Flutter, Dart). */
  accent?: boolean;
  className?: string;
}

/**
 * A single technology chip. Used in project cards, skill groups and the hero
 * technology strip.
 */
export function TechnologyBadge({ label, accent = false, className }: TechnologyBadgeProps) {
  return (
    <span className={cn('chip', accent && 'chip-accent', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'size-1.5 rounded-full',
          accent ? 'bg-brand' : 'bg-white/25',
        )}
      />
      {label}
    </span>
  );
}

interface TechnologyListProps {
  items: readonly string[];
  accentFirst?: number;
  className?: string;
  itemClassName?: string;
}

/** Convenience wrapper that renders a wrapped row of chips. */
export function TechnologyList({
  items,
  accentFirst = 0,
  className,
  itemClassName,
}: TechnologyListProps) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item, index) => (
        <li key={item}>
          <TechnologyBadge
            label={item}
            accent={index < accentFirst}
            className={itemClassName}
          />
        </li>
      ))}
    </ul>
  );
}
