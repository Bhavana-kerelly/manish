import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { PHOTOGRAPHER_INTRO_DATA } from '@data/lilMoments';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 07 of /lil-moments: Introduces Manish Linga behind Lil Moments,
 * linking directly to /about.
 */
export function PhotographerIntroduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const visualsRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const copyEl = copyRef.current;
      const visualsEl = visualsRef.current;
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

      if (visualsEl) {
        tl.fromTo(
          visualsEl,
          { opacity: 0.3, y: 26, force3D: true },
          { opacity: 1, y: 0, duration: 0.95, force3D: true },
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
      id="lm-photographer"
      className="lm-photographer"
      aria-label="About Lil Moments by Manish Linga"
    >
      <div className="lm-container lm-photographer-grid">
        <div ref={copyRef} className="lm-photographer-copy">
          <p className="lm-eyebrow">{PHOTOGRAPHER_INTRO_DATA.brandMark}</p>
          <h2 className="lm-section-heading">
            {PHOTOGRAPHER_INTRO_DATA.headingLead}
            <em>{PHOTOGRAPHER_INTRO_DATA.headingEmphasis}</em>
          </h2>

          <div className="lm-photographer-body">
            {PHOTOGRAPHER_INTRO_DATA.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <Link to={PHOTOGRAPHER_INTRO_DATA.ctaTo} className="lm-text-link">
            <span>{PHOTOGRAPHER_INTRO_DATA.ctaLabel}</span>
            <span className="lm-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        <div ref={visualsRef} className="lm-photographer-visuals">
          <div className="lm-photographer-frame lm-photographer-frame--main">
            <ReplaceableImage
              src={PHOTOGRAPHER_INTRO_DATA.photographerImage.src}
              fallbackSrc={PHOTOGRAPHER_INTRO_DATA.photographerImage.fallbackSrc}
              alt={PHOTOGRAPHER_INTRO_DATA.photographerImage.alt}
              aspectRatio={PHOTOGRAPHER_INTRO_DATA.photographerImage.aspectRatio}
              tone="light"
              className="lm-img-shell"
              imgClassName="lm-img"
            />
          </div>

          <div className="lm-photographer-frame lm-photographer-frame--detail">
            <ReplaceableImage
              src={PHOTOGRAPHER_INTRO_DATA.detailImage.src}
              alt={PHOTOGRAPHER_INTRO_DATA.detailImage.alt}
              aspectRatio={PHOTOGRAPHER_INTRO_DATA.detailImage.aspectRatio}
              tone="light"
              className="lm-img-shell"
              imgClassName="lm-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
