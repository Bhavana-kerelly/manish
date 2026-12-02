import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { STUDIO_MANISH_CONNECTION } from '@data/artsyStudio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 08 of /artsy-studio: Connecting Artsy Studio Hyderabad back to
 * founder/creative director Manish Linga without inventing studio history or claims.
 */
export function StudioIntroductionToManish() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const mediaEl = mediaRef.current;
      const copyEl = copyRef.current;
      if (!sectionEl) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      if (mediaEl) {
        tl.fromTo(
          mediaEl,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05 },
          0
        );
      }

      if (copyEl) {
        tl.fromTo(
          copyEl,
          { opacity: 0.25, y: 24, force3D: true },
          { opacity: 1, y: 0, duration: 0.9, force3D: true },
          0.16
        );
      }

      if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        tl.play();
        return;
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 85%',
        once: true,
        onEnter: () => tl.play(),
        onRefresh: () => {
          if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
            tl.play();
          }
        },
      });
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="artsy-manish-connection"
      className="artsy-manish"
      aria-label="The Creative Connection"
    >
      <div className="artsy-container artsy-manish-grid">
        <div ref={mediaRef} className="artsy-manish-media">
          <ReplaceableImage
            src={STUDIO_MANISH_CONNECTION.image.src}
            fallbackSrc={STUDIO_MANISH_CONNECTION.image.fallbackSrc}
            alt={STUDIO_MANISH_CONNECTION.image.alt}
            aspectRatio={STUDIO_MANISH_CONNECTION.image.aspectRatio}
            tone="light"
            className="artsy-img-shell"
            imgClassName="artsy-img"
          />
        </div>

        <div ref={copyRef} className="artsy-manish-copy">
          <p className="artsy-eyebrow">{STUDIO_MANISH_CONNECTION.eyebrow}</p>
          <h2 className="artsy-manish-heading">
            {STUDIO_MANISH_CONNECTION.headingStart}
            <em>{STUDIO_MANISH_CONNECTION.headingEmphasis}</em>
          </h2>
          <p className="artsy-manish-supporting">{STUDIO_MANISH_CONNECTION.supporting}</p>

          <Link to={STUDIO_MANISH_CONNECTION.ctaTo} className="artsy-text-link">
            <span>{STUDIO_MANISH_CONNECTION.ctaLabel}</span>
            <span className="artsy-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
