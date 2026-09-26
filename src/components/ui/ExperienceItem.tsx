import { motion } from 'framer-motion';
import { Building2, CalendarDays, MapPin } from 'lucide-react';
import type { ExperienceEntry } from '../../data/experience';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { cn } from '../../lib/utils';

interface ExperienceItemProps {
  entry: ExperienceEntry;
  /** Last item in the list — the connector line stops instead of continuing. */
  isLast?: boolean;
}

/**
 * A single timeline entry.
 *
 * The rail and marker sit at a fixed 16px/24px offset so the marker centre and
 * the connector line always align exactly, at every breakpoint.
 */
export function ExperienceItem({ entry, isLast = false }: ExperienceItemProps) {
  const reduced = useReducedMotionSafe();

  return (
    <li className="relative pl-10 sm:pl-16">
      {/* Connector rail */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-4 w-px -translate-x-1/2 sm:left-6',
          isLast
            ? 'top-10 bottom-0 bg-gradient-to-b from-brand/35 to-transparent'
            : 'top-10 -bottom-8 bg-gradient-to-b from-brand/35 via-white/10 to-white/[0.04]',
        )}
      />

      {/* Marker */}
      <motion.span
        initial={reduced ? undefined : { scale: 0.6, opacity: 0 }}
        whileInView={reduced ? undefined : { scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 flex size-8 items-center justify-center rounded-full border border-brand/40 bg-elevated font-display text-[0.6875rem] font-bold text-brand shadow-[0_0_0_4px_rgba(7,9,13,1)] sm:size-12 sm:text-sm"
      >
        {entry.index}
      </motion.span>

      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 20 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="panel relative overflow-hidden p-5 transition-colors duration-500 hover:border-brand/30 sm:p-7"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand/35 to-transparent"
        />

        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h3 className="text-[1.0625rem] font-bold text-ink sm:text-[1.1875rem]">
              {entry.role}
            </h3>
            <p className="mt-1.5 flex items-center gap-2 text-[0.9375rem] font-medium text-brand">
              <Building2 className="size-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />
              {entry.company}
            </p>
          </div>

          <span className="chip chip-accent shrink-0">{entry.employment}</span>
        </div>

        <dl className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8125rem] text-muted">
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Period</dt>
            <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
            <dd>{entry.period}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Location</dt>
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
            <dd>{entry.location}</dd>
          </div>
        </dl>

        <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{entry.summary}</p>

        {entry.projects && entry.projects.length > 0 ? (
          <div className="mt-5">
            <p className="text-[0.6875rem] font-semibold tracking-[0.18em] text-muted uppercase">
              {entry.projects.length > 1 ? 'Products' : 'Product'}
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {entry.projects.map((project) => (
                <li key={project}>
                  <span className="chip">{project}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-5">
          <p className="text-[0.6875rem] font-semibold tracking-[0.18em] text-muted uppercase">
            Responsibilities
          </p>
          <ul className="mt-3 grid gap-2.5 lg:grid-cols-2 lg:gap-x-8">
            {entry.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-[0.875rem] leading-relaxed text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.5rem] size-1 shrink-0 rounded-full bg-brand/70"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {entry.note ? (
          <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-gold/25 bg-gold/[0.06] px-4 py-3 text-[0.8125rem] leading-relaxed text-gold/95">
            <span aria-hidden="true" className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-gold" />
            <span>{entry.note}</span>
          </p>
        ) : null}
      </motion.div>
    </li>
  );
}
