import { projects } from '../../data/projects';
import { ProjectShowcase } from '../ui/ProjectShowcase';
import { SectionHeading } from '../ui/SectionHeading';

/**
 * Selected Work — the visual centrepiece of the page.
 * Layout alternation is handled inside <ProjectShowcase> from the index.
 */
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad relative">
      <div className="shell">
        <SectionHeading
          id="projects-title"
          eyebrow="Selected Work"
          title={
            <>
              Selected <span className="text-gradient">Work</span>
            </>
          }
          description="Mobile applications built with attention to usability, reliability and detail."
        />

        <div className="mt-12 flex flex-col gap-8 lg:mt-16 lg:gap-10">
          {projects.map((project, index) => (
            <ProjectShowcase key={project.slug} project={project} position={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
