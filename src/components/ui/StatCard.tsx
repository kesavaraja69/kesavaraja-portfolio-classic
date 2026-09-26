import { cn } from '../../lib/utils';

interface StatCardProps {
  value: string;
  label: string;
  detail?: string;
  className?: string;
}

/**
 * Factual statistic card used in the About section.
 * Values are strings so non-numeric facts such as "Android + iOS" work too.
 */
export function StatCard({ value, label, detail, className }: StatCardProps) {
  return (
    <div
      className={cn(
        'panel group relative overflow-hidden p-5 sm:p-6',
        'transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-brand/35',
        className,
      )}
    >
      {/* Hairline highlight along the top edge */}
      <span
        aria-hidden="true"
        className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-brand/45 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
      />

      <p className="font-display text-[clamp(1.35rem,3.4vw,1.85rem)] leading-tight font-extrabold tracking-tight text-ink">
        {value}
      </p>
      <p className="mt-1.5 text-[0.8125rem] font-semibold tracking-wide text-brand uppercase">
        {label}
      </p>
      {detail ? (
        <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-muted">{detail}</p>
      ) : null}
    </div>
  );
}
