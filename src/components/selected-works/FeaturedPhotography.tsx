import { useEffect, useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { FEATURED_STORY } from '@data/portfolio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useMediaQuery, useReducedMotion } from '@hooks/useMediaQuery';
import { MEDIA_QUERIES } from '@utils/breakpoints';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 02 of /work: Immersive asymmetric featured photography composition
 * with clip-path reveals, scrubbed parallax, and desktop mouse depth.
 */
export function FeaturedPhotography() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const parallaxRefs = useRef<(HTMLDivElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const isTabletUp = useMediaQuery(MEDIA_QUERIES.isTabletUp);

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const frames = frameRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (!sectionEl || frames.length === 0) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      tl.fromTo(
        frames,
        { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.35 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.15, stagger: 0.18 },
        0
      );

      // Gentle scrub parallax across the three layered photographs
      const drifts = [-16, 20, -12];
      parallaxRefs.current.forEach((el, idx) => {
        if (!el) return;
        const yDrift = drifts[idx] ?? -14;
        gsap.fromTo(
          el,
          { y: -yDrift * 0.5 },
          {
            y: yDrift,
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
      });

      if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        tl.play();
        return;
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 86%',
        once: true,
        onEnter: () => tl.play(),
        onRefresh: () => {
          if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
            tl.play();
          }
        },
      });
    },
    [prefersReducedMotion]
  );

  // Restrained desktop/tablet cursor depth on featured frames
  useEffect(() => {
    if (prefersReducedMotion || !hasFinePointer || !isTabletUp) return undefined;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const strengths = [
      { x: 7, y: 5 },
      { x: -12, y: 9 },
      { x: 10, y: -8 },
    ];

    const movers = frameRefs.current.map((el, idx) => {
      if (!el) return null;
      const strength = strengths[idx] ?? { x: 6, y: 6 };
      return {
        strength,
        xTo: gsap.quickTo(el, 'x', { duration: 1.15, ease: 'power2.out' }),
        yTo: gsap.quickTo(el, 'y', { duration: 1.15, ease: 'power2.out' }),
      };
    });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = sectionEl.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      movers.forEach((mover) => {
        if (!mover) return;
        mover.xTo(nx * mover.strength.x);
        mover.yTo(ny * mover.strength.y);
      });
    };

    const onPointerLeave = () => {
      movers.forEach((mover) => {
        mover?.xTo(0);
        mover?.yTo(0);
      });
    };

    sectionEl.addEventListener('pointermove', onPointerMove, { passive: true });
    sectionEl.addEventListener('pointerleave', onPointerLeave);

    return () => {
      sectionEl.removeEventListener('pointermove', onPointerMove);
      sectionEl.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [prefersReducedMotion, hasFinePointer, isTabletUp]);

  return (
    <section
      ref={sectionRef}
      id="featured-photography"
      className="work-featured"
      aria-label="Featured Photography — The Art of Expression"
    >
      <div className="work-container">
        <div className="work-featured-header">
          <p className="work-eyebrow">{FEATURED_STORY.eyebrow}</p>
          <h2 className="work-section-heading">{FEATURED_STORY.title}</h2>
          <p className="work-featured-desc">{FEATURED_STORY.description}</p>
        </div>

        <div className="work-featured-composition">
          <div className="work-featured-slot work-featured-slot--main">
            <div
              ref={(el) => {
                parallaxRefs.current[0] = el;
              }}
            >
              <div
                ref={(el) => {
                  frameRefs.current[0] = el;
                }}
              >
                <ReplaceableImage
                  src={FEATURED_STORY.mainImage.src}
                  fallbackSrc={FEATURED_STORY.mainImage.fallbackSrc}
                  alt={FEATURED_STORY.mainImage.alt}
                  aspectRatio={FEATURED_STORY.mainImage.aspectRatio}
                  tone="light"
                  className="work-img-shell"
                  imgClassName="work-img"
                />
              </div>
            </div>
          </div>

          <div className="work-featured-slot work-featured-slot--overlap">
            <div
              ref={(el) => {
                parallaxRefs.current[1] = el;
              }}
            >
              <div
                ref={(el) => {
                  frameRefs.current[1] = el;
                }}
              >
                <ReplaceableImage
                  src={FEATURED_STORY.overlapImage.src}
                  fallbackSrc={FEATURED_STORY.overlapImage.fallbackSrc}
                  alt={FEATURED_STORY.overlapImage.alt}
                  aspectRatio={FEATURED_STORY.overlapImage.aspectRatio}
                  tone="light"
                  className="work-img-shell"
                  imgClassName="work-img"
                />
              </div>
            </div>
          </div>

          <div className="work-featured-slot work-featured-slot--lower">
            <div
              ref={(el) => {
                parallaxRefs.current[2] = el;
              }}
            >
              <div
                ref={(el) => {
                  frameRefs.current[2] = el;
                }}
              >
                <ReplaceableImage
                  src={FEATURED_STORY.lowerImage.src}
                  fallbackSrc={FEATURED_STORY.lowerImage.fallbackSrc}
                  alt={FEATURED_STORY.lowerImage.alt}
                  aspectRatio={FEATURED_STORY.lowerImage.aspectRatio}
                  tone="light"
                  className="work-img-shell"
                  imgClassName="work-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
