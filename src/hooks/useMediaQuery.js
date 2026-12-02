import { useSyncExternalStore } from 'react';
import { MEDIA_QUERIES } from '@utils/breakpoints';

function subscribeMediaQuery(query, callback) {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mql = window.matchMedia(query);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getMediaQuerySnapshot(query) {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia(query).matches;
}

/**
 * Subscribes to a CSS media query via useSyncExternalStore without extra effects.
 */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (callback) => subscribeMediaQuery(query, callback),
    () => getMediaQuerySnapshot(query),
    () => false
  );
}

/**
 * Returns true when the user prefers reduced motion.
 */
export function useReducedMotion() {
  return useMediaQuery(MEDIA_QUERIES.prefersReducedMotion);
}
