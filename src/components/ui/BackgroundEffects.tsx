/**
 * BackgroundEffects.tsx
 * ---------------------------------------------------------------------------
 * The ambient page background: layered radial light, a faint blueprint grid,
 * a slow gradient mesh and a handful of CSS-only particles.
 *
 * Everything here is decorative, fixed-position and pointer-transparent, so it
 * costs no layout work and never intercepts a click. No particle library is
 * used — the whole layer is a few gradients plus 14 animated divs.
 */

/** Deterministic particle layout so the render is stable across reloads. */
const PARTICLES = [
  { left: 8, top: 22, size: 2, duration: 13, delay: 0, opacity: 0.5 },
  { left: 17, top: 68, size: 3, duration: 17, delay: 1.4, opacity: 0.35 },
  { left: 26, top: 38, size: 2, duration: 15, delay: 2.6, opacity: 0.45 },
  { left: 34, top: 82, size: 2, duration: 19, delay: 0.6, opacity: 0.3 },
  { left: 43, top: 14, size: 3, duration: 16, delay: 3.2, opacity: 0.4 },
  { left: 51, top: 58, size: 2, duration: 21, delay: 1.9, opacity: 0.3 },
  { left: 59, top: 30, size: 2, duration: 14, delay: 4.1, opacity: 0.45 },
  { left: 66, top: 76, size: 3, duration: 18, delay: 0.9, opacity: 0.32 },
  { left: 73, top: 46, size: 2, duration: 12, delay: 2.2, opacity: 0.5 },
  { left: 81, top: 20, size: 2, duration: 20, delay: 3.6, opacity: 0.3 },
  { left: 88, top: 62, size: 3, duration: 15, delay: 1.1, opacity: 0.38 },
  { left: 94, top: 34, size: 2, duration: 17, delay: 2.9, opacity: 0.28 },
  { left: 12, top: 88, size: 2, duration: 22, delay: 4.6, opacity: 0.26 },
  { left: 62, top: 8, size: 2, duration: 18, delay: 5.2, opacity: 0.3 },
];

export function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-base" />

      {/* Primary blue light behind the hero */}
      <div
        className="absolute -top-[28rem] left-1/2 h-[52rem] w-[52rem] -translate-x-1/2 rounded-full opacity-70 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(66,165,245,0.20) 0%, rgba(66,165,245,0.07) 42%, transparent 70%)',
        }}
      />

      {/* Cyan glow, offset to the right */}
      <div
        className="absolute top-[38rem] -right-40 h-[34rem] w-[34rem] rounded-full opacity-60 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(94,219,255,0.13) 0%, transparent 68%)',
        }}
      />

      {/* Deep indigo counter-light low on the left */}
      <div
        className="absolute top-[96rem] -left-52 h-[40rem] w-[40rem] rounded-full opacity-50 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(30,111,191,0.16) 0%, transparent 70%)',
        }}
      />

      {/* Faint blueprint grid, masked so it fades rather than ending abruptly */}
      <div className="bg-grid mask-fade-y absolute inset-0 opacity-[0.5]" />

      {/* Slow-moving gradient mesh */}
      <div
        className="animate-drift-slow absolute inset-x-0 top-0 h-[120vh] opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 20% 10%, rgba(66,165,245,0.10), transparent 60%), radial-gradient(ellipse 50% 35% at 82% 32%, rgba(94,219,255,0.08), transparent 62%)',
        }}
      />

      {/* Particles — pure CSS, transform-only animation */}
      <div className="absolute inset-0">
        {PARTICLES.map((particle, index) => (
          <span
            key={index}
            className="animate-float-soft absolute rounded-full bg-aqua"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
              boxShadow: '0 0 6px rgba(94,219,255,0.8)',
            }}
          />
        ))}
      </div>

      {/* Film grain — single inline SVG, no network request */}
      <div className="bg-grain absolute inset-0 opacity-[0.035] mix-blend-soft-light" />

      {/* Bottom vignette to seat the footer */}
      <div
        className="absolute inset-x-0 bottom-0 h-[40vh]"
        style={{
          background: 'linear-gradient(to top, rgba(7,9,13,0.95), transparent)',
        }}
      />
    </div>
  );
}
