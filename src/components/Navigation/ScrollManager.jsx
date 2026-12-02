import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { refreshScrollTrigger } from '@utils/gsap';

/**
 * Resets scroll position and refreshes GSAP ScrollTrigger on route transitions.
 */
export function ScrollManager() {
  const { pathname } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    scrollTo(0, { immediate: true });
    refreshScrollTrigger();
  }, [pathname, scrollTo]);

  return null;
}
