import { useCallback, useEffect, useRef } from 'react';
import { useGsapContext } from '@hooks/useGsapContext';
import { useMediaQuery, useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { MEDIA_QUERIES } from '@utils/breakpoints';
import { gsap } from '@utils/gsap';
import {
  EditorialHeading,
  type EditorialHeadingHandle,
} from './through-my-lens/EditorialHeading';
import {
  OrbitalLines,
  type OrbitalLinesHandle,
} from './through-my-lens/OrbitalLines';
import {
  PortfolioImage,
  type PortfolioImageHandle,
} from './through-my-lens/PortfolioImage';
import { COLLAGE_PHOTOS } from './through-my-lens/throughMyLensData';
import './through-my-lens/through-my-lens.css';

/**
 * Third section of the homepage: "Through my lens."
 * Matches the reference editorial collage band with oversized backdrop lettering,
 * orbital SVG lines, 3D-layered prints, and restrained mouse depth.
 * Keeps all content immediately visible (no ScrollTrigger opacity: 0 traps).
 */
export function ThroughMyLensSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgWordRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<EditorialHeadingHandle>(null);
  const orbitalRef = useRef<OrbitalLinesHandle>(null);
  const photoRefs = useRef<(PortfolioImageHandle | null)[]>([]);

  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const isTabletUp = useMediaQuery(MEDIA_QUERIES.isTabletUp);

  const handleViewPortfolio = useCallback(() => {
    const targetEl = document.querySelector('#the-frame');
    if (targetEl) {
      scrollTo(targetEl);
    }
  }, [scrollTo]);

  // Apply rest rotations immediately and subtle non-blocking scroll/ambient motion
  useGsapContext(
    sectionRef,
    () => {
      COLLAGE_PHOTOS.forEach((item, idx) => {
        const card = photoRefs.current[idx]?.getCard();
        if (card) {
          gsap.set(card, { rotateZ: item.restRotateZ, force3D: true });
        }
      });

      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const bgWordEl = bgWordRef.current;
      const heading = headingRef.current;
      const orbital = orbitalRef.current;

      if (!sectionEl || !heading || !orbital) return;

      const headingLines = heading.getHeadingLines();
      const descEl = heading.getDescription();
      const ctaEl = heading.getCta();
      const orbitPaths = orbital.getPaths();
      const orbitNodes = orbital.getNodes();

      // Subtle scrubbed depth parallax as user scrolls past (never hides content at opacity: 0)
      if (bgWordEl) {
        gsap.fromTo(
          bgWordEl,
          { y: 18, scale: 1.03 },
          {
            y: -18,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (headingLines.length > 0) {
        gsap.from(headingLines, {
          y: 16,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 90%',
            once: true,
          },
        });
      }

      if (descEl || ctaEl) {
        gsap.from([descEl, ctaEl].filter(Boolean), {
          y: 12,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 88%',
            once: true,
          },
        });
      }

      // Subtle scrubbed vertical depth separation across the four photographic prints
      COLLAGE_PHOTOS.forEach((item, index) => {
        const card = photoRefs.current[index]?.getCard();
        if (!card) return;
        const driftY = index === 0 ? -12 : index % 2 === 0 ? -18 : 14;
        gsap.fromTo(
          card,
          { y: -driftY * 0.5, rotateZ: item.restRotateZ + (index === 0 ? 1 : -1) },
          {
            y: driftY,
            rotateZ: item.restRotateZ,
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

      // Gentle ambient orbital glow & node drift
      if (orbitPaths.length > 0) {
        gsap.to(orbitPaths, {
          opacity: 0.42,
          duration: 4.5,
          stagger: 0.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }

      if (orbitNodes.length > 0) {
        gsap.to(orbitNodes, {
          x: 6,
          y: -4,
          opacity: 0.45,
          duration: 4.2,
          stagger: { each: 0.6, repeat: -1, yoyo: true },
          ease: 'sine.inOut',
        });
      }
    },
    [prefersReducedMotion]
  );

  // Restrained desktop/tablet mouse-responsive 3D parallax
  useEffect(() => {
    if (prefersReducedMotion || !hasFinePointer || !isTabletUp) return undefined;

    const sectionEl = sectionRef.current;
    const orbital = orbitalRef.current;
    if (!sectionEl || !orbital) return undefined;

    const orbitContainer = orbital.getContainer();
    const orbitX = orbitContainer
      ? gsap.quickTo(orbitContainer, 'x', { duration: 1.3, ease: 'power2.out' })
      : null;
    const orbitY = orbitContainer
      ? gsap.quickTo(orbitContainer, 'y', { duration: 1.3, ease: 'power2.out' })
      : null;

    const movers = COLLAGE_PHOTOS.map((item, idx) => {
      const wrapper = photoRefs.current[idx]?.getParallaxWrapper();
      if (!wrapper) return null;
      return {
        strength: item.parallaxStrength,
        xTo: gsap.quickTo(wrapper, 'x', { duration: 1.05, ease: 'power2.out' }),
        yTo: gsap.quickTo(wrapper, 'y', { duration: 1.05, ease: 'power2.out' }),
        rotYTo: gsap.quickTo(wrapper, 'rotateY', { duration: 1.1, ease: 'power2.out' }),
      };
    });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = sectionEl.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      orbitX?.(-nx * 5);
      orbitY?.(-ny * 4);

      movers.forEach((mover, idx) => {
        if (!mover) return;
        mover.xTo(nx * mover.strength.x);
        mover.yTo(ny * mover.strength.y);
        mover.rotYTo(nx * (idx === 0 ? 1.4 : 2.2));
      });
    };

    const onPointerLeave = () => {
      orbitX?.(0);
      orbitY?.(0);
      movers.forEach((mover) => {
        mover?.xTo(0);
        mover?.yTo(0);
        mover?.rotYTo(0);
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
      id="through-my-lens"
      className="tml-section"
      aria-label="Through my lens — Editorial photography collage"
    >
      <div ref={bgWordRef} className="tml-bg-word" aria-hidden="true">
        <span>THROUGH</span>
        <span>MY LENS</span>
      </div>

      <OrbitalLines ref={orbitalRef} />

      <EditorialHeading ref={headingRef} onViewPortfolio={handleViewPortfolio} />

      <div className="tml-collage-stage">
        <div className="tml-print-fold" aria-hidden="true" />
        {COLLAGE_PHOTOS.map((photo, index) => (
          <PortfolioImage
            key={photo.id}
            ref={(handle) => {
              photoRefs.current[index] = handle;
            }}
            item={photo}
          />
        ))}
      </div>
    </section>
  );
}
