import { useEffect } from 'react';

/**
 * Prevents the page behind an overlay (the mobile menu) from scrolling.
 *
 * Locks both <body> and <html> because iOS Safari ignores overflow:hidden on
 * body alone, and compensates for the removed scrollbar so the layout does
 * not shift when the menu opens.
 */
export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const { body, documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

    const previousBodyOverflow = body.style.overflow;
    const previousBodyPadding = body.style.paddingRight;
    const previousHtmlOverflow = documentElement.style.overflow;

    body.classList.add('nav-locked');
    body.style.overflow = 'hidden';
    documentElement.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      body.classList.remove('nav-locked');
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousBodyPadding;
      documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [locked]);
}
