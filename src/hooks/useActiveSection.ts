import { useEffect, useState } from 'react';

/**
 * Tracks which page section is currently in view, for the navbar active state.
 *
 * Uses an IntersectionObserver with a horizontal band in the middle of the
 * viewport, so the highlight follows what the reader is actually looking at
 * rather than the first pixel that scrolls past.
 *
 * @param ids Stable array of section ids (module-level constant, not inline).
 */
export function useActiveSection(ids: readonly string[], enabled = true): string {
  const [active, setActive] = useState<string>(ids[0] ?? '');

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const first = inView[0];
        if (first) setActive(first.target.id);
      },
      {
        // A 10%-tall band across the middle of the viewport.
        rootMargin: '-45% 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ids, enabled]);

  return active;
}
