import { ArrowUpRight } from 'lucide-react';
import { PLAY_DEVELOPER_URL } from '../../data/socials';
import { Reveal } from '../ui/Reveal';
import { GooglePlayIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';

/**
 * Premium call to action pointing at the Google Play developer profile.
 * Sits directly after the project list, where intent is highest.
 */
export function PublishedAppsCta() {
  return (
    <section aria-labelledby="published-apps-title" className="relative pb-4">
      <div className="shell">
        <Reveal variant="up">
          <div className="panel relative overflow-hidden px-6 py-12 text-center sm:px-10 sm:py-16">
            {/* Ambient brand light */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 65% 120% at 50% 0%, rgba(66,165,245,0.20), transparent 68%)',
              }}
            />
            <span aria-hidden="true" className="bg-grid absolute inset-0 opacity-30" />

            <div className="relative flex flex-col items-center">
              <span className="eyebrow">
                <span aria-hidden="true" className="h-px w-6 bg-brand/60" />
                Google Play
              </span>

              <h2
                id="published-apps-title"
                className="mt-5 max-w-2xl text-[clamp(1.5rem,4vw,2.75rem)] text-ink"
              >
                Explore my <span className="text-gradient">published applications</span>
              </h2>

              <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                Five live products on Google Play — from a digital wellbeing app to a home-care
                tracker — built, shipped and maintained with Flutter and Dart.
              </p>

              <ExternalLink
                href={PLAY_DEVELOPER_URL}
                className="btn btn-primary mt-9"
                aria-label="View my Google Play developer profile (opens in a new tab)"
              >
                <GooglePlayIcon className="size-4" />
                View Google Play Profile
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </ExternalLink>

              <p className="mt-4 text-xs text-muted">
                Opens the Google Play developer page in a new tab
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
