/**
 * socials.ts
 * ---------------------------------------------------------------------------
 * Every outbound link on the site. All external links are rendered through
 * the <ExternalLink> component, which adds target="_blank" and
 * rel="noopener noreferrer" automatically.
 */

export type SocialIcon = 'github' | 'linkedin' | 'googlePlay' | 'mail';

export interface Social {
  id: string;
  label: string;
  /** Short label used in the footer and on compact layouts. */
  labelShort: string;
  href: string;
  icon: SocialIcon;
  /** Rendered as a tooltip on icon-only controls. */
  hint: string;
}

export const socials: Social[] = [
  {
    id: 'github',
    label: 'GitHub',
    labelShort: 'GitHub',
    href: 'https://github.com/kesavaraja69',
    icon: 'github',
    hint: 'github.com/kesavaraja69',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    labelShort: 'LinkedIn',
    href: 'https://in.linkedin.com/in/kesavaraja-murugesan',
    icon: 'linkedin',
    hint: 'linkedin.com/in/kesavaraja-murugesan',
  },
  {
    id: 'google-play',
    label: 'Google Play',
    labelShort: 'Google Play',
    href: 'https://play.google.com/store/apps/developer?id=Kesavarajam',
    icon: 'googlePlay',
    hint: 'Google Play developer profile',
  },
];

/** Convenience accessors used across sections. */
export const github = socials.find((s) => s.id === 'github')!;
export const linkedin = socials.find((s) => s.id === 'linkedin')!;
export const googlePlay = socials.find((s) => s.id === 'google-play')!;

export const PLAY_DEVELOPER_URL = googlePlay.href;
