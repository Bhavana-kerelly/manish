import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { ARTSY_HERO_DATA } from '@data/artsyStudio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap } from '@utils/gsap';

/**
 * Section 01 of /artsy-studio: Architectural, art-directed fashion hero
 * integrating expressive serif display typography into an overlapping campaign layout.
 */
export function ArtsyHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const dominantWrapRef = useRef<HTMLDivElement>(null);
  const overlapWrapRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const supportingRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const dominantEl = dominantWrapRef.current;
      const overlapEl = overlapWrapRef.current;
      const eyebrowEl = eyebrowRef.current;
      const titleLines = titleLinesRef.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );
      const supportingEl = supportingRef.current;
      const actionsEl = actionsRef.current;
      const metaEl = metaRef.current;

      if (!sectionEl) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (dominantEl) {
        tl.fromTo(
          dominantEl,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.35 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.25 },
          0
        );
      }

      if (overlapEl) {
        tl.fromTo(
          overlapEl,
          { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.3 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05 },
          0.3
        );
      }

      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
          { opacity: 0, y: 12, force3D: true },
          { opacity: 1, y: 0, duration: 0.65, force3D: true },
          0.1
        );
      }

      if (titleLines.length > 0) {
        tl.fromTo(
          titleLines,
          { yPercent: 108, opacity: 0, force3D: true },
          { yPercent: 0, opacity: 1, duration: 0.92, stagger: 0.14, force3D: true },
          0.22
        );
      }

      if (supportingEl) {
        tl.fromTo(
          supportingEl,
          { opacity: 0, y: 16, force3D: true },
          { opacity: 1, y: 0, duration: 0.78, force3D: true },
          0.5
        );
      }

      if (actionsEl) {
        tl.fromTo(
          actionsEl,
          { opacity: 0, y: 14, force3D: true },
          { opacity: 1, y: 0, duration: 0.72, force3D: true },
          0.62
        );
      }

      if (metaEl) {
        tl.fromTo(
          metaEl,
          { opacity: 0 },
          { opacity: 1, duration: 0.75 },
          0.74
        );
      }

      if (overlapEl) {
        gsap.to(overlapEl, {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.15,
          },
        });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="artsy-hero"
      className="artsy-hero"
      aria-label="Artsy Studio Hyderabad"
    >
      <div className="artsy-container artsy-hero-inner">
        <div ref={eyebrowRef} className="artsy-hero-top">
          <p className="artsy-eyebrow">{ARTSY_HERO_DATA.eyebrow}</p>
          <span className="artsy-hero-issue" aria-hidden="true">
            ISSUE 01 — VISUAL PRODUCTION
          </span>
        </div>

        {/* Art-directed layered campaign composition */}
        <div className="artsy-hero-stage">
          <div className="artsy-hero-headline-block">
            <h1 className="artsy-hero-heading">
              <span className="artsy-line-mask">
                <span
                  ref={(el) => {
                    titleLinesRef.current[0] = el;
                  }}
                  className="artsy-line"
                >
                  {ARTSY_HERO_DATA.titleLineOne}
                </span>
              </span>
              <span className="artsy-line-mask">
                <span
                  ref={(el) => {
                    titleLinesRef.current[1] = el;
                  }}
                  className="artsy-line"
                >
                  <em>{ARTSY_HERO_DATA.titleLineTwo}</em>
                </span>
              </span>
            </h1>
          </div>

          <div className="artsy-hero-media-field">
            <div ref={dominantWrapRef} className="artsy-hero-dominant">
              <span className="artsy-edge-label">{ARTSY_HERO_DATA.dominantImage.indexLabel}</span>
              <ReplaceableImage
                src={ARTSY_HERO_DATA.dominantImage.src}
                alt={ARTSY_HERO_DATA.dominantImage.alt}
                aspectRatio={ARTSY_HERO_DATA.dominantImage.aspectRatio}
                priority
                tone="light"
                className="artsy-img-shell"
                imgClassName="artsy-img"
              />
            </div>

            <div ref={overlapWrapRef} className="artsy-hero-overlap">
              <span className="artsy-edge-label">
                {ARTSY_HERO_DATA.overlappingImage.indexLabel}
              </span>
              <ReplaceableImage
                src={ARTSY_HERO_DATA.overlappingImage.src}
                alt={ARTSY_HERO_DATA.overlappingImage.alt}
                aspectRatio={ARTSY_HERO_DATA.overlappingImage.aspectRatio}
                priority
                tone="light"
                className="artsy-img-shell"
                imgClassName="artsy-img"
              />
            </div>
          </div>

          <div className="artsy-hero-footer-copy">
            <p ref={supportingRef} className="artsy-hero-supporting">
              {ARTSY_HERO_DATA.supporting}
            </p>

            <div ref={actionsRef} className="artsy-hero-actions">
              <button
                type="button"
                onClick={() => scrollTo('#artsy-selected-work')}
                className="artsy-btn artsy-btn--dark"
              >
                <span>{ARTSY_HERO_DATA.primaryCta}</span>
                <span className="artsy-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>

              <Link
                to={ARTSY_HERO_DATA.bookingRoute}
                className="artsy-btn artsy-btn--outline-dark"
              >
                <span>{ARTSY_HERO_DATA.secondaryCta}</span>
              </Link>
            </div>
          </div>
        </div>

        <div ref={metaRef} className="artsy-hero-meta">
          <span>{ARTSY_HERO_DATA.bottomLeft}</span>
          <span>{ARTSY_HERO_DATA.bottomRight}</span>
        </div>
      </div>
    </section>
  );
}
