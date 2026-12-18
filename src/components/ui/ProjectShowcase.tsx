import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { Project } from '../../data/projects';
import { usePointerSpotlight } from '../../hooks/usePointerSpotlight';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { cn } from '../../lib/utils';
import { GooglePlayIcon } from './BrandIcons';
import { DeviceMockup } from './DeviceMockup';
import { ExternalLink } from './ExternalLink';
import { ProjectScreen } from './ProjectScreen';
import { TechnologyBadge } from './TechnologyBadge';

interface ProjectShowcaseProps {
  project: Project;
  /** Zero-based index — drives the alternating media/content layout. */
  position: number;
}

/**
 * A single featured project.
 *
 * Layout alternates left/right on desktop (even index = media first) and
 * collapses to a single column on mobile, where the device preview always
 * leads so the product is visible before the copy.
 */
export function ProjectShowcase({ project, position }: ProjectShowcaseProps) {
  const spotlightRef = usePointerSpotlight<HTMLElement>();
  const reduced = useReducedMotionSafe();
  const mediaFirst = position % 2 === 0;

  return (
    <article
      ref={spotlightRef}
      aria-labelledby={`project-${project.slug}-title`}
      className="panel spotlight group relative overflow-hidden p-5 transition-colors duration-500 hover:border-brand/25 sm:p-7 lg:p-10"
    >
      <div
        className={cn(
          'relative grid items-center gap-8 lg:grid-cols-2 lg:gap-14',
          mediaFirst ? '' : 'lg:[&>*:first-child]:order-2',
        )}
      >
        {/* ---------------------------------------------------------------
            Media — device preview
            --------------------------------------------------------------- */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, x: mediaFirst ? -28 : 28 }}
          whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className={cn('relative order-1', mediaFirst ? 'lg:order-1' : 'lg:order-2')}
        >
          <div
            className="relative flex items-center justify-center overflow-hidden rounded-[1.25rem] border border-white/[0.06] px-4 py-10 sm:py-14"
            style={{
              backgroundImage: `radial-gradient(ellipse 65% 60% at 50% 35%, ${project.accent.glow}, transparent 72%), linear-gradient(160deg, rgba(255,255,255,0.035), rgba(255,255,255,0))`,
            }}
          >
            {/* Faint grid inside the stage */}
            <span aria-hidden="true" className="bg-grid absolute inset-0 opacity-40" />

            <DeviceMockup
              size="lg"
              glow={project.accent.glow}
              label={`${project.name} — application preview`}
              className={reduced ? undefined : 'animate-float-soft'}
            >
              <ProjectScreen project={project} />
            </DeviceMockup>

            {/* Platform badge, floating over the stage */}
            <span className="glass absolute top-4 left-4 rounded-full px-3 py-1.5 text-[0.6875rem] font-semibold tracking-wide text-ink uppercase">
              {project.platform}
            </span>
          </div>
        </motion.div>

        {/* ---------------------------------------------------------------
            Content
            --------------------------------------------------------------- */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 22 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className={cn('order-2 flex flex-col', mediaFirst ? 'lg:order-2' : 'lg:order-1')}
        >
          {/* Index + category */}
          <div className="flex flex-wrap items-center gap-3">
            <motion.span
              initial={reduced ? undefined : { opacity: 0, scale: 0.9 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[1.75rem] leading-none font-extrabold tracking-tight text-transparent"
              style={{
                WebkitTextStroke: `1px ${project.accent.from}99`,
              }}
              aria-hidden="true"
            >
              {project.number}
            </motion.span>

            <span className="h-px w-8 bg-white/15" aria-hidden="true" />

            <span className="text-[0.6875rem] font-semibold tracking-[0.18em] text-muted uppercase">
              {project.category}
            </span>
          </div>

          <h3
            id={`project-${project.slug}-title`}
            className="mt-4 text-[clamp(1.4rem,3.4vw,2.15rem)] text-ink"
          >
            {project.name}
          </h3>

          <p className="mt-3 text-[0.9375rem] font-medium text-brand/90">{project.tagline}</p>

          <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{project.description}</p>

          {/* Technology chips */}
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology, index) => (
              <li key={technology}>
                <TechnologyBadge label={technology} accent={index < 2} />
              </li>
            ))}
          </ul>

          {/* Key features */}
          <div className="mt-6">
            <h4 className="text-[0.6875rem] font-semibold tracking-[0.18em] text-muted uppercase">
              Key features
            </h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-[0.875rem] text-ink/85">
                  <Check
                    aria-hidden="true"
                    strokeWidth={2.5}
                    className="mt-[3px] size-3.5 shrink-0 text-brand"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering highlights */}
          <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5">
            <h4 className="text-[0.6875rem] font-semibold tracking-[0.18em] text-muted uppercase">
              What it involved
            </h4>
            <ul className="mt-3 grid gap-2.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-[0.875rem] leading-relaxed text-muted">
                  <span
                    aria-hidden="true"
                    className="mt-[0.5rem] size-1 shrink-0 rounded-full bg-brand/70"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.playStoreUrl ? (
              <ExternalLink
                href={project.playStoreUrl}
                className="btn btn-primary"
                aria-label={`View ${project.name} on Google Play (opens in a new tab)`}
              >
                <GooglePlayIcon className="size-4" />
                View on Google Play
              </ExternalLink>
            ) : null}

            {project.liveUrl ? (
              <ExternalLink href={project.liveUrl} className="btn btn-outline">
                Live demo
              </ExternalLink>
            ) : null}

            {project.repositoryUrl ? (
              <ExternalLink href={project.repositoryUrl} className="btn btn-outline">
                Source code
              </ExternalLink>
            ) : null}
          </div>
        </motion.div>
      </div>
    </article>
  );
}
