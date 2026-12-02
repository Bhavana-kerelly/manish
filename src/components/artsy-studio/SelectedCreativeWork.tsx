import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import {
  ARTSY_CATEGORIES,
  SELECTED_CREATIVE_WORK,
  type ArtsyCategory,
} from '@data/artsyStudio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { ROUTES } from '@utils/routes';
import { gsap, ScrollTrigger } from '@utils/gsap';

interface SelectedCreativeWorkProps {
  activeCategory: ArtsyCategory;
  onSelectCategory: (category: ArtsyCategory) => void;
}

/**
 * Section 04 of /artsy-studio: Large-scale asymmetric creative exhibition gallery
 * ("Images with intention.") with category filtering, clip-path/parallax reveals,
 * and keyboard/touch lightbox modal.
 */
export function SelectedCreativeWork({
  activeCategory,
  onSelectCategory,
}: SelectedCreativeWorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const touchStartXRef = useRef<number | null>(null);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const { stop, start } = useSmoothScroll();

  const visibleFrames = useMemo(() => {
    if (activeCategory === 'all') return SELECTED_CREATIVE_WORK;
    return SELECTED_CREATIVE_WORK.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeFrame = lightboxIndex !== null ? visibleFrames[lightboxIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleFrames.length === 0) return null;
      return (prev - 1 + visibleFrames.length) % visibleFrames.length;
    });
  }, [visibleFrames.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleFrames.length === 0) return null;
      return (prev + 1) % visibleFrames.length;
    });
  }, [visibleFrames.length]);

  useEffect(() => {
    if (lightboxIndex === null) {
      start();
      return undefined;
    }

    stop();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowLeft') {
        goPrev();
      } else if (event.key === 'ArrowRight') {
        goNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      start();
    };
  }, [lightboxIndex, goPrev, goNext, stop, start]);

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const items = itemRefs.current.filter((el): el is HTMLElement => el !== null);
      if (items.length === 0) return;

      items.forEach((el, idx) => {
        const frame = visibleFrames[idx];
        const revealEl = el.querySelector('.artsy-gal-media');

        if (revealEl) {
          gsap.fromTo(
            revealEl,
            { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 1.0,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }

        if (frame?.parallaxSpeed && window.innerWidth >= 768) {
          gsap.to(el, {
            y: frame.parallaxSpeed,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          });
        }
      });

      ScrollTrigger.refresh();
    },
    [prefersReducedMotion, visibleFrames]
  );

  return (
    <section
      ref={sectionRef}
      id="artsy-selected-work"
      className="artsy-gallery"
      aria-label="Selected Creative Work"
    >
      <div className="artsy-container">
        <header className="artsy-gallery-header">
          <div className="artsy-gallery-heading-col">
            <p className="artsy-eyebrow">SELECTED CREATIVE WORK</p>
            <h2 className="artsy-section-heading">
              Images with <em>intention.</em>
            </h2>
            <p className="artsy-gallery-supporting">
              A selection of creative work shaped by fashion, people, and visual ideas.
            </p>
          </div>

          <div
            className="artsy-gallery-filters"
            role="group"
            aria-label="Filter creative work by discipline"
          >
            {ARTSY_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null);
                    onSelectCategory(cat.id);
                  }}
                  aria-pressed={active}
                  className={`artsy-filter-btn ${active ? 'is-active' : ''}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </header>

        <div className="artsy-gallery-editorial">
          {visibleFrames.map((frame, index) => (
            <article
              key={frame.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`artsy-gal-item artsy-gal-item--${frame.alignment} artsy-gal-item--pos-${
                (index % 6) + 1
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="artsy-gal-trigger"
                aria-label={`Open ${frame.title} — ${frame.metaCode}`}
              >
                <div className="artsy-gal-media">
                  <ReplaceableImage
                    src={frame.src}
                    alt={frame.alt}
                    aspectRatio={frame.aspectRatio}
                    tone="light"
                    className="artsy-img-shell"
                    imgClassName="artsy-img"
                  />
                </div>
                <div className="artsy-gal-meta-row">
                  <span className="artsy-gal-code">{frame.metaCode}</span>
                  <span className="artsy-gal-title">{frame.title}</span>
                </div>
              </button>
            </article>
          ))}
        </div>

        <div className="artsy-gallery-footer">
          <div className="artsy-gallery-archive-note">
            <span className="artsy-eyebrow">MANISH LINGA PORTFOLIO ARCHIVE</span>
            <p>
              Explore personal fashion &amp; portrait commissions separately from Artsy Studio
              commercial productions.
            </p>
          </div>
          <Link to={ROUTES.WORK} className="artsy-text-link">
            <span>VIEW ALL PROJECTS</span>
            <span className="artsy-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </div>

      {activeFrame ? (
        <div
          className="artsy-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          onClick={() => setLightboxIndex(null)}
          onTouchStart={(event) => {
            touchStartXRef.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartXRef.current === null) return;
            const deltaX = (event.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
            touchStartXRef.current = null;
            if (Math.abs(deltaX) > 45) {
              if (deltaX > 0) goPrev();
              else goNext();
            }
          }}
        >
          <div className="artsy-lightbox-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="artsy-lightbox-bar">
              <span className="artsy-lightbox-count">
                {String((lightboxIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                {String(visibleFrames.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="artsy-lightbox-close"
                aria-label="Close gallery lightbox"
              >
                CLOSE ✕
              </button>
            </div>

            <div className="artsy-lightbox-stage">
              <button
                type="button"
                onClick={goPrev}
                className="artsy-lightbox-nav"
                aria-label="Previous work"
              >
                ←
              </button>

              <div className="artsy-lightbox-media">
                <ReplaceableImage
                  key={activeFrame.src}
                  src={activeFrame.src}
                  alt={activeFrame.alt}
                  aspectRatio={activeFrame.aspectRatio}
                  tone="dark"
                  className="artsy-lightbox-img-shell"
                  imgClassName="artsy-lightbox-img"
                />
              </div>

              <button
                type="button"
                onClick={goNext}
                className="artsy-lightbox-nav"
                aria-label="Next work"
              >
                →
              </button>
            </div>

            <div className="artsy-lightbox-caption">
              <h3 className="artsy-lightbox-title">{activeFrame.title}</h3>
              <span className="artsy-lightbox-cat">{activeFrame.metaCode}</span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
