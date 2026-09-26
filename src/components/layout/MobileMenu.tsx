import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { NavItem } from '../../data/nav';
import { profile } from '../../data/profile';
import { socials } from '../../data/socials';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { cn, navigateToSection } from '../../lib/utils';
import { ExternalLink } from '../ui/ExternalLink';
import { SocialGlyph } from '../ui/BrandIcons';

interface MobileMenuProps {
  open: boolean;
  items: NavItem[];
  activeId: string;
  onClose: () => void;
}

/**
 * Full-screen mobile navigation.
 *
 * - Body scroll is locked while open (see useLockBodyScroll).
 * - Escape closes the panel.
 * - Focus is moved into the panel on open and contained within it, so
 *   keyboard users cannot tab into the page behind the overlay.
 * - Selecting a link closes the menu automatically.
 */
export function MobileMenu({ open, items, activeId, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotionSafe();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useLockBodyScroll(open);

  // Close automatically if the viewport grows past the mobile breakpoint while
  // the panel is open — otherwise the page would stay scroll-locked with no
  // visible menu (for example after rotating a tablet).
  useEffect(() => {
    if (open && isDesktop) onClose();
  }, [open, isDesktop, onClose]);

  /* Escape to close + focus containment */
  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    // Move focus into the panel.
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  const handleNavigate = (href: string) => {
    onClose();
    // Let the overlay begin closing before the page starts scrolling.
    window.setTimeout(() => navigateToSection(href), 10);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex flex-col bg-base/95 backdrop-blur-xl lg:hidden"
        >
          {/* Ambient wash so the panel is not a flat black rectangle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(66,165,245,0.16), transparent 70%)',
            }}
          />

          <div className="shell relative flex h-16 shrink-0 items-center justify-between sm:h-[4.5rem]">
            <span className="font-display text-lg font-extrabold tracking-tight text-ink">
              {profile.monogram}
              <span className="text-brand">.</span>
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="icon-btn"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="shell relative flex flex-1 flex-col justify-center overflow-y-auto py-6"
          >
            <ul className="flex flex-col gap-1">
              {items.map((item, index) => {
                const isActive = activeId === item.id;

                return (
                  <motion.li
                    key={item.id}
                    initial={reduced ? undefined : { opacity: 0, x: -18 }}
                    animate={reduced ? undefined : { opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: reduced ? 0 : 0.05 + index * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={(event) => {
                        event.preventDefault();
                        handleNavigate(item.href);
                      }}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'group flex items-center justify-between gap-4 rounded-2xl px-4 py-4 transition-colors duration-300',
                        isActive ? 'bg-brand/10 text-ink' : 'text-muted hover:bg-white/[0.04] hover:text-ink',
                      )}
                    >
                      <span className="font-display text-[1.5rem] font-bold tracking-tight">
                        {item.label}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className={cn(
                          'size-5 shrink-0 transition-all duration-300',
                          isActive
                            ? 'text-brand opacity-100'
                            : 'opacity-0 group-hover:translate-x-0.5 group-hover:opacity-60',
                        )}
                      />
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="shell relative shrink-0 pb-8">
            <div className="rule mb-6" />

            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{profile.role}</p>
                <p className="truncate text-xs text-muted">{profile.location}</p>
              </div>

              <ul className="flex shrink-0 items-center gap-2">
                {socials.map((social) => (
                  <li key={social.id}>
                    <ExternalLink
                      href={social.href}
                      aria-label={`${social.label} (opens in a new tab)`}
                      className="icon-btn"
                    >
                      <SocialGlyph icon={social.icon} className="size-[18px]" />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
