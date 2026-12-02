import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { CREATIVE_IDENTITIES, type CreativeIdentityId } from '@data/contactConfig';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

interface CreativeWorldSelectorProps {
  selectedIdentity: CreativeIdentityId;
  onSelectIdentity: (id: CreativeIdentityId) => void;
}

/**
 * Section 02 of /contact: Interactive three-brand enquiry selector ("What brings you here?")
 * allowing visitors to select Manish Linga, Lil Moments, or Artsy Studio before filling the form.
 */
export function CreativeWorldSelector({
  selectedIdentity,
  onSelectIdentity,
}: CreativeWorldSelectorProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const panels = panelRefs.current.filter((el): el is HTMLButtonElement => el !== null);
      if (!sectionEl || panels.length === 0) return;

      const reveal = () => {
        gsap.fromTo(
          panels,
          { opacity: 0.35, y: 26, force3D: true },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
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
      id="contact-worlds"
      className="ct-worlds"
      aria-label="Choose your creative world"
    >
      <div className="ct-container">
        <div className="ct-progress" aria-label="Enquiry progress">
          <span className="ct-progress-step is-current">01 — CHOOSE YOUR EXPERIENCE</span>
          <span className="ct-progress-divider" aria-hidden="true" />
          <span className="ct-progress-step">02 — SHARE YOUR DETAILS</span>
        </div>

        <header className="ct-worlds-header">
          <h2 className="ct-section-heading">
            What brings you <em>here?</em>
          </h2>
          <p className="ct-section-supporting">
            Choose the experience that best matches what you have in mind.
          </p>
        </header>

        <div className="ct-worlds-grid" role="group" aria-label="Creative identities">
          {CREATIVE_IDENTITIES.map((item, idx) => {
            const isSelected = selectedIdentity === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  panelRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => onSelectIdentity(item.id)}
                aria-pressed={isSelected}
                className={`ct-world-panel ${isSelected ? 'is-selected' : ''}`}
              >
                <div className="ct-world-top">
                  <span className="ct-world-number">{item.number}</span>
                  <span className="ct-world-state">
                    {isSelected ? '✓ SELECTED' : 'SELECT'}
                  </span>
                </div>

                <div className="ct-world-media">
                  <ReplaceableImage
                    src={item.image}
                    fallbackSrc={item.fallbackSrc}
                    alt={item.alt}
                    aspectRatio={item.aspectRatio}
                    tone="light"
                    className="ct-img-shell"
                    imgClassName="ct-img"
                  />
                </div>

                <div className="ct-world-copy">
                  <span className="ct-world-category">{item.categoryLabel}</span>
                  <h3 className="ct-world-title">{item.title}</h3>
                  <p className="ct-world-desc">{item.description}</p>
                  <span className="ct-world-cta">
                    <span>{item.selectionLabel}</span>
                    <span className="ct-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
