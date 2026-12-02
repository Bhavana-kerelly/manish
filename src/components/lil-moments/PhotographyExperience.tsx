import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { EXPERIENCE_STAGES } from '@data/lilMoments';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 05 of /lil-moments: Three-stage horizontal editorial storytelling
 * explaining how a Lil Moments session feels.
 */
export function PhotographyExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const trackEl = trackRef.current;
      const stages = stageRefs.current.filter((el): el is HTMLElement => el !== null);
      if (!sectionEl) return;

      const reveal = () => {
        if (stages.length > 0) {
          gsap.fromTo(
            stages,
            { opacity: 0.3, y: 26, force3D: true },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.16, ease: 'power3.out', force3D: true }
          );
        }
      };

      if (trackEl) {
        gsap.fromTo(
          trackEl,
          { xPercent: 1.5 },
          {
            xPercent: -2.2,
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
        reveal();
        return;
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 86%',
        once: true,
        onEnter: reveal,
        onRefresh: () => {
          if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
            reveal();
          }
        },
      });
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="lm-experience-process"
      className="lm-process"
      aria-label="The Experience"
    >
      <div className="lm-container">
        <header className="lm-process-header">
          <p className="lm-eyebrow">THE EXPERIENCE</p>
          <h2 className="lm-section-heading">
            More than a photoshoot. <em>A memory to keep.</em>
          </h2>
          <p className="lm-process-supporting">
            A relaxed, thoughtful experience designed around you and your little one.
          </p>
        </header>

        <div ref={trackRef} className="lm-process-stages">
          {EXPERIENCE_STAGES.map((stage, index) => (
            <article
              key={stage.number}
              ref={(el) => {
                stageRefs.current[index] = el;
              }}
              className={`lm-process-stage lm-process-stage--${index + 1}`}
            >
              <div className="lm-process-media">
                <ReplaceableImage
                  src={stage.image}
                  alt={stage.alt}
                  aspectRatio={stage.aspectRatio}
                  tone="light"
                  className="lm-img-shell"
                  imgClassName="lm-img"
                />
              </div>

              <div className="lm-process-copy">
                <span className="lm-process-step">
                  {stage.number} — {stage.title}
                </span>
                <p className="lm-process-desc">{stage.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
