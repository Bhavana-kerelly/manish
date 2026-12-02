import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { SmoothScrollContext } from '@hooks/useSmoothScroll';
import { refreshScrollTrigger } from '@utils/gsap';
import { bindLenisToScrollTrigger, createLenisInstance } from '@utils/lenis';

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Stores the Lenis instance in a ref so scroll ticks never trigger React re-renders.
 */
export function SmoothScroll({ children, options }) {
  const lenisRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Respect OS reduced-motion preference by keeping native instant scrolling
    if (prefersReducedMotion) {
      refreshScrollTrigger();
      return undefined;
    }

    const lenis = createLenisInstance(options);
    lenisRef.current = lenis;

    const unbind = bindLenisToScrollTrigger(lenis);

    // Ensure ScrollTrigger positions account for final webfont metrics
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          refreshScrollTrigger();
        }
      });
    }

    return () => {
      cancelled = true;
      unbind();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion, options]);

  const scrollTo = useCallback((target, scrollOptions) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, scrollOptions);
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target });
    }
  }, []);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const getLenis = useCallback(() => lenisRef.current, []);

  const value = useMemo(
    () => ({ scrollTo, stop, start, getLenis }),
    [scrollTo, stop, start, getLenis]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
