import { useRef, useState } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { CREATIVE_AUDIENCES } from '@data/artsyStudio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 07 of /artsy-studio: Editorial typographic collaborator directory
 * ("For those creating something different.") with interactive image preview on hover/focus.
 */
export function CreativeAudience() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const prefersReducedMotion = useReducedMotion();
  const activeCollaborator = CREATIVE_AUDIENCES[activeIndex] ?? CREATIVE_AUDIENCES[0];

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const rows = rowRefs.current.filter((el): el is HTMLButtonElement => el !== null);
      if (!sectionEl || rows.length === 0) return;

      const reveal = () => {
        gsap.fromTo(
          rows,
          { opacity: 0.25, y: 18, force3D: true },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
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
      id="artsy-audience"
      className="artsy-audience"
      aria-label="Who We Create For"
    >
      <div className="artsy-container">
        <header className="artsy-audience-header">
          <p className="artsy-eyebrow">WHO WE CREATE FOR</p>
          <h2 className="artsy-section-heading">
            For those creating something <em>different.</em>
          </h2>
          <p className="artsy-audience-supporting">
            We welcome creative collaborations with people and brands who value thoughtful imagery,
            strong visual identity, and a distinctive point of view.
          </p>
        </header>

        <div className="artsy-audience-layout">
          <div className="artsy-audience-list" role="list" aria-label="Creative collaborators">
            {CREATIVE_AUDIENCES.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  type="button"
                  role="listitem"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`artsy-audience-row ${isSelected ? 'is-active' : ''}`}
                  aria-pressed={isSelected}
                >
                  <div className="artsy-audience-row-main">
                    <span className="artsy-audience-num">{item.number}</span>
                    <span className="artsy-audience-name">{item.label}</span>
                  </div>
                  <span className="artsy-audience-desc">{item.descriptor}</span>
                </button>
              );
            })}
          </div>

          <aside className="artsy-audience-preview" aria-live="polite">
            <div className="artsy-audience-preview-frame">
              <ReplaceableImage
                key={activeCollaborator.previewImage}
                src={activeCollaborator.previewImage}
                alt={activeCollaborator.previewAlt}
                aspectRatio="4 / 5"
                tone="light"
                className="artsy-img-shell"
                imgClassName="artsy-img"
              />
            </div>
            <div className="artsy-audience-preview-meta">
              <span>{activeCollaborator.number} / COLLABORATOR FOCUS</span>
              <strong>{activeCollaborator.label}</strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
