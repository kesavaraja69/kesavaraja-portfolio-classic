/**
 * experience.ts
 * ---------------------------------------------------------------------------
 * Professional experience timeline. Nothing here is inferred or embellished —
 * only the roles, dates and responsibilities that were supplied.
 */

export interface ExperienceEntry {
  id: string;
  /** Timeline marker number, e.g. "01". */
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  /** Full-time / Part-time / Contract */
  employment: string;
  /** Optional product names worked on. */
  projects?: string[];
  summary: string;
  highlights: string[];
  /** Optional factual note, e.g. a store release. */
  note?: string;
}

export const experience: ExperienceEntry[] = [
  {
    id: 'benhive',
    index: '01',
    role: 'Mobile Application Developer',
    company: 'BenHive Technologies Private Limited',
    location: 'Chennai, India',
    period: 'July 2022 – June 2024',
    employment: 'Full-time',
    projects: ['Telemedicine', 'Health Hive'],
    summary:
      'Contributed to Flutter-based telemedicine and health applications, working across interface, API integration and application data flows.',
    highlights: [
      'Contributed to the Telemedicine and Health Hive mobile applications using Flutter and Dart.',
      'Integrated REST APIs and application services into the mobile clients.',
      'Worked with BLoC and Provider state-management architectures.',
      'Investigated application-level technical issues and traced them to their source.',
      'Debugged and fixed application defects reported across the product.',
      'Worked across UI, APIs, business logic and application data flows.',
      'Followed structured development workflows and contributed to ongoing application enhancements and maintenance.',
      'Focused on scalable and maintainable mobile application development.',
    ],
  },
  {
    id: 'marberx',
    index: '02',
    role: 'Flutter Mobile Application Developer',
    company: 'Marberx Technologies',
    location: 'Theni, India',
    period: 'December 2024 – November 2025',
    employment: 'Part-time',
    projects: ['The Amplified Bible', 'The Green Bible'],
    summary:
      'Built Flutter iOS applications with a strong emphasis on reading experience, local data management and reliability.',
    highlights: [
      'Developed Flutter-based iOS applications for scripture reading.',
      'Implemented bookmarking, search, notes and reading history.',
      'Built customizable themes and reusable Flutter components.',
      'Managed local data storage and offline content access.',
      'Implemented application services and third-party integrations.',
      'Worked across UI, business logic and local storage data flows.',
      'Investigated application issues and debugged defects through to resolution.',
      'Improved performance and reliability of the reading experience.',
      'Maintained the applications after release.',
    ],
    note: 'The Amplified Bible was published to the App Store.',
  },
];
