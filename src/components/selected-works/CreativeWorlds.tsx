import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { CREATIVE_IDENTITIES } from '@data/portfolio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 06 of /work: Horizontal editorial showcase of the three
 * connected creative identities with distinct visual personalities.
 */
export function CreativeWorlds() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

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
          { opacity: 0.3, y: 24, force3D: true },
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
      id="work-creative-worlds"
      className="work-worlds"
      aria-label="Explore the Creative World"
    >
      <div className="work-container">
        <header className="work-worlds-header">
          <p className="work-eyebrow">CREATIVE IDENTITIES</p>
          <h2 className="work-section-heading">
            Three distinct <em>worlds.</em>
          </h2>
        </header>

        <div className="work-worlds-row">
          {CREATIVE_IDENTITIES.map((world, index) => (
            <article
              key={world.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`work-world-card work-world-card--${world.tone}`}
            >
              <div className="work-world-media">
                <ReplaceableImage
                  src={world.image}
                  fallbackSrc={world.fallbackImage}
                  alt={world.alt}
                  aspectRatio={world.tone === 'warm' ? '4 / 5' : '3 / 4'}
                  tone={world.tone === 'studio' ? 'dark' : 'light'}
                  className="work-img-shell"
                  imgClassName="work-img"
                />
              </div>

              <div className="work-world-copy">
                <h3 className="work-world-name">{world.name}</h3>
                <p className="work-world-desc">{world.description}</p>

                {world.targetSectionId ? (
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.querySelector(world.targetSectionId!);
                      if (el) scrollTo(el);
                    }}
                    className="work-world-link"
                  >
                    <span>{world.ctaLabel}</span>
                    <span className="work-world-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                ) : (
                  <a
                    href={world.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-world-link"
                  >
                    <span>{world.ctaLabel}</span>
                    <span className="work-world-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
