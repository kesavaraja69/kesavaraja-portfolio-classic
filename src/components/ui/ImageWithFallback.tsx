import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  /** Intrinsic dimensions — prevents layout shift when the real file loads. */
  width: number;
  height: number;
  /** Shown underneath the image, and permanently if the file is missing. */
  fallback: ReactNode;
  className?: string;
  imgClassName?: string;
  /** Set true for above-the-fold imagery. */
  priority?: boolean;
}

/**
 * Renders a screenshot over an always-present fallback layer.
 *
 * The image starts fully transparent and only fades in once the browser has
 * actually decoded it. If the file is missing the request 404s, `onError`
 * fires and the image is unmounted — so the visitor sees the abstract
 * fallback instead of a broken-image icon, with no flash in between.
 */
export function ImageWithFallback({
  src,
  alt,
  width,
  height,
  fallback,
  className,
  imgClassName,
  priority = false,
}: ImageWithFallbackProps) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement>(null);

  /*
   * An image already in the browser cache can finish loading before React has
   * attached its `onLoad` handler. The event is then never delivered, the
   * state stays `loading`, and the image stays at opacity 0 forever — so the
   * fallback is shown even though the file loaded fine.
   *
   * This bites in practice: the hero renders the same cover images as the
   * project cards, so by the time the cards mount the files are already
   * cached and their `onLoad` can be missed.
   *
   * Checking `complete` once is not enough — the image can finish between the
   * commit and the effect. So the check and the listener are done in the same
   * synchronous block: either the image is already done, or the listener is
   * attached before any further event can fire. There is no gap.
   */
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    const settle = () => setState(img.naturalWidth > 0 ? 'loaded' : 'error');

    if (img.complete) {
      settle();
      return;
    }

    img.addEventListener('load', settle);
    img.addEventListener('error', settle);
    return () => {
      img.removeEventListener('load', settle);
      img.removeEventListener('error', settle);
    };
  }, [src]);

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {fallback}
      {state !== 'error' ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out',
            state === 'loaded' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      ) : null}
    </div>
  );
}
