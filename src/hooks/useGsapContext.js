import { useEffect } from 'react';
import { gsap } from '@utils/gsap';

/**
 * Scopes GSAP animations and ScrollTriggers to a container ref with automatic
 * revert() cleanup on unmount or dependency changes.
 *
 * Pass `matchMedia: true` when setting up responsive compositions via gsap.matchMedia().
 */
export function useGsapContext(scopeRef, setupFn, deps = [], options = {}) {
  const { enabled = true, useMatchMedia = false } = options;

  useEffect(() => {
    if (!enabled || !scopeRef?.current || typeof setupFn !== 'function') {
      return undefined;
    }

    if (useMatchMedia) {
      const mm = gsap.matchMedia();
      const context = gsap.context(() => {
        setupFn(mm, gsap);
      }, scopeRef);

      return () => {
        mm.revert();
        context.revert();
      };
    }

    const context = gsap.context((self) => {
      setupFn(self, gsap);
    }, scopeRef);

    return () => {
      context.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, useMatchMedia, ...deps]);
}
