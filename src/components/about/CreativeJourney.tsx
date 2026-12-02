import { useRef } from 'react';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';
import { CREATIVE_JOURNEY_DATA } from './aboutData';
import { ReplaceableImage } from './ReplaceableImage';

/**
 * Section 04 of /about: Dark espresso (#29211C) storytelling composition with
 * varied-dimension frames (01 — THE VISION, 02 — THE PROCESS, 03 — THE FRAME).
 */
export function CreativeJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const curveRef = useRef<SVGPathElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const trackEl = trackRef.current;
      const curveEl = curveRef.current;
      const items = itemRefs.current.filter((el): el is HTMLElement => el !== null);

      if (!sectionEl) return;

      if (curveEl) {
        const len = curveEl.getTotalLength();
        gsap.set(curveEl, { strokeDasharray: len, strokeDashoffset: len });
      }

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      if (curveEl) {
        tl.to(curveEl, { strokeDashoffset: 0, duration: 1.25, ease: 'power2.inOut' }, 0);
      }

      if (items.length > 0) {
        tl.fromTo(
          items,
          { opacity: 0, y: 28, force3D: true },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.16, force3D: true },
          0.1
        );
      }

      if (trackEl) {
        gsap.fromTo(
          trackEl,
          { xPercent: 1.5 },
          {
            xPercent: -2.5,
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
      id="about-journey"
      className="about-journey"
      aria-label="A Creative Journey"
    >
      <div className="about-container">
        <div className="about-journey-header">
          <div>
            <p className="about-eyebrow about-eyebrow--champagne">
              {CREATIVE_JOURNEY_DATA.eyebrow}
            </p>
            <h2 className="about-section-heading about-section-heading--ivory">
              <span className="block">{CREATIVE_JOURNEY_DATA.headingLead}</span>
              <span className="block">
                <em>{CREATIVE_JOURNEY_DATA.headingEmphasis}</em>
              </span>
            </h2>
          </div>

          <p className="about-journey-supporting">{CREATIVE_JOURNEY_DATA.supporting}</p>
        </div>

        <div className="about-journey-stage">
          <svg
            className="about-journey-svg"
            viewBox="0 0 1200 320"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={curveRef}
              d="M 40 215 C 320 65, 760 280, 1160 110"
              stroke="rgba(182, 155, 126, 0.35)"
              strokeWidth="0.9"
            />
          </svg>

          <div ref={trackRef} className="about-journey-row">
            {CREATIVE_JOURNEY_DATA.frames.map((frame, index) => (
              <figure
                key={frame.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={`about-journey-item about-journey-item--${frame.id}`}
              >
                <ReplaceableImage
                  src={frame.image}
                  fallbackSrc={frame.fallbackImage}
                  alt={frame.alt}
                  aspectRatio={frame.aspectRatio}
                  tone="dark"
                  className="about-journey-img-shell"
                />
                <figcaption className="about-journey-caption">{frame.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
