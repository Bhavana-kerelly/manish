import { useCallback, useRef, useState } from 'react';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap } from '@utils/gsap';
import { SHOWCASE_BANDS, type ShowcaseBandItem } from './worldsShowcaseData';
import './worlds-showcase.css';

interface ShowcaseBandProps {
  band: ShowcaseBandItem;
  onExplore: (targetSectionId: string) => void;
  setMediaRef: (el: HTMLDivElement | null) => void;
  setContentRef: (el: HTMLDivElement | null) => void;
}

function ShowcaseBand({ band, onExplore, setMediaRef, setContentRef }: ShowcaseBandProps) {
  const candidates = [band.image, ...band.fallbackImages];
  const [srcIndex, setSrcIndex] = useState(0);
  const currentSrc = srcIndex < candidates.length ? candidates[srcIndex] : null;

  const handleError = () => {
    setSrcIndex((prev) => prev + 1);
  };

  return (
    <article
      id={band.id}
      className={`showcase-band showcase-band--${band.id}`}
      aria-label={`${band.eyebrow} — ${band.titleLines.map((l) => `${l.lead}${l.emphasis ?? ''}`).join(' ')}`}
    >
      <div className="showcase-band-media">
        <div ref={setMediaRef} className="showcase-band-img-wrap">
          {currentSrc ? (
            <img
              src={currentSrc}
              alt={band.alt}
              className="showcase-band-img"
              loading="lazy"
              decoding="async"
              onError={handleError}
            />
          ) : (
            <div className="showcase-band-matte" aria-hidden="true" />
          )}
        </div>
        <div className="showcase-band-blend" aria-hidden="true" />
      </div>

      <div ref={setContentRef} className="showcase-band-content">
        <p className="showcase-band-eyebrow">{band.eyebrow}</p>

        <h2 className="showcase-band-title">
          {band.titleLines.map((line, index) => (
            <span key={index} className="showcase-band-title-line">
              {line.lead}
              {line.emphasis ? <em>{line.emphasis}</em> : null}
            </span>
          ))}
        </h2>

        <button
          type="button"
          onClick={() => onExplore(band.targetSectionId)}
          className="showcase-band-cta"
        >
          <span>{band.ctaLabel}</span>
          <span className="showcase-band-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </article>
  );
}

/**
 * Dual split editorial showcase immediately following THE EYE:
 * Lil Moments (image left, copy right) and Artsy Studio (copy left, image right),
 * connected by a subtle sweeping SVG orbital arc.
 */
export function CreativeWorldsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const orbitPathRef = useRef<SVGPathElement>(null);

  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  const handleExplore = useCallback(
    (targetSectionId: string) => {
      const targetEl = document.querySelector(targetSectionId);
      if (targetEl) {
        scrollTo(targetEl);
      }
    },
    [scrollTo]
  );

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      // Non-blocking gentle vertical depth & subtle scale on scroll (content remains visible)
      mediaRefs.current.forEach((mediaEl) => {
        if (!mediaEl) return;
        gsap.fromTo(
          mediaEl,
          { scale: 1.05, yPercent: -3 },
          {
            scale: 1,
            yPercent: 3,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: mediaEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      contentRefs.current.forEach((contentEl) => {
        if (!contentEl) return;
        gsap.from(contentEl, {
          y: 22,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: contentEl,
            start: 'top 88%',
            once: true,
          },
        });
      });

      if (orbitPathRef.current) {
        gsap.to(orbitPathRef.current, {
          opacity: 0.42,
          duration: 4.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="worlds-showcase"
      className="worlds-showcase"
      aria-label="Lil Moments and Artsy Studio"
    >
      <div className="worlds-showcase-orbit" aria-hidden="true">
        <svg
          className="worlds-showcase-orbit-svg"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            ref={orbitPathRef}
            d="M 1030 -20 C 1220 260, 1080 560, 620 920"
            stroke="rgba(255, 250, 244, 0.72)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {SHOWCASE_BANDS.map((band, index) => (
        <ShowcaseBand
          key={band.id}
          band={band}
          onExplore={handleExplore}
          setMediaRef={(el) => {
            mediaRefs.current[index] = el;
          }}
          setContentRef={(el) => {
            contentRefs.current[index] = el;
          }}
        />
      ))}
    </section>
  );
}
