import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { LIL_MOMENTS_CTA_DATA } from '@data/lilMoments';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 08 of /lil-moments: Warm emotional booking CTA inviting parents
 * to enquire via /contact?enquiry=lil-moments.
 */
export function LilMomentsCTA() {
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

      if (mediaEl) {
        tl.fromTo(
          mediaEl,
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05 },
          0
        );
      }

      if (copyEl) {
        tl.fromTo(
          copyEl,
          { opacity: 0.25, y: 22, force3D: true },
          { opacity: 1, y: 0, duration: 0.85, force3D: true },
          0.16
        );
      }

      if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.94) {
        tl.play();
        return;
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 90%',
        once: true,
        onEnter: () => tl.play(),
        onRefresh: () => {
          if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.94) {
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
      id="lm-booking-cta"
      className="lm-cta"
      aria-label="Book a Lil Moments Session"
    >
      <div className="lm-container lm-cta-grid">
        <div ref={copyRef} className="lm-cta-copy">
          <p className="lm-eyebrow">{LIL_MOMENTS_CTA_DATA.meta}</p>
          <h2 className="lm-cta-heading">
            {LIL_MOMENTS_CTA_DATA.headingLead}
            <em>{LIL_MOMENTS_CTA_DATA.headingEmphasis}</em>
          </h2>
          <p className="lm-cta-supporting">{LIL_MOMENTS_CTA_DATA.supporting}</p>

          <Link to={LIL_MOMENTS_CTA_DATA.ctaTo} className="lm-btn lm-btn--primary">
            <span>{LIL_MOMENTS_CTA_DATA.ctaLabel}</span>
            <span className="lm-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        <div ref={mediaRef} className="lm-cta-media">
          <ReplaceableImage
            src={LIL_MOMENTS_CTA_DATA.image.src}
            alt={LIL_MOMENTS_CTA_DATA.image.alt}
            aspectRatio={LIL_MOMENTS_CTA_DATA.image.aspectRatio}
            tone="light"
            className="lm-img-shell"
            imgClassName="lm-img"
          />
        </div>
      </div>
    </section>
  );
}
