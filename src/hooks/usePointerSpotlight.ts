import { useCallback, useEffect, useRef } from 'react';

/**
 * Pointer-reactive lighting for premium cards.
 *
 * Writes `--mx` / `--my` CSS custom properties on the element, which the
 * `.spotlight` component class reads to position its radial highlight.
 *
 * Deliberately inert when:
 *   - the pointer is coarse (touch devices) — no hover to react to
 *   - the user prefers reduced motion
 *   - the element is off screen — the observer disconnects the listener
 *
 * Attach the returned ref to any element carrying the `.spotlight` class.
 */
export function usePointerSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  const handleMove = useCallback((event: PointerEvent) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    element.style.setProperty('--mx', `${x.toFixed(2)}%`);
    element.style.setProperty('--my', `${y.toFixed(2)}%`);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    let attached = false;

    const attach = () => {
      if (attached) return;
      element.addEventListener('pointermove', handleMove);
      attached = true;
    };

    const detach = () => {
      if (!attached) return;
      element.removeEventListener('pointermove', handleMove);
      attached = false;
    };

    // Only listen while the card is actually visible.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) attach();
        else detach();
      },
      { rootMargin: '120px' },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      detach();
    };
  }, [handleMove]);

  return ref;
}
