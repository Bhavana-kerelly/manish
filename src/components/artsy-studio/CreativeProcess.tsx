import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { CREATIVE_PROCESS_STAGES } from '@data/artsyStudio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 05 of /artsy-studio: Four-stage visual workflow progression
 * ("From concept to creation.") connected by a subtle animated editorial rule
 * on desktop and collapsing to a vertical editorial sequence on mobile.
 */
export function CreativeProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const railEl = railRef.current;
      const stages = stageRefs.current.filter((el): el is HTMLElement => el !== null);
      if (!sectionEl || stages.length === 0) return;

      if (railEl) {
        gsap.fromTo(
          railEl,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.8,
            },
          }
        );
      }

      const reveal = () => {
        gsap.fromTo(
          stages,
          { opacity: 0.25, y: 26, force3D: true },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.14,
            ease: 'power3.out',
            force3D: true,
          }
        );
      };

      if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        reveal();
        return;
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 84%',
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
      id="artsy-process"
      className="artsy-process"
      aria-label="The Creative Process"
    >
      <div className="artsy-container">
        <header className="artsy-process-header">
          <div className="artsy-process-title-col">
            <p className="artsy-eyebrow">THE CREATIVE PROCESS</p>
            <h2 className="artsy-section-heading">
              From concept to <em>creation.</em>
            </h2>
          </div>

          <p className="artsy-process-supporting">
            Every strong visual begins with an idea. The process gives it form, character, and
            direction.
          </p>
        </header>

        <div className="artsy-process-rail-wrap" aria-hidden="true">
          <div className="artsy-process-rail-track" />
          <div ref={railRef} className="artsy-process-rail-fill" />
        </div>

        <div className="artsy-process-timeline">
          {CREATIVE_PROCESS_STAGES.map((stage, idx) => (
            <article
              key={stage.number}
              ref={(el) => {
                stageRefs.current[idx] = el;
              }}
              className={`artsy-process-stage artsy-process-stage--${idx + 1}`}
            >
              <div className="artsy-process-step-bar">
                <span className="artsy-process-dot" aria-hidden="true" />
                <span className="artsy-process-step-label">
                  {stage.number} — {stage.title}
                </span>
              </div>

              <div className="artsy-process-media">
                <ReplaceableImage
                  src={stage.image}
                  alt={stage.alt}
                  aspectRatio={stage.aspectRatio}
                  tone="light"
                  className="artsy-img-shell"
                  imgClassName="artsy-img"
                />
              </div>

              <p className="artsy-process-desc">{stage.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
