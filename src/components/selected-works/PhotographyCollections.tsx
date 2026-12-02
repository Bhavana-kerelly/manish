import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { COLLECTION_OVERVIEWS, type PortfolioCategory } from '@data/portfolio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

interface PhotographyCollectionsProps {
  activeCategory: PortfolioCategory;
  onSelectCategory: (category: PortfolioCategory) => void;
}

/**
 * Section 03 of /work: Asymmetric editorial category showcases connecting
 * directly to the interactive filter state in EditorialArchive.
 */
export function PhotographyCollections({
  activeCategory,
  onSelectCategory,
}: PhotographyCollectionsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const cards = cardRefs.current.filter((el): el is HTMLButtonElement => el !== null);
      if (!sectionEl || cards.length === 0) return;

      const reveal = () => {
        gsap.fromTo(
          cards,
          { opacity: 0.35, y: 28, force3D: true },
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
      id="photography-collections"
      className="work-collections"
      aria-label="Photography Collections"
    >
      <div className="work-container">
        <div className="work-collections-header">
          <p className="work-eyebrow">COLLECTIONS</p>
          <h2 className="work-section-heading">
            Four ways of <em>seeing.</em>
          </h2>
        </div>

        <div className="work-collections-layout">
          {COLLECTION_OVERVIEWS.map((col, index) => {
            const isSelected = activeCategory === col.id;
            return (
              <button
                key={col.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                type="button"
                onClick={() => onSelectCategory(col.id)}
                className={`work-collection-item work-collection-item--${col.id} ${
                  isSelected ? 'is-selected' : ''
                }`}
                aria-label={`${col.number} — ${col.title}: ${col.tagline}. Explore collection`}
              >
                <div className="work-collection-media">
                  <ReplaceableImage
                    src={col.image}
                    fallbackSrc={col.fallbackImage}
                    alt={col.alt}
                    aspectRatio={col.aspectRatio}
                    tone="light"
                    className="work-img-shell"
                    imgClassName="work-img"
                  />
                </div>

                <div className="work-collection-meta">
                  <span className="work-collection-title">
                    {col.number} — {col.title}
                  </span>
                  <span className="work-collection-tagline">{col.tagline}</span>
                  <span className="work-collection-cta">
                    <span>EXPLORE COLLECTION</span>
                    <span className="work-collection-arrow" aria-hidden="true">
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
