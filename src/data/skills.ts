/**
 * skills.ts
 * ---------------------------------------------------------------------------
 * Grouped capability list. Deliberately no percentages or proficiency bars —
 * self-assigned scores are not meaningful without objective measurement.
 */

export type SkillGroupIcon =
  | 'mobile'
  | 'architecture'
  | 'api'
  | 'database'
  | 'tools'
  | 'engineering';

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: SkillGroupIcon;
  /** `primary: true` marks the group that carries the main positioning. */
  primary?: boolean;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    description: 'Cross-platform application development with a Flutter-first toolkit.',
    icon: 'mobile',
    primary: true,
    skills: ['Flutter', 'Dart', 'Android', 'iOS', 'Responsive UI', 'Custom Widgets', 'Local Notifications'],
  },
  {
    id: 'architecture',
    title: 'Architecture & State',
    description: 'Structuring applications so they stay readable as they grow.',
    icon: 'architecture',
    skills: ['Clean Architecture', 'BLoC', 'Provider', 'Reusable Components'],
  },
  {
    id: 'api',
    title: 'Backend & API',
    description: 'Integrating mobile clients with services, and working on the service side.',
    icon: 'api',
    skills: ['REST APIs', 'WebSockets', 'Node.js', 'TypeScript', 'TypeORM'],
  },
  {
    id: 'database',
    title: 'Databases',
    description: 'Local persistence on device and server-side data stores.',
    icon: 'database',
    skills: ['PostgreSQL', 'MongoDB', 'SQLite', 'Hive'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Day-to-day environment for building, tracking and shipping work.',
    icon: 'tools',
    skills: ['Git', 'Jira', 'Firebase', 'Google Mobile Ads', 'Play Billing', 'Linux', 'Android Studio', 'VS Code'],
  },
  {
    id: 'engineering',
    title: 'Engineering',
    description: 'The work that keeps applications dependable after release.',
    icon: 'engineering',
    skills: [
      'Debugging',
      'Troubleshooting',
      'Performance Optimization',
      'Root Cause Investigation',
      'API Integration',
      'Application Maintenance',
    ],
  },
];

/** Flat list used by the hero marquee and meta keywords. */
export const coreTechnologies = [
  'Flutter',
  'Dart',
  'Android',
  'iOS',
  'REST APIs',
  'WebSockets',
  'Firebase',
  'BLoC',
  'Provider',
  'Node.js',
  'TypeScript',
  'PostgreSQL',
  'MongoDB',
  'SQLite',
  'Hive',
  'Git',
];
