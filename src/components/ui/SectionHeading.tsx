import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  /** Small uppercase label above the heading. */
  eyebrow?: string;
  /** Heading content. Wrap a phrase in <span className="text-gradient"> to highlight it. */
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  /** Heading level — keeps the document outline correct. */
  as?: 'h2' | 'h3';
  id?: string;
}

/**
 * Consistent section heading: eyebrow, large display title, supporting copy.
 * Left-aligned by default; `align="center"` for full-width CTA sections.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  as: Heading = 'h2',
  id,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        centered ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      {eyebrow ? (
        <Reveal variant="fade">
          <span className="eyebrow">
            <span aria-hidden="true" className="h-px w-6 bg-brand/60" />
            {eyebrow}
          </span>
        </Reveal>
      ) : null}

      <Reveal variant="up" delay={0.04}>
        <Heading id={id} className="max-w-3xl text-[clamp(1.75rem,4.2vw,3.25rem)] text-ink">
          {title}
        </Heading>
      </Reveal>

      {description ? (
        <Reveal variant="up" delay={0.1}>
          <p
            className={cn(
              'text-[0.975rem] leading-relaxed text-muted sm:text-base',
              centered ? 'mx-auto max-w-2xl' : 'max-w-2xl',
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
