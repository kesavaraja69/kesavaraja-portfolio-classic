/**
 * profile.ts
 * ---------------------------------------------------------------------------
 * Single source of truth for identity, positioning and contact details.
 * Edit this file to update the hero, about copy and contact section.
 */

export const profile = {
  name: 'Kesavaraja Murugesan',
  /** Used in the navbar logo lock-up. */
  monogram: 'KM',
  /** Preferred short form in prose. */
  shortName: 'Kesavaraja',

  /** Primary positioning — keep Flutter first. */
  role: 'Flutter Developer',
  roleLong: 'Flutter Mobile Application Developer',
  roleShort: 'Flutter Developer • Mobile App Developer • Application Engineer',

  location: 'Theni, Tamil Nadu, India',
  locationShort: 'Theni, Tamil Nadu, India',

  /** Displayed publicly. The phone number is intentionally NOT published. */
  email: 'kesav416@gmail.com',

  availability: 'Open to Flutter opportunities',
  availabilityDetail: 'Available for mobile application projects and technical collaborations.',

  /** Document <title> — mirrors index.html. */
  seoTitle: 'Kesavaraja Murugesan | Flutter Developer',
  seoDescription:
    'Flutter developer based in Tamil Nadu, India, building polished Android and iOS applications using Flutter and Dart.',

  hero: {
    badge: 'Flutter Developer • Android & iOS',
    /** The phrase inside `headingHighlight` is rendered with a gradient. */
    headingLead: 'Building ',
    headingHighlight: 'mobile experiences',
    headingTrail: ' that feel as good as they perform.',
    description:
      'I build production-minded Flutter applications for Android and iOS — responsive interfaces, clean architecture, API integrations and local data storage, with a strong focus on performance and user experience.',
  },

  about: {
    eyebrow: 'About',
    headingLead: 'Mobile development is where ',
    headingHighlight: 'engineering meets experience',
    headingTrail: '.',
    paragraphs: [
      'I am a mobile application developer with three years of professional experience building and maintaining Flutter applications for Android and iOS, through full-time and part-time roles ending in November 2025. My work covers the whole delivery path — interface, business logic, API integration, local data and the debugging that ties them together.',
      'Most of that time has been spent in Dart and Flutter, using BLoC and Provider to keep state predictable and Clean Architecture principles to keep codebases maintainable. I care about the parts users never see: reliable data flows, sensible component boundaries and application behaviour that holds up in production.',
      'Alongside mobile work I integrate REST APIs and WebSockets, and I am comfortable on the service side with Node.js, TypeScript and relational or document databases. That helps me debug integration problems end to end rather than stopping at the client boundary.',
    ],
  },

  /**
   * Statistics shown in the About section.
   * These are the only factual numbers used anywhere on the site — do not
   * add download counts, ratings, client counts or revenue figures.
   */
  stats: [
    { value: '3', label: 'Years in mobile', detail: 'Full-time and part-time roles, 2022–2025' },
    { value: '5', label: 'Published apps', detail: 'On the current Google Play profile' },
    { value: 'Android + iOS', label: 'Platforms', detail: 'Flutter and Dart across both' },
    { value: 'Flutter / Dart', label: 'Primary focus', detail: 'Architecture, UI and performance' },
  ],

  /**
   * Résumé / CV link.
   *
   * Hosted on Google Drive and opened in a new tab from the hero and contact
   * sections. Set `enabled: false` to hide the button everywhere.
   */
  resume: {
    enabled: true,
    href: 'https://drive.google.com/drive/folders/10bXeCOSVSjuxkTu9Hlo0kTp5Ueo7C1sJ?usp=sharing',
    label: 'View CV',
  },
};

export type Profile = typeof profile;
