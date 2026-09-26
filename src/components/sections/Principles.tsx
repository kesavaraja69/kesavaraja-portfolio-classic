import { principles } from '../../data/principles';
import { RevealGroup, RevealItem } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

/** Development philosophy — three qualitative principles. */
export function Principles() {
  return (
    <section aria-labelledby="principles-title" className="section-pad relative">
      <div className="shell">
        <SectionHeading
          id="principles-title"
          eyebrow="Approach"
          title={
            <>
              How I <span className="text-gradient">build</span>.
            </>
          }
          description="Three principles that shape the decisions I make on every project."
        />

        <RevealGroup className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3">
          {principles.map((principle) => (
            <RevealItem key={principle.index} className="h-full">
              <div className="panel group relative flex h-full flex-col overflow-hidden p-6 transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-brand/30 sm:p-7">
                <span
                  aria-hidden="true"
                  className="font-display text-[2.25rem] leading-none font-extrabold text-transparent"
                  style={{ WebkitTextStroke: '1px rgba(255,255,255,0.16)' }}
                >
                  {principle.index}
                </span>

                <h3 className="mt-5 text-[1.125rem] font-bold text-ink">{principle.title}</h3>

                <p className="mt-3 text-[0.9375rem] leading-relaxed font-medium text-brand/90">
                  {principle.statement}
                </p>

                <p className="mt-3.5 text-[0.875rem] leading-relaxed text-muted">
                  {principle.detail}
                </p>

                <span
                  aria-hidden="true"
                  className="mt-auto pt-6"
                >
                  <span className="block h-px w-full bg-gradient-to-r from-brand/45 via-white/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                </span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
