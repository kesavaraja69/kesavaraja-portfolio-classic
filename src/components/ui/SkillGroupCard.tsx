import { Bug, Database, Layers, Server, Smartphone, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { SkillGroup } from '../../data/skills';
import { cn } from '../../lib/utils';
import { TechnologyBadge } from './TechnologyBadge';

const ICONS: Record<SkillGroup['icon'], LucideIcon> = {
  mobile: Smartphone,
  architecture: Layers,
  api: Server,
  database: Database,
  tools: Wrench,
  engineering: Bug,
};

interface SkillGroupCardProps {
  group: SkillGroup;
  className?: string;
}

/**
 * One capability group. The Flutter-first group (`primary`) is visually
 * distinguished with the brand accent; the rest stay neutral so the accent
 * keeps its meaning.
 */
export function SkillGroupCard({ group, className }: SkillGroupCardProps) {
  const Icon = ICONS[group.icon];

  return (
    <div
      className={cn(
        'panel group relative flex h-full flex-col p-5 transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1 sm:p-6',
        group.primary ? 'border-brand/30' : 'hover:border-white/15',
        className,
      )}
    >
      {group.primary ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-70"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(66,165,245,0.14), transparent 70%)',
          }}
        />
      ) : null}

      <div className="relative flex items-center gap-3">
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-500',
            group.primary
              ? 'border-brand/40 bg-brand/12 text-brand'
              : 'border-white/10 bg-white/[0.035] text-muted group-hover:text-ink',
          )}
        >
          <Icon className="size-[18px]" aria-hidden="true" strokeWidth={1.75} />
        </span>

        <h3 className="text-[1.0625rem] font-bold text-ink">{group.title}</h3>
      </div>

      <p className="relative mt-3.5 text-[0.875rem] leading-relaxed text-muted">
        {group.description}
      </p>

      <ul className="relative mt-4 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li key={skill}>
            <TechnologyBadge label={skill} accent={Boolean(group.primary)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
