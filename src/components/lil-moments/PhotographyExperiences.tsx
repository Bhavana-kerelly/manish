import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { PHOTOGRAPHY_EXPERIENCES, type LilMomentsCategory } from '@data/lilMoments';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

interface PhotographyExperiencesProps {
  activeCategory: LilMomentsCategory;
  onSelectExperience: (category: Exclude<LilMomentsCategory, 'all'>, route: string) => void;
}

/**
 * Section 03 of /lil-moments: Asymmetric showcases for Maternity, Newborn,
 * Toddler, and Lifestyle & Family experiences.
 */
export function PhotographyExperiences({
  activeCategory,
  onSelectExperience,
}: PhotographyExperiencesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const items = itemRefs.current.filter((el): el is HTMLElement => el !== null);
      if (!sectionEl || items.length === 0) return;

      const reveal = () => {
        gsap.fromTo(
          items,
          { opacity: 0.3, y: 28, force3D: true },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.14, ease: 'power3.out', force3D: true }
        );
      };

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
      id="lm-experiences"
      className="lm-experiences"
      aria-label="Photography Experiences"
    >
      <div className="lm-container">
        <header className="lm-experiences-header">
          <p className="lm-eyebrow">PHOTOGRAPHY EXPERIENCES</p>
          <h2 className="lm-section-heading">
            Four tender <em>chapters.</em>
          </h2>
        </header>

        <div className="lm-experiences-grid">
          {PHOTOGRAPHY_EXPERIENCES.map((exp, index) => {
            const isSelected = activeCategory === exp.id;
            return (
              <article
                key={exp.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={`lm-exp-item lm-exp-item--${exp.id} ${
                  isSelected ? 'is-selected' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectExperience(exp.id, exp.route)}
                  className="lm-exp-trigger"
                  aria-label={`${exp.title} — ${exp.description}`}
                >
                  <div className="lm-exp-media">
                    <ReplaceableImage
                      src={exp.image}
                      alt={exp.alt}
                      aspectRatio={exp.aspectRatio}
                      tone="light"
                      className="lm-img-shell"
                      imgClassName="lm-img"
                    />
                  </div>

                  <div className="lm-exp-copy">
                    <span className="lm-exp-label">
                      {exp.number} · {exp.label}
                    </span>
                    <h3 className="lm-exp-title">{exp.title}</h3>
                    <p className="lm-exp-desc">{exp.description}</p>
                    <span className="lm-exp-cta">
                      <span>{exp.ctaLabel}</span>
                      <span className="lm-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
