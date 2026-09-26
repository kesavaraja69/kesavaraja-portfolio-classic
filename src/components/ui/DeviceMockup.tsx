import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type DeviceSize = 'sm' | 'md' | 'lg';

const SIZE_CLASS: Record<DeviceSize, string> = {
  sm: 'w-[8.5rem]',
  md: 'w-[11.5rem]',
  lg: 'w-[14rem] sm:w-[15.5rem] lg:w-[16.5rem]',
};

interface DeviceMockupProps {
  /** Screen content. Use <AppPreview> or an <ImageWithFallback> here. */
  children: ReactNode;
  size?: DeviceSize;
  /** Ambient glow colour rendered behind the device. */
  glow?: string;
  className?: string;
  /** Accessible description. Omit for purely decorative mockups. */
  label?: string;
}

/**
 * A phone frame drawn entirely in CSS.
 *
 * Used for the hero composition and for every project showcase, so the device
 * language stays identical throughout the site. The screen area keeps a fixed
 * 9:19.5 aspect ratio, which reserves layout space and avoids cumulative
 * layout shift when real screenshots are added later.
 */
export function DeviceMockup({
  children,
  size = 'md',
  glow,
  className,
  label,
}: DeviceMockupProps) {
  return (
    <div
      className={cn('relative', SIZE_CLASS[size], className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {glow ? (
        <div
          className="pointer-events-none absolute -inset-10 -z-10 rounded-full blur-3xl"
          style={{ background: glow }}
        />
      ) : null}

      {/* Outer chassis */}
      <div className="relative rounded-[2.25rem] border border-white/[0.09] bg-[#04060A] p-[0.4rem] shadow-[0_50px_100px_-45px_rgba(0,0,0,0.95)]">
        {/* Side button detail */}
        <span
          aria-hidden="true"
          className="absolute top-24 -right-[2px] h-12 w-[3px] rounded-full bg-white/10"
        />
        <span
          aria-hidden="true"
          className="absolute top-20 -left-[2px] h-7 w-[3px] rounded-full bg-white/10"
        />

        {/* Screen */}
        <div className="relative overflow-hidden rounded-[1.9rem] bg-base ring-1 ring-white/[0.06]">
          {/* Dynamic island */}
          <span
            aria-hidden="true"
            className="absolute top-[0.4rem] left-1/2 z-20 h-[0.55rem] w-12 -translate-x-1/2 rounded-full bg-black/90"
          />

          {/* Faux status bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-3.5 pt-[0.45rem] text-[0.5rem] font-semibold tracking-wide text-white/45"
          >
            <span>9:41</span>
            <span className="flex items-center gap-[3px]">
              <span className="block h-[5px] w-[3px] rounded-[1px] bg-white/35" />
              <span className="block h-[7px] w-[3px] rounded-[1px] bg-white/45" />
              <span className="block h-[9px] w-[3px] rounded-[1px] bg-white/55" />
              <span className="ml-[3px] block h-[6px] w-[11px] rounded-[2px] border border-white/40 p-[1px]">
                <span className="block h-full w-[65%] rounded-[1px] bg-white/60" />
              </span>
            </span>
          </div>

          <div className="relative aspect-[9/19.5] w-full pt-[1.15rem]">{children}</div>

          {/* Screen sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-[1.9rem] bg-gradient-to-br from-white/[0.05] via-transparent to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
