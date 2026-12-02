/**
 * Responsive breakpoint definitions aligned with @theme tokens in src/styles/global.css.
 * Used by gsap.matchMedia() and JS layout helpers so mobile, tablet, desktop, and
 * large desktop compositions can behave independently.
 */
export const BREAKPOINTS = Object.freeze({
  mobile: 375,
  tablet: 768,
  desktop: 1280,
  large: 1536,
});

export const MEDIA_QUERIES = Object.freeze({
  isMobile: `(max-width: ${BREAKPOINTS.tablet - 1}px)`,
  isTablet: `(min-width: ${BREAKPOINTS.tablet}px) and (max-width: ${BREAKPOINTS.desktop - 1}px)`,
  isTabletUp: `(min-width: ${BREAKPOINTS.tablet}px)`,
  isDesktop: `(min-width: ${BREAKPOINTS.desktop}px)`,
  isLargeDesktop: `(min-width: ${BREAKPOINTS.large}px)`,
  prefersReducedMotion: '(prefers-reduced-motion: reduce)',
});
