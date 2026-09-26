/**
 * projects.ts
 * ---------------------------------------------------------------------------
 * Featured work. This file drives the entire "Selected Work" section.
 * Add, remove or reorder entries here — no component changes required.
 *
 * SCREENSHOTS
 * -----------
 * `cover` points at a file inside /public. The <ProjectScreen> component draws
 * the abstract <AppPreview> underneath and fades the real image in over it once
 * the browser has decoded it. If the file is missing the request 404s and the
 * image is unmounted, so the abstract preview stays — the site never shows a
 * broken image icon.
 *
 * Set `cover: null` when no screenshot has been supplied at all. That skips the
 * request entirely and renders the abstract preview on its own.
 *
 * Current artwork (all 600px wide, 9:19.5):
 *   thiruvasagam     real screenshot, Android system bar cropped
 *   chess-champion   phone screen extracted from the Play Store poster
 *   bindaz-boy       real screenshot, Android system bar cropped
 *   flutter-gallery  none yet — abstract preview
 *
 * Google Play screenshots are deliberately NOT hot-linked.
 */

export type PreviewKind = 'manuscript' | 'chess' | 'feed' | 'gallery';

export interface ProjectAccent {
  /** Gradient start — used inside the device preview. */
  from: string;
  /** Gradient end. */
  to: string;
  /** Soft ambient glow behind the device. */
  glow: string;
}

export interface Project {
  slug: string;
  /** Displayed as an animated number, e.g. "01". */
  number: string;
  name: string;
  /** Short label, e.g. "Flutter Android Application". */
  category: string;
  platform: string;
  /** One-line positioning statement. */
  tagline: string;
  description: string;
  /** Bullet list shown next to the device preview. */
  highlights: string[];
  /** Feature chips. */
  features: string[];
  technologies: string[];
  playStoreUrl?: string;
  liveUrl?: string;
  repositoryUrl?: string;
  /** Which abstract preview to draw when no screenshot is available. */
  preview: PreviewKind;
  accent: ProjectAccent;
  /**
   * Path to the real screenshot inside /public, or `null` when none has been
   * supplied yet. `null` renders the abstract preview and makes no request.
   */
  cover: string | null;
  /**
   * Reserved for a future gallery / lightbox. Only list files that actually
   * exist — nothing consumes this array today.
   */
  screenshots: string[];
}

export const projects: Project[] = [
  {
    slug: 'thiruvasagam',
    number: '01',
    name: 'திருவாசகம் — Thiruvasagam Pro',
    category: 'Flutter Android Application',
    platform: 'Android',
    tagline: 'A devotional reading experience designed to feel like a manuscript.',
    description:
      'A premium Tamil devotional reading application that brings Thiruvasagam to modern mobile devices. The interface is built around an immersive, manuscript-inspired reading experience, with the text itself kept as the focus of every screen.',
    highlights: [
      'Manuscript-inspired reading interface with carefully tuned Tamil typography',
      'Fully offline reading backed by local data storage',
      'Smart bookmarking and fast in-text search and navigation',
      'Text-to-speech and devotional audio playback',
      'Sharing of verses and passages directly from the reader',
      'Performance work focused on smooth scrolling through long texts',
    ],
    features: [
      'Offline reading',
      'Bookmarking',
      'Search & navigation',
      'Text-to-Speech',
      'Devotional audio',
      'Sharing',
      'Local storage',
      'Performance tuning',
    ],
    technologies: ['Flutter', 'Dart', 'Local Storage', 'Text-to-Speech', 'Android'],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.dftacademy.thiruvasagampro',
    preview: 'manuscript',
    accent: { from: '#C8A96B', to: '#7A5A28', glow: 'rgba(200, 169, 107, 0.30)' },
    cover: '/projects/thiruvasagam/cover.webp',
    screenshots: [],
  },
  {
    slug: 'chess-champion',
    number: '02',
    name: 'Chess Champion Pro',
    category: 'Flutter Chess Game',
    platform: 'Android',
    tagline: 'A complete chess product — engine, opponents, multiplayer and statistics.',
    description:
      'A full-featured chess application built in Flutter, covering gameplay logic, AI opponents across five difficulty levels, online and local multiplayer, multiple time controls and a statistics layer that tracks results and rating over time.',
    highlights: [
      'Chess gameplay engine with move validation and game state handling',
      'Five AI difficulty levels, from beginner to genuinely challenging',
      'Online multiplayer plus local Wi-Fi multiplayer',
      'Blitz, bullet and rapid time controls',
      'Multiple board themes and chess piece styles',
      'Game history with win / loss / draw statistics and ELO tracking',
      'Evaluation bar, in-game tutorial and automatic game saving',
      'Responsive mobile game interface with performance optimisation',
    ],
    features: [
      'Chess engine',
      'AI opponents ×5',
      'Online multiplayer',
      'Local Wi-Fi play',
      'Blitz · Bullet · Rapid',
      'Board & piece themes',
      'ELO tracking',
      'Evaluation bar',
      'Game history',
      'Notifications',
    ],
    technologies: ['Flutter', 'Dart', 'WebSockets', 'Game Logic', 'Android'],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.dftacademy.chesschampionpro',
    preview: 'chess',
    accent: { from: '#5EDBFF', to: '#1E6FBF', glow: 'rgba(66, 165, 245, 0.38)' },
    cover: '/projects/chess-champion/cover.webp',
    screenshots: [],
  },
  {
    slug: 'bindaz-boy',
    number: '03',
    name: 'Bindaz Boy',
    category: 'Flutter Tamil Spiritual Community Application',
    platform: 'Android',
    tagline: 'A calm, community-driven space for shared spiritual writing.',
    description:
      'A Tamil spiritual community application where readers publish and discover personal experiences. The product centres on a quiet, readable interface, with content discovery, bookmarking and a review workflow that keeps published writing considered rather than unfiltered.',
    highlights: [
      'User-submitted spiritual experiences in Tamil',
      'Content discovery and browsing across categories',
      'Bookmarking and a distraction-free reading view',
      'Notifications for new and followed content',
      'Moderation and review workflow before publishing',
      'Clean, responsive mobile interface tuned for long-form reading',
    ],
    features: [
      'Tamil content',
      'Community submissions',
      'Content discovery',
      'Bookmarking',
      'Notifications',
      'Review workflow',
      'Reading experience',
    ],
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Push Notifications', 'Android'],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.dftacademy.bindazboy',
    preview: 'feed',
    accent: { from: '#8FD9C4', to: '#256E5C', glow: 'rgba(143, 217, 196, 0.26)' },
    cover: '/projects/bindaz-boy/cover.webp',
    screenshots: [],
  },
  {
    slug: 'flutter-gallery',
    number: '04',
    name: 'Flutter Web Gallery',
    category: 'Flutter Web Application',
    platform: 'Web',
    tagline: 'A responsive Flutter web front end built around a third-party REST API.',
    description:
      'A responsive Flutter web gallery that uses the Pixabay REST API for image discovery and search. The focus of the project was clean API integration: request handling, response parsing, loading and empty states, and a layout that adapts from small phones up to desktop widths.',
    highlights: [
      'Pixabay REST API integration with search and pagination handling',
      'Responsive layout that adapts from mobile to desktop widths',
      'Explicit loading, error and empty states for every request',
      'Clean separation between API access and presentation widgets',
    ],
    features: [
      'REST API integration',
      'Search',
      'Response handling',
      'Responsive interface',
      'Client / server communication',
    ],
    technologies: ['Flutter Web', 'Dart', 'REST API', 'Pixabay API'],
    preview: 'gallery',
    accent: { from: '#A78BFA', to: '#3D6FD1', glow: 'rgba(140, 130, 245, 0.28)' },
    // No screenshot supplied yet — renders the abstract gallery preview and
    // makes no network request, so there is no 404 in the console.
    cover: null,
    screenshots: [],
  },
];

export const findProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
