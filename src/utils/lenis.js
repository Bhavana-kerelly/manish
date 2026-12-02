import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

export const LENIS_DEFAULT_OPTIONS = Object.freeze({
  lerp: 0.09,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
  syncTouch: false,
});

/**
 * Creates a configured Lenis smooth-scroll instance.
 */
export function createLenisInstance(options = {}) {
  return new Lenis({
    ...LENIS_DEFAULT_OPTIONS,
    ...options,
  });
}

/**
 * Bridges Lenis scroll events and RAF loop with GSAP ticker + ScrollTrigger.
 * Returns a cleanup function that detaches listeners and stops ticker updates.
 */
export function bindLenisToScrollTrigger(lenis) {
  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    lenis.off('scroll', ScrollTrigger.update);
    gsap.ticker.remove(onTick);
  };
}
