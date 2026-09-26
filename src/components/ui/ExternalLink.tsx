import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ExternalLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> {
  href: string;
  children: ReactNode;
  /** Appends a small outbound arrow after the label. */
  withIcon?: boolean;
  className?: string;
  iconClassName?: string;
}

/**
 * Every outbound link on the site goes through this component so that
 * `target="_blank"` is always paired with `rel="noopener noreferrer"`.
 */
export function ExternalLink({
  href,
  children,
  withIcon = false,
  className,
  iconClassName,
  ...rest
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('group/ext inline-flex items-center gap-1.5', className)}
      {...rest}
    >
      {/* inline-flex so an icon and its label always share a line, even when
          this component is used as a flex item. */}
      <span className="inline-flex items-center gap-1.5">{children}</span>
      {withIcon ? (
        <ArrowUpRight
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0 transition-transform duration-300 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5',
            iconClassName,
          )}
        />
      ) : null}
    </a>
  );
}
