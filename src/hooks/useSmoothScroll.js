import { createContext, useContext } from 'react';

export const SmoothScrollContext = createContext(null);

/**
 * Access the active Lenis controller (`scrollTo`, `stop`, `start`, `getLenis`)
 * without subscribing to scroll-frame React state updates.
 */
export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    throw new Error('useSmoothScroll must be used within SmoothScroll');
  }
  return context;
}
