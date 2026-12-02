import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { LIL_MOMENTS_PHILOSOPHY } from '@data/lilMoments';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 02 of /lil-moments: Emotional philosophy spread on warm ivory (#F8F5EF).
 */
export function LilMomentsPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paraRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const mediaRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const headingEl = headingRef.current;
      const paras = paraRefs.current.filter((el): el is HTMLParagraphElement => el !== null);
      const mediaEl = mediaRef.current;
      if (!sectionEl) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      if (headingEl) {
        tl.fromTo(
          headingEl,
          { opacity: 0.2, y: 26, force3D: true },
          { opacity: 1, y: 0, duration: 0.95, force3D: true },
          0
        );
      }

      if (paras.length > 0) {
        tl.fromTo(
          paras,
          { opacity: 0.2, y: 20, force3D: true },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.14, force3D: true },
          0.18
        );
      }

      if (mediaEl) {
        tl.fromTo(
          mediaEl,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05 },
          0.25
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
      id="lm-philosophy"
      className="lm-philosophy"
      aria-label="Lil Moments Philosophy"
    >
      <div className="lm-container lm-philosophy-grid">
        <div className="lm-philosophy-left">
          <p className="lm-eyebrow">OUR PHILOSOPHY</p>
          <h2 ref={headingRef} className="lm-philosophy-heading">
            {LIL_MOMENTS_PHILOSOPHY.headingStart}
            <em>{LIL_MOMENTS_PHILOSOPHY.headingEmphasis}</em>
            {LIL_MOMENTS_PHILOSOPHY.headingEnd}
          </h2>
        </div>

        <div className="lm-philosophy-right">
          <div className="lm-philosophy-copy">
            {LIL_MOMENTS_PHILOSOPHY.paragraphs.map((text, idx) => (
              <p
                key={idx}
                ref={(el) => {
                  paraRefs.current[idx] = el;
                }}
              >
                {text}
              </p>
            ))}
          </div>

          <div ref={mediaRef} className="lm-philosophy-media">
            <ReplaceableImage
              src={LIL_MOMENTS_PHILOSOPHY.image.src}
              alt={LIL_MOMENTS_PHILOSOPHY.image.alt}
              aspectRatio={LIL_MOMENTS_PHILOSOPHY.image.aspectRatio}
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
