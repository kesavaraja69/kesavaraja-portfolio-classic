import { Check, Copy, FileText, Mail, MapPin, Sparkles } from 'lucide-react';
import { profile } from '../../data/profile';
import { linkedin } from '../../data/socials';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { useToastNotify } from '../../hooks/useToastNotify';
import { LinkedInIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

/**
 * Contact — the closing call to action.
 *
 * Deliberately backend-free: the primary action is a `mailto:` link and the
 * email address can be copied to the clipboard with a confirmation toast.
 */
export function Contact() {
  const { copied, copy } = useCopyToClipboard();
  const notify = useToastNotify();

  const handleCopyEmail = async () => {
    const ok = await copy(profile.email);
    if (ok) {
      notify('Email copied', profile.email);
    } else {
      notify('Could not copy automatically', `Copy manually: ${profile.email}`);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad relative">
      <div className="shell">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          align="center"
          title={
            <>
              Have an app idea or <span className="text-gradient">Flutter opportunity</span>?
            </>
          }
          description="I'm open to Flutter development opportunities, mobile application projects and technical collaborations."
        />

        <Reveal variant="up" className="mt-12 lg:mt-16">
          <div className="panel relative overflow-hidden px-5 py-10 sm:px-10 sm:py-14">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 60% 90% at 50% 0%, rgba(66,165,245,0.16), transparent 70%)',
              }}
            />
            <span aria-hidden="true" className="bg-dots absolute inset-0 opacity-40" />

            <div className="relative flex flex-col items-center">
              {/* Actions */}
              <div className="flex w-full flex-col items-stretch gap-3 xs:flex-row xs:flex-wrap xs:items-center xs:justify-center">
                <a
                  href={`mailto:${profile.email}`}
                  className="btn btn-primary group"
                  aria-label={`Send an email to ${profile.email}`}
                >
                  <Mail
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                  Send an Email
                </a>

                <ExternalLink
                  href={linkedin.href}
                  className="btn btn-outline"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <LinkedInIcon className="size-4" />
                  LinkedIn
                </ExternalLink>

                {profile.resume.enabled ? (
                  <ExternalLink
                    href={profile.resume.href}
                    className="btn btn-ghost"
                    aria-label={`${profile.resume.label} (opens in a new tab)`}
                  >
                    <FileText className="size-4" aria-hidden="true" strokeWidth={1.75} />
                    {profile.resume.label}
                  </ExternalLink>
                ) : null}
              </div>

              {/* Details */}
              <RevealGroup className="mt-10 grid w-full gap-3 sm:grid-cols-3">
                {/* Email + copy */}
                <RevealItem className="sm:col-span-1">
                  <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-5 text-center">
                    <span className="flex size-9 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
                      <Mail className="size-4" aria-hidden="true" strokeWidth={1.75} />
                    </span>
                    <span className="text-[0.6875rem] font-semibold tracking-[0.18em] text-muted uppercase">
                      Email
                    </span>
                    <span className="text-[0.875rem] font-medium break-all text-ink">
                      {profile.email}
                    </span>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? 'Email address copied' : 'Copy email address'}
                      className="btn btn-outline btn-sm mt-auto"
                    >
                      {copied ? (
                        <Check aria-hidden="true" className="size-3.5 text-brand" strokeWidth={2.75} />
                      ) : (
                        <Copy aria-hidden="true" className="size-3.5" strokeWidth={2} />
                      )}
                      {copied ? 'Copied' : 'Copy email'}
                    </button>
                  </div>
                </RevealItem>

                {/* Location */}
                <RevealItem className="sm:col-span-1">
                  <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-5 text-center">
                    <span className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-muted">
                      <MapPin className="size-4" aria-hidden="true" strokeWidth={1.75} />
                    </span>
                    <span className="text-[0.6875rem] font-semibold tracking-[0.18em] text-muted uppercase">
                      Location
                    </span>
                    <span className="text-[0.875rem] font-medium text-ink">{profile.location}</span>
                    <span className="mt-auto text-xs text-muted">Working remotely &amp; on-site</span>
                  </div>
                </RevealItem>

                {/* Availability */}
                <RevealItem className="sm:col-span-1">
                  <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-5 text-center">
                    <span className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-muted">
                      <Sparkles className="size-4" aria-hidden="true" strokeWidth={1.75} />
                    </span>
                    <span className="text-[0.6875rem] font-semibold tracking-[0.18em] text-muted uppercase">
                      Availability
                    </span>
                    <span className="flex items-center gap-2 text-[0.875rem] font-medium text-ink">
                      <span className="relative flex size-2 shrink-0">
                        <span className="animate-pulse-dot absolute inline-flex size-2 rounded-full bg-aqua" />
                      </span>
                      {profile.availability}
                    </span>
                    <span className="mt-auto text-xs text-muted">
                      Mobile applications &amp; collaborations
                    </span>
                  </div>
                </RevealItem>
              </RevealGroup>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
