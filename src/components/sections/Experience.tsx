import { experience } from '../../data/experience';
import { ExperienceTimeline } from '../ui/ExperienceTimeline';
import { SectionHeading } from '../ui/SectionHeading';

/** Experience — interactive vertical timeline. */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-pad relative">
      <div className="shell">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title={
            <>
              Where I&rsquo;ve <span className="text-gradient">built</span>.
            </>
          }
          description="Mobile application development across health, telemedicine and scripture-reading products — from interface and API integration through to debugging and post-release maintenance."
        />

        <ExperienceTimeline entries={experience} />
      </div>
    </section>
  );
}
