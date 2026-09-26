import type { Project } from '../../data/projects';
import { cn } from '../../lib/utils';
import { AppPreview } from './AppPreview';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectScreenProps {
  project: Project;
  className?: string;
  /** Set for above-the-fold devices (the hero) so the image is not lazy-loaded. */
  priority?: boolean;
}

/**
 * The screen shown inside a <DeviceMockup>.
 *
 * Real screenshots live in `public/projects/<slug>/cover.webp`. When one is
 * present it fades in over the abstract CSS preview; when it is missing the
 * request 404s, the image is unmounted and the abstract preview stays.
 *
 * When `project.cover` is `null` the abstract preview is used on its own and
 * no request is made at all — so a project without artwork does not put a 404
 * in the console on every page load.
 */
export function ProjectScreen({ project, className, priority = false }: ProjectScreenProps) {
  const preview = <AppPreview kind={project.preview} accent={project.accent} />;

  if (!project.cover) {
    return <div className={cn('relative h-full w-full', className)}>{preview}</div>;
  }

  return (
    <ImageWithFallback
      src={project.cover}
      alt={`${project.name} application screen`}
      width={600}
      height={1300}
      priority={priority}
      className={cn('h-full w-full', className)}
      fallback={preview}
    />
  );
}
