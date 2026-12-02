import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import {
  LIL_MOMENTS_CATEGORIES,
  LIL_MOMENTS_GALLERY,
  type LilMomentsCategory,
} from '@data/lilMoments';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap, ScrollTrigger } from '@utils/gsap';

interface LittleMomentsGalleryProps {
  activeCategory: LilMomentsCategory;
  onSelectCategory: (category: LilMomentsCategory) => void;
}

/**
 * Section 04 of /lil-moments: Irregular fine-art gallery ("A little world of love.")
 * with working category filtering and next/previous/keyboard/touch lightbox.
 */
export function LittleMomentsGallery({
  activeCategory,
  onSelectCategory,
}: LittleMomentsGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const touchStartXRef = useRef<number | null>(null);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const { stop, start } = useSmoothScroll();

  const visibleFrames = useMemo(() => {
    if (activeCategory === 'all') return LIL_MOMENTS_GALLERY;
    return LIL_MOMENTS_GALLERY.filter((item) => item.category === activeCategory);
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
        const yFrom = idx % 2 === 0 ? 28 : 20;
        gsap.fromTo(
          el,
          { opacity: 0.35, y: yFrom, scale: 0.97, force3D: true },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    },
    [prefersReducedMotion, activeCategory]
  );

  return (
    <section
      ref={sectionRef}
      id="lm-gallery"
      className="lm-gallery"
      aria-label="A little world of love — Lil Moments Gallery"
    >
      <div className="lm-container">
        <header className="lm-gallery-header">
          <div>
            <h2 className="lm-section-heading">
              A little world of <em>love.</em>
            </h2>
            <p className="lm-gallery-supporting">
              Every photograph holds a feeling. Every feeling deserves a place to stay.
            </p>
          </div>

          <div className="lm-gallery-filters" role="group" aria-label="Filter gallery">
            {LIL_MOMENTS_CATEGORIES.map((cat) => {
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
                  className={`lm-filter-btn ${active ? 'is-active' : ''}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </header>

        <div className="lm-gallery-masonry">
          {visibleFrames.map((frame, index) => (
            <article
              key={frame.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`lm-gal-item lm-gal-item--${frame.layoutVariant} lm-gal-item--pos-${
                (index % 7) + 1
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="lm-gal-trigger"
                aria-label={`Open ${frame.title} — ${frame.categoryLabel}`}
              >
                <div className="lm-gal-media">
                  <ReplaceableImage
                    src={frame.src}
                    alt={frame.alt}
                    aspectRatio={frame.aspectRatio}
                    tone="light"
                    className="lm-img-shell"
                    imgClassName="lm-img"
                  />
                </div>
                <div className="lm-gal-hover-meta">
                  <span>{frame.title}</span>
                  <span>{frame.categoryLabel}</span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox with Prev/Next, Keyboard, and Touch Swipe */}
      {activeFrame ? (
        <div
          className="lm-lightbox"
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
          <div className="lm-lightbox-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="lm-lightbox-bar">
              <span className="lm-lightbox-count">
                {String((lightboxIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                {String(visibleFrames.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="lm-lightbox-close"
                aria-label="Close gallery viewer"
              >
                CLOSE ✕
              </button>
            </div>

            <div className="lm-lightbox-stage">
              <button
                type="button"
                onClick={goPrev}
                className="lm-lightbox-nav"
                aria-label="Previous photograph"
              >
                ←
              </button>

              <div className="lm-lightbox-media">
                <ReplaceableImage
                  src={activeFrame.src}
                  alt={activeFrame.alt}
                  aspectRatio={activeFrame.aspectRatio}
                  tone="light"
                  className="lm-lightbox-img-shell"
                  imgClassName="lm-lightbox-img"
                />
              </div>

              <button
                type="button"
                onClick={goNext}
                className="lm-lightbox-nav"
                aria-label="Next photograph"
              >
                →
              </button>
            </div>

            <div className="lm-lightbox-caption">
              <h3 className="lm-lightbox-title">{activeFrame.title}</h3>
              <span className="lm-lightbox-cat">{activeFrame.categoryLabel}</span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
