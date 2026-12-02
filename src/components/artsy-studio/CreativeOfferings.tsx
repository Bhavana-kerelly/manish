import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { CREATIVE_OFFERINGS, type ArtsyCategory } from '@data/artsyStudio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

interface CreativeOfferingsProps {
  activeCategory: ArtsyCategory;
  onSelectOffering: (category: Exclude<ArtsyCategory, 'all'>, route: string) => void;
}

/**
 * Section 03 of /artsy-studio: Three bespoke editorial offerings with distinct
 * architectural layouts (Editorial beside vertical plate, full-bleed Campaigns with overlay,
 * dual-plate Lookbooks with caption below).
 */
export function CreativeOfferings({
  activeCategory,
  onSelectOffering,
}: CreativeOfferingsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const blockRefs = useRef<(HTMLElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const blocks = blockRefs.current.filter((el): el is HTMLElement => el !== null);
      if (blocks.length === 0) return;

      blocks.forEach((block) => {
        const reveal = () => {
          gsap.fromTo(
            block,
            { opacity: 0.3, y: 34, force3D: true },
            { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', force3D: true }
          );
        };

        if (block.getBoundingClientRect().top <= window.innerHeight * 0.92) {
          reveal();
          return;
        }

        ScrollTrigger.create({
          trigger: block,
          start: 'top 85%',
          once: true,
          onEnter: reveal,
          onRefresh: () => {
            if (block.getBoundingClientRect().top <= window.innerHeight * 0.92) {
              reveal();
            }
          },
        });
      });
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="artsy-offerings"
      className="artsy-offerings"
      aria-label="What We Create"
    >
      <div className="artsy-container">
        <header className="artsy-offerings-header">
          <p className="artsy-eyebrow artsy-eyebrow--silver">WHAT WE CREATE</p>
          <h2 className="artsy-section-heading artsy-section-heading--light">
            Three distinct <em>visual worlds.</em>
          </h2>
        </header>

        <div className="artsy-offerings-list">
          {CREATIVE_OFFERINGS.map((item, idx) => {
            const isSelected = activeCategory === item.id;
            return (
              <article
                key={item.id}
                ref={(el) => {
                  blockRefs.current[idx] = el;
                }}
                className={`artsy-offering artsy-offering--${item.layoutVariant} ${
                  isSelected ? 'is-selected' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectOffering(item.id, item.route)}
                  className="artsy-offering-trigger"
                  aria-label={`${item.title} — ${item.description}`}
                >
                  {item.layoutVariant === 'editorial' ? (
                    <div className="artsy-offering-editorial-grid">
                      <div className="artsy-offering-media artsy-offering-media--vertical">
                        <ReplaceableImage
                          src={item.primaryImage.src}
                          alt={item.primaryImage.alt}
                          aspectRatio={item.primaryImage.aspectRatio}
                          tone="dark"
                          className="artsy-img-shell"
                          imgClassName="artsy-img"
                        />
                      </div>

                      <div className="artsy-offering-copy artsy-offering-copy--beside">
                        <span className="artsy-offering-kicker">
                          {item.number} · {item.label}
                        </span>
                        <h3 className="artsy-offering-title">{item.title}</h3>
                        <p className="artsy-offering-desc">{item.description}</p>
                        <span className="artsy-offering-cta">
                          <span>{item.ctaLabel}</span>
                          <span className="artsy-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </span>
                      </div>
                    </div>
                  ) : null}

                  {item.layoutVariant === 'campaign' ? (
                    <div className="artsy-offering-campaign-wrap">
                      <div className="artsy-offering-media artsy-offering-media--wide">
                        <ReplaceableImage
                          src={item.primaryImage.src}
                          alt={item.primaryImage.alt}
                          aspectRatio={item.primaryImage.aspectRatio}
                          tone="dark"
                          className="artsy-img-shell"
                          imgClassName="artsy-img"
                        />
                        <div className="artsy-offering-scrim" aria-hidden="true" />
                      </div>

                      <div className="artsy-offering-copy artsy-offering-copy--overlay">
                        <span className="artsy-offering-kicker">
                          {item.number} · {item.label}
                        </span>
                        <h3 className="artsy-offering-title">{item.title}</h3>
                        <p className="artsy-offering-desc">{item.description}</p>
                        <span className="artsy-offering-cta">
                          <span>{item.ctaLabel}</span>
                          <span className="artsy-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </span>
                      </div>
                    </div>
                  ) : null}

                  {item.layoutVariant === 'lookbook' ? (
                    <div className="artsy-offering-lookbook-wrap">
                      <div className="artsy-offering-lookbook-plates">
                        <div className="artsy-offering-media artsy-offering-media--lb-left">
                          <ReplaceableImage
                            src={item.primaryImage.src}
                            alt={item.primaryImage.alt}
                            aspectRatio={item.primaryImage.aspectRatio}
                            tone="dark"
                            className="artsy-img-shell"
                            imgClassName="artsy-img"
                          />
                        </div>
                        {item.secondaryImage ? (
                          <div className="artsy-offering-media artsy-offering-media--lb-right">
                            <ReplaceableImage
                              src={item.secondaryImage.src}
                              alt={item.secondaryImage.alt}
                              aspectRatio={item.secondaryImage.aspectRatio}
                              tone="dark"
                              className="artsy-img-shell"
                              imgClassName="artsy-img"
                            />
                          </div>
                        ) : null}
                      </div>

                      <div className="artsy-offering-copy artsy-offering-copy--below">
                        <div className="artsy-offering-copy-left">
                          <span className="artsy-offering-kicker">
                            {item.number} · {item.label}
                          </span>
                          <h3 className="artsy-offering-title">{item.title}</h3>
                        </div>
                        <div className="artsy-offering-copy-right">
                          <p className="artsy-offering-desc">{item.description}</p>
                          <span className="artsy-offering-cta">
                            <span>{item.ctaLabel}</span>
                            <span className="artsy-arrow" aria-hidden="true">
                              ↗
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
