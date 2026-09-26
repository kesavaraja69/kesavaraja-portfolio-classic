import { profile } from '../../data/profile';
import { socials } from '../../data/socials';
import { ExternalLink } from '../ui/ExternalLink';
import { SocialGlyph } from '../ui/BrandIcons';

/**
 * Minimal premium footer. The year is computed at render time so it never
 * goes stale.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-hairline">
      <div className="shell py-12 sm:py-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight text-ink">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-brand">{profile.role}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Designed &amp; built with attention to detail.
            </p>
          </div>

          <nav aria-label="Social and contact links">
            <h2 className="sr-only">Elsewhere</h2>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {socials.map((social) => (
                <li key={social.id}>
                  <ExternalLink
                    href={social.href}
                    className="text-sm font-medium text-muted transition-colors duration-300 hover:text-ink"
                    aria-label={`${social.label} (opens in a new tab)`}
                  >
                    <span className="flex items-center gap-2">
                      <SocialGlyph icon={social.icon} className="size-4" />
                      {social.label}
                    </span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="rule mt-10" />

        <div className="mt-6 flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>
            Built with React, TypeScript &amp; Tailwind CSS. Served by Nginx in Docker.
          </p>
        </div>
      </div>
    </footer>
  );
}
