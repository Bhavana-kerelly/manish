import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { FULL_BLEED_MOMENT } from '@data/portfolio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 05 of /work: Dramatic full-bleed photographic pause before the
 * three creative worlds section.
 */
export function FullBleedPhotography() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const mediaEl = mediaRef.current;
      const captionEl = captionRef.current;

      if (!sectionEl) return;

      if (mediaEl) {
        gsap.fromTo(
          mediaEl,
          { scale: 1.06 },
          {
            scale: 1,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (captionEl) {
        const reveal = () => {
          gsap.fromTo(
            captionEl,
            { opacity: 0.25, y: 20, force3D: true },
            { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', force3D: true }
          );
        };

        if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.9) {
          reveal();
          return;
        }

        ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top 78%',
          once: true,
          onEnter: reveal,
          onRefresh: () => {
            if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.9) {
              reveal();
            }
          },
        });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="full-bleed-moment"
      className="work-fullbleed"
      aria-label="Full-bleed editorial moment"
    >
      <div ref={mediaRef} className="work-fullbleed-media">
        <ReplaceableImage
          src={FULL_BLEED_MOMENT.src}
          fallbackSrc={FULL_BLEED_MOMENT.fallbackSrc}
          alt={FULL_BLEED_MOMENT.alt}
          tone="dark"
          className="work-img-shell"
          imgClassName="work-fullbleed-img"
        />
      </div>

      <div className="work-fullbleed-scrim" aria-hidden="true" />

      <div className="work-container work-fullbleed-overlay">
        <p ref={captionRef} className="work-fullbleed-caption">
          A different perspective. <em>Every time.</em>
        </p>
      </div>
    </section>
  );
}
