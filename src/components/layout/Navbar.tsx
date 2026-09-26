import { useState } from 'react';
import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { navItems, observedSectionIds } from '../../data/nav';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { useScrolled } from '../../hooks/useScrolled';
import { cn, navigateToSection } from '../../lib/utils';
import { MobileMenu } from './MobileMenu';

/**
 * Sticky primary navigation.
 *
 * Transparent over the hero, then gains a translucent surface, blur and a
 * hairline bottom border once the page has scrolled. The active section is
 * tracked with an IntersectionObserver and marked with a sliding pill plus
 * `aria-current`.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(14);
  const reduced = useReducedMotionSafe();
  // Pause section tracking while the overlay is open — it is not visible then.
  const activeId = useActiveSection(observedSectionIds, !menuOpen);

  const handleNavigate = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    navigateToSection(href);
  };

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-out',
          scrolled
            ? 'border-b border-hairline bg-surface/70 shadow-[0_18px_40px_-32px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav
          aria-label="Primary"
          className="shell flex h-16 items-center justify-between gap-3 sm:h-[4.5rem]"
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={handleNavigate('#home')}
            aria-label={`${profile.name} — back to top`}
            className="flex shrink-0 items-center gap-2.5 rounded-xl py-2"
          >
            <span className="font-display text-lg font-extrabold tracking-tight text-ink">
              {profile.monogram}
              <span className="text-brand">.</span>
            </span>
            <span className="hidden text-[0.6875rem] font-semibold tracking-[0.2em] text-muted uppercase xs:inline">
              Kesavaraja
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const isActive = activeId === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleNavigate(item.href)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative flex items-center rounded-full px-3.5 py-2 text-[0.875rem] font-medium transition-colors duration-300',
                      isActive ? 'text-ink' : 'text-muted hover:text-ink',
                    )}
                  >
                    {isActive ? (
                      reduced ? (
                        <span className="absolute inset-0 rounded-full bg-brand/10 ring-1 ring-brand/20" />
                      ) : (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 rounded-full bg-brand/10 ring-1 ring-brand/20"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )
                    ) : null}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right side */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#contact"
              onClick={handleNavigate('#contact')}
              className="btn btn-outline btn-sm hidden sm:inline-flex"
            >
              Let&rsquo;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="icon-btn lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        open={menuOpen}
        items={navItems}
        activeId={activeId}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
