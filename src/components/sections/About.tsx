import { profile } from '../../data/profile';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { StatCard } from '../ui/StatCard';

/**
 * About — editorial two-column layout: the narrative on the left, the
 * factual statistics on the right.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad relative">
      <div className="shell">
        <SectionHeading
          id="about-title"
          eyebrow={profile.about.eyebrow}
          title={
            <>
              {profile.about.headingLead}
              <span className="text-gradient">{profile.about.headingHighlight}</span>
              {profile.about.headingTrail}
            </>
          }
        />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16">
          {/* Narrative */}
          <Reveal variant="up" className="flex flex-col gap-5">
            {profile.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[0.9375rem] leading-[1.8] text-muted sm:text-base">
                {paragraph}
              </p>
            ))}

            <div className="mt-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <p className="font-display text-[1.0625rem] leading-snug font-semibold text-ink">
                {profile.availability}
              </p>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
                {profile.availabilityDetail}
              </p>
            </div>
          </Reveal>

          {/* Statistics */}
          <RevealGroup className="grid grid-cols-2 gap-3 sm:gap-4 lg:content-start">
            {profile.stats.map((stat) => (
              <RevealItem key={stat.label}>
                <StatCard
                  value={stat.value}
                  label={stat.label}
                  detail={stat.detail}
                  className="h-full"
                />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
