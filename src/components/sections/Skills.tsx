import { skillGroups } from '../../data/skills';
import { RevealGroup, RevealItem } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SkillGroupCard } from '../ui/SkillGroupCard';

/**
 * Skills — grouped capability cards.
 *
 * No percentage bars: self-assigned proficiency scores are not meaningful
 * without objective measurement, so capability is communicated through
 * grouping and emphasis instead.
 */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad relative">
      <div className="shell">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title={
            <>
              A <span className="text-gradient">Flutter-first</span> toolkit.
            </>
          }
          description="Flutter and Dart are where I do most of my work. The rest of the stack exists to support it — architecture, API integration, data storage and the engineering discipline that keeps released applications dependable."
        />

        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <RevealItem key={group.id} className="h-full">
              <SkillGroupCard group={group} className="h-full" />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
