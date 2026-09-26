import type { ExperienceEntry } from '../../data/experience';
import { ExperienceItem } from './ExperienceItem';

interface ExperienceTimelineProps {
  entries: ExperienceEntry[];
}

/**
 * Vertical experience timeline. On mobile the rail and cards stay in a single
 * column with tighter spacing — no attempt to reproduce the desktop layout at
 * a smaller size.
 */
export function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  return (
    <ol className="mt-12 flex flex-col gap-8 sm:gap-10">
      {entries.map((entry, index) => (
        <ExperienceItem
          key={entry.id}
          entry={entry}
          isLast={index === entries.length - 1}
        />
      ))}
    </ol>
  );
}
