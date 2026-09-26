/**
 * nav.ts
 * ---------------------------------------------------------------------------
 * Navigation model shared by the desktop navbar and the mobile menu.
 */

export interface NavItem {
  id: string;
  label: string;
  /** In-page anchor target. */
  href: string;
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/** Sections observed for the active-state highlight in the navbar. */
export const observedSectionIds = navItems.map((item) => item.id);
