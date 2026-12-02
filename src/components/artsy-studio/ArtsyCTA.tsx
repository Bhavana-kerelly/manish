import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { ARTSY_CTA_DATA } from '@data/artsyStudio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 09 of /artsy-studio: Bold deep-black & campaign imagery project enquiry CTA
 * routing cleanly to /contact?enquiry=artsy-studio.
 */
export function ArtsyCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const copyEl = copyRef.current;
      const mediaEl = mediaRef.current;
      if (!sectionEl) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      if (copyEl) {
        tl.fromTo(
          copyEl,
          { opacity: 0.25, y: 24, force3D: true },
          { opacity: 1, y: 0, duration: 0.9, force3D: true },
          0
        );
      }

      if (mediaEl) {
        tl.fromTo(
          mediaEl,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05 },
          0.16
        );
      }

      if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        tl.play();
        return;
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 86%',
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
      id="artsy-project-cta"
      className="artsy-cta"
      aria-label="Start a Project with Artsy Studio"
    >
      <div className="artsy-container artsy-cta-grid">
        <div ref={copyRef} className="artsy-cta-copy">
          <p className="artsy-eyebrow artsy-eyebrow--silver">{ARTSY_CTA_DATA.eyebrow}</p>
          <h2 className="artsy-cta-heading">
            {ARTSY_CTA_DATA.headingLead}
            <em>{ARTSY_CTA_DATA.headingEmphasis}</em>
          </h2>
          <p className="artsy-cta-supporting">{ARTSY_CTA_DATA.supporting}</p>

          <div className="artsy-cta-actions">
            <Link to={ARTSY_CTA_DATA.ctaTo} className="artsy-btn artsy-btn--light">
              <span>{ARTSY_CTA_DATA.ctaLabel}</span>
              <span className="artsy-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <span className="artsy-cta-meta">{ARTSY_CTA_DATA.meta}</span>
          </div>
        </div>

        <div ref={mediaRef} className="artsy-cta-media">
          <ReplaceableImage
            src={ARTSY_CTA_DATA.image.src}
            alt={ARTSY_CTA_DATA.image.alt}
            aspectRatio={ARTSY_CTA_DATA.image.aspectRatio}
            tone="dark"
            className="artsy-img-shell"
            imgClassName="artsy-img"
          />
        </div>
      </div>
    </section>
  );
}
