import { useImperativeHandle, useRef, type Ref } from 'react';

export interface HeroTypographyHandle {
  getEyebrow: () => HTMLElement | null;
  getHeadingLines: () => HTMLElement[];
  getDivider: () => HTMLElement | null;
  getLocation: () => HTMLElement | null;
  getScrollIndicator: () => HTMLElement | null;
}

interface HeroTypographyProps {
  onScrollExplore?: () => void;
  ref?: Ref<HeroTypographyHandle>;
}

/**
 * Left-side editorial typography, location mark, and vertical scroll indicator
 * for the Immersive Photography Hero.
 */
export function HeroTypography({ onScrollExplore, ref }: HeroTypographyProps) {
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dividerRef = useRef<HTMLSpanElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLButtonElement>(null);

  useImperativeHandle(ref, () => ({
    getEyebrow: () => eyebrowRef.current,
    getHeadingLines: () => lineRefs.current.filter((el): el is HTMLSpanElement => el !== null),
    getDivider: () => dividerRef.current,
    getLocation: () => locationRef.current,
    getScrollIndicator: () => scrollIndicatorRef.current,
  }));

  return (
    <>
      <div className="immersive-hero-copy">
        <p ref={eyebrowRef} className="immersive-hero-eyebrow">
          <span className="immersive-hero-eyebrow-dot" aria-hidden="true" />
          PHOTOGRAPHER · CREATIVE FOUNDER
        </p>

        <h2 className="immersive-hero-heading">
          <span className="immersive-hero-line-mask">
            <span
              ref={(el) => {
                lineRefs.current[0] = el;
              }}
              className="immersive-hero-line"
            >
              Stories told
            </span>
          </span>
          <span className="immersive-hero-line-mask">
            <span
              ref={(el) => {
                lineRefs.current[1] = el;
              }}
              className="immersive-hero-line"
            >
              through
            </span>
          </span>
          <span className="immersive-hero-line-mask">
            <span
              ref={(el) => {
                lineRefs.current[2] = el;
              }}
              className="immersive-hero-line"
            >
              the <em>art of seeing.</em>
            </span>
          </span>
        </h2>

        <span ref={dividerRef} className="immersive-hero-rule" aria-hidden="true" />

        <div ref={locationRef} className="immersive-hero-location">
          <svg
            className="immersive-hero-pin"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="8" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.1" />
            <path
              d="M8 14s4.5-4.1 4.5-7.5a4.5 4.5 0 1 0-9 0C3.5 9.9 8 14 8 14Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
          </svg>
          <span>HYDERABAD, INDIA</span>
        </div>
      </div>

      <button
        ref={scrollIndicatorRef}
        type="button"
        onClick={onScrollExplore}
        className="immersive-hero-scroll-cue"
        aria-label="Scroll to explore The Frame"
      >
        <span className="immersive-hero-scroll-arrow" aria-hidden="true">
          ↓
        </span>
        <span className="immersive-hero-scroll-text">SCROLL TO EXPLORE</span>
        <span className="immersive-hero-scroll-stem" aria-hidden="true" />
        <span className="immersive-hero-scroll-node" aria-hidden="true" />
      </button>
    </>
  );
}
