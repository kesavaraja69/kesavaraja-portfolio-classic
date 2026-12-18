import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { projects, findProject } from '../../data/projects';
import { profile } from '../../data/profile';
import { coreTechnologies } from '../../data/skills';
import { github, googlePlay, linkedin } from '../../data/socials';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { fadeUp } from '../../lib/motion';
import { cn, navigateToSection } from '../../lib/utils';
import { GitHubIcon, GooglePlayIcon, LinkedInIcon } from '../ui/BrandIcons';
import { DeviceMockup } from '../ui/DeviceMockup';
import { ExternalLink } from '../ui/ExternalLink';
import { ProjectScreen } from '../ui/ProjectScreen';
import { Tooltip } from '../ui/Tooltip';

/**
 * Splits the hero heading into individual words so each can animate in
 * sequence. Words are kept inline so the sentence still wraps naturally.
 */
function useHeroWords() {
  const words: Array<{ text: string; highlight: boolean }> = [];

  const push = (value: string, highlight: boolean) => {
    value
      .split(/\s+/)
      .filter(Boolean)
      .forEach((text) => words.push({ text, highlight }));
  };

  push(profile.hero.headingLead, false);
  push(profile.hero.headingHighlight, true);
  push(profile.hero.headingTrail, false);

  return words;
}

const flagship = findProject('thiruvasagam') ?? projects[0];
const housecare = findProject('housecare') ?? projects[0];
const scrolless = findProject('scrolless') ?? projects[0];

/** Floating technology labels around the device composition. */
const FLOATING_TECH = [
  { label: 'Flutter', className: 'left-0 top-4' },
  { label: 'Dart', className: '-left-1 bottom-24 hidden sm:inline-flex' },
  { label: 'Android', className: '-right-1 top-24 hidden sm:inline-flex' },
  { label: 'iOS', className: 'right-2 bottom-6' },
];

export function Hero() {
  const words = useHeroWords();
  const reduced = useReducedMotionSafe();

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-8 pb-20 sm:pt-14 lg:pt-20 lg:pb-28"
    >
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-8 xl:gap-14">
          {/* ------------------------------------------------------------
              Copy
              ------------------------------------------------------------ */}
          <motion.div
            initial={reduced ? undefined : 'hidden'}
            animate={reduced ? undefined : 'visible'}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            className="flex flex-col items-start"
          >
            {/* Status badge */}
            <motion.p
              variants={fadeUp}
              className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-3 text-[0.75rem] font-medium text-ink/90 sm:text-[0.8125rem]"
            >
              <span className="relative flex size-2 shrink-0">
                <span className="animate-pulse-dot absolute inline-flex size-2 rounded-full bg-aqua" />
              </span>
              {profile.hero.badge}
            </motion.p>

            {/* Heading — one word at a time */}
            <h1
              id="hero-title"
              className="mt-6 text-[clamp(2.25rem,5.6vw,4.75rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink"
            >
              {reduced ? (
                <>
                  {profile.hero.headingLead}
                  <span className="text-gradient">{profile.hero.headingHighlight}</span>
                  {profile.hero.headingTrail}
                </>
              ) : (
                words.map((word, index) => (
                  <Fragment key={`${word.text}-${index}`}>
                    <motion.span
                      variants={fadeUp}
                      className={cn('inline-block', word.highlight && 'text-gradient')}
                    >
                      {word.text}
                    </motion.span>
                    {index < words.length - 1 ? ' ' : null}
                  </Fragment>
                ))
              )}
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-muted sm:text-base"
            >
              {profile.hero.description}
            </motion.p>

            {/* Primary actions */}
            <motion.div variants={fadeUp} className="mt-9 flex w-full flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(event) => {
                  event.preventDefault();
                  navigateToSection('#projects');
                }}
                className="btn btn-primary btn-block-xs group"
              >
                View My Work
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>

              <ExternalLink
                href={googlePlay.href}
                className="btn btn-outline btn-block-xs"
                aria-label="View my Google Play developer profile (opens in a new tab)"
              >
                <GooglePlayIcon className="size-4" />
                Google Play
              </ExternalLink>

              {profile.resume.enabled ? (
                <ExternalLink
                  href={profile.resume.href}
                  className="btn btn-ghost"
                  aria-label={`${profile.resume.label} (opens in a new tab)`}
                >
                  {profile.resume.label}
                </ExternalLink>
              ) : null}
            </motion.div>

            {/* Secondary actions + location */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4"
            >
              <ul className="flex items-center gap-2">
                <li>
                  <Tooltip label={github.hint} side="top">
                    <ExternalLink
                      href={github.href}
                      className="icon-btn"
                      aria-label="GitHub profile (opens in a new tab)"
                    >
                      <GitHubIcon className="size-[18px]" />
                    </ExternalLink>
                  </Tooltip>
                </li>
                <li>
                  <Tooltip label={linkedin.hint} side="top">
                    <ExternalLink
                      href={linkedin.href}
                      className="icon-btn"
                      aria-label="LinkedIn profile (opens in a new tab)"
                    >
                      <LinkedInIcon className="size-[18px]" />
                    </ExternalLink>
                  </Tooltip>
                </li>
              </ul>

              <span aria-hidden="true" className="hidden h-6 w-px bg-white/10 sm:block" />

              <p className="flex flex-col gap-1.5 text-[0.8125rem] text-muted sm:flex-row sm:items-center sm:gap-2">
                <span className="flex items-center gap-2">
                  <MapPin className="size-3.5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
                  {profile.location}
                </span>
                <span aria-hidden="true" className="hidden text-white/20 sm:inline">
                  ·
                </span>
                <span className="text-brand/90">{profile.availability}</span>
              </p>
            </motion.div>
          </motion.div>

          {/* ------------------------------------------------------------
              Device composition
              ------------------------------------------------------------ */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.94 }}
            animate={reduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative mx-auto w-full max-w-[20rem] px-1 sm:max-w-[24rem] lg:max-w-[26rem]"
          >
            <div className="relative flex items-center justify-center py-8">
              {/* Ambient light behind the stack */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-1/2 h-[70%] -translate-y-1/2 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(66,165,245,0.22), rgba(94,219,255,0.08) 55%, transparent 75%)',
                }}
              />

              {/* Left device — HouseCare */}
              <div className="absolute left-0 z-0 hidden -translate-y-2 rotate-[-9deg] md:block">
                <DeviceMockup size="sm" glow={housecare.accent.glow}>
                  <ProjectScreen project={housecare} priority />
                </DeviceMockup>
              </div>

              {/* Right device — Scrolless */}
              <div className="absolute right-0 z-0 hidden translate-y-3 rotate-[9deg] md:block">
                <DeviceMockup size="sm" glow={scrolless.accent.glow}>
                  <ProjectScreen project={scrolless} priority />
                </DeviceMockup>
              </div>

              {/* Front device — Thiruvasagam Pro */}
              <div className="animate-float-soft relative z-10">
                <DeviceMockup size="lg" glow={flagship.accent.glow}>
                  <ProjectScreen project={flagship} priority />
                </DeviceMockup>
              </div>

              {/* Floating technology badges */}
              {FLOATING_TECH.map((tech) => (
                <span
                  key={tech.label}
                  aria-hidden="true"
                  className={cn(
                    'glass absolute z-20 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.6875rem] font-semibold text-ink shadow-lift',
                    tech.className,
                  )}
                >
                  <span className="size-1.5 rounded-full bg-brand" />
                  {tech.label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* --------------------------------------------------------------
            Technology strip
            -------------------------------------------------------------- */}
        <div className="mt-16 sm:mt-20">
          <p className="eyebrow">
            <span aria-hidden="true" className="h-px w-6 bg-brand/60" />
            Working across
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {coreTechnologies.map((technology) => (
              <li key={technology}>
                <span className="chip">{technology}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
