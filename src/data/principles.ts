/**
 * principles.ts
 * ---------------------------------------------------------------------------
 * Development philosophy cards. These are statements of approach, not
 * performance claims — keep them qualitative.
 */

export interface Principle {
  index: string;
  title: string;
  statement: string;
  detail: string;
}

export const principles: Principle[] = [
  {
    index: '01',
    title: 'User-focused UI',
    statement: 'Interfaces should feel intuitive before users have to think about them.',
    detail:
      'Hierarchy, spacing and feedback do more for usability than decoration. I aim for screens that read clearly the first time, on the smallest supported device as well as the largest.',
  },
  {
    index: '02',
    title: 'Reliable architecture',
    statement: 'Maintainable structure makes applications easier to evolve and debug.',
    detail:
      'Predictable state management and clear boundaries between UI, business logic and data keep a codebase workable — for the next feature and for the next person who has to trace a bug.',
  },
  {
    index: '03',
    title: 'Performance matters',
    statement: 'Smooth interactions and reliable application behaviour are part of the product experience.',
    detail:
      'Frame timing, startup cost and data handling are product decisions, not polish. Performance work is part of building the feature, not a phase that comes after it.',
  },
];
