import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { LIL_MOMENTS_HERO } from '@data/lilMoments';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap } from '@utils/gsap';

/**
 * Section 01 of /lil-moments: Soft, intimate asymmetric hero opening
 * on warm ivory (#F8F5EF) and champagne (#EAE0D3).
 */
export function LilMomentsHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mainFrameRef = useRef<HTMLDivElement>(null);
  const overlapFrameRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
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
      const mainFrameEl = mainFrameRef.current;
      const overlapFrameEl = overlapFrameRef.current;
      const eyebrowEl = eyebrowRef.current;
      const titleLines = titleLinesRef.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );
      const supportingEl = supportingRef.current;
      const actionsEl = actionsRef.current;
      const metaEl = metaRef.current;

      if (!sectionEl) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (mainFrameEl) {
        tl.fromTo(
          mainFrameEl,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.2 },
          0
        );
      }

      if (overlapFrameEl) {
        tl.fromTo(
          overlapFrameEl,
          { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.35 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05 },
          0.25
        );
      }

      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
          { opacity: 0, y: 14, force3D: true },
          { opacity: 1, y: 0, duration: 0.7, force3D: true },
          0.1
        );
      }

      if (titleLines.length > 0) {
        tl.fromTo(
          titleLines,
          { yPercent: 105, opacity: 0, force3D: true },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.14, force3D: true },
          0.22
        );
      }

      if (supportingEl) {
        tl.fromTo(
          supportingEl,
          { opacity: 0, y: 16, force3D: true },
          { opacity: 1, y: 0, duration: 0.8, force3D: true },
          0.5
        );
      }

      if (actionsEl) {
        tl.fromTo(
          actionsEl,
          { opacity: 0, y: 16, force3D: true },
          { opacity: 1, y: 0, duration: 0.75, force3D: true },
          0.65
        );
      }

      if (metaEl) {
        tl.fromTo(
          metaEl,
          { opacity: 0, y: 10, force3D: true },
          { opacity: 1, y: 0, duration: 0.7, force3D: true },
          0.8
        );
      }

      // Gentle scroll parallax on hero frames
      if (mainFrameEl) {
        gsap.to(mainFrameEl, {
          yPercent: -5,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (overlapFrameEl) {
        gsap.to(overlapFrameEl, {
          yPercent: 7,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="lm-hero"
      className="lm-hero"
      aria-label="Lil Moments by Manish Linga"
    >
      <div className="lm-container lm-hero-grid">
        <div className="lm-hero-copy">
          <p ref={eyebrowRef} className="lm-eyebrow">
            {LIL_MOMENTS_HERO.eyebrow}
          </p>

          <h1 className="lm-hero-heading">
            <span className="lm-line-mask">
              <span
                ref={(el) => {
                  titleLinesRef.current[0] = el;
                }}
                className="lm-line"
              >
                {LIL_MOMENTS_HERO.titleLead}
              </span>
            </span>
            <span className="lm-line-mask">
              <span
                ref={(el) => {
                  titleLinesRef.current[1] = el;
                }}
                className="lm-line"
              >
                <em>{LIL_MOMENTS_HERO.titleEmphasis}</em>
              </span>
            </span>
          </h1>

          <p ref={supportingRef} className="lm-hero-supporting">
            {LIL_MOMENTS_HERO.supporting}
          </p>

          <div ref={actionsRef} className="lm-hero-actions">
            <button
              type="button"
              onClick={() => scrollTo('#lm-experiences')}
              className="lm-btn lm-btn--primary"
            >
              <span>{LIL_MOMENTS_HERO.primaryCta}</span>
              <span className="lm-arrow" aria-hidden="true">
                ↗
              </span>
            </button>

            <Link to={LIL_MOMENTS_HERO.bookingRoute} className="lm-btn lm-btn--outline">
              <span>{LIL_MOMENTS_HERO.secondaryCta}</span>
            </Link>
          </div>
        </div>

        <div className="lm-hero-visuals">
          <span className="lm-hero-hairline" aria-hidden="true" />
          <div ref={mainFrameRef} className="lm-hero-frame lm-hero-frame--main">
            <ReplaceableImage
              src={LIL_MOMENTS_HERO.mainImage.src}
              alt={LIL_MOMENTS_HERO.mainImage.alt}
              aspectRatio={LIL_MOMENTS_HERO.mainImage.aspectRatio}
              priority
              tone="light"
              className="lm-img-shell"
              imgClassName="lm-img"
            />
          </div>

          <div ref={overlapFrameRef} className="lm-hero-frame lm-hero-frame--overlap">
            <ReplaceableImage
              src={LIL_MOMENTS_HERO.overlapImage.src}
              alt={LIL_MOMENTS_HERO.overlapImage.alt}
              aspectRatio={LIL_MOMENTS_HERO.overlapImage.aspectRatio}
              priority
              tone="light"
              className="lm-img-shell"
              imgClassName="lm-img"
            />
          </div>
        </div>
      </div>

      <div ref={metaRef} className="lm-container lm-hero-meta">
        <span>{LIL_MOMENTS_HERO.metaLeft}</span>
        <span>{LIL_MOMENTS_HERO.metaRight}</span>
      </div>
    </section>
  );
}
