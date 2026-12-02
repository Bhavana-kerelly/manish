import { useEffect, useRef } from 'react';
import { useGsapContext } from '@hooks/useGsapContext';
import { useMediaQuery, useReducedMotion } from '@hooks/useMediaQuery';
import { MEDIA_QUERIES } from '@utils/breakpoints';
import { gsap, ScrollTrigger } from '@utils/gsap';
import { BEHIND_SCENES_DATA } from './aboutData';
import { ReplaceableImage } from './ReplaceableImage';

const PARALLAX_SPEEDS = [
  { x: 8, y: 6 },
  { x: -13, y: 10 },
  { x: 14, y: -8 },
  { x: -10, y: -11 },
  { x: 11, y: 7 },
];

/**
 * Section 06 of /about: Asymmetrical 5-frame Behind The Scenes collage (#F2E8DC)
 * with fine SVG orbital curves and restrained desktop mouse parallax.
 */
export function BehindTheScenes() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const orbitPathRef = useRef<SVGPathElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const isTabletUp = useMediaQuery(MEDIA_QUERIES.isTabletUp);

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const frames = frameRefs.current.filter((el): el is HTMLDivElement => el !== null);
      const orbitEl = orbitPathRef.current;

      if (!sectionEl) return;

      if (orbitEl) {
        const len = orbitEl.getTotalLength();
        gsap.set(orbitEl, { strokeDasharray: len, strokeDashoffset: len });
      }

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      if (orbitEl) {
        tl.to(orbitEl, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 0);
      }

      if (frames.length > 0) {
        tl.fromTo(
          frames,
          { opacity: 0.25, y: 24, scale: 0.96, force3D: true },
          { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.12, force3D: true },
          0.1
        );
      }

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

  // Restrained desktop/tablet mouse parallax at distinct speeds per print
  useEffect(() => {
    if (prefersReducedMotion || !hasFinePointer || !isTabletUp) return undefined;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const movers = frameRefs.current.map((el, idx) => {
      if (!el) return null;
      const speed = PARALLAX_SPEEDS[idx] ?? { x: 8, y: 6 };
      return {
        speed,
        xTo: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power2.out' }),
        yTo: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power2.out' }),
      };
    });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = sectionEl.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      movers.forEach((mover) => {
        if (!mover) return;
        mover.xTo(nx * mover.speed.x);
        mover.yTo(ny * mover.speed.y);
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
      id="about-bts"
      className="about-bts"
      aria-label="Behind the Scenes"
    >
      <div className="about-container">
        <div className="about-bts-header">
          <div>
            <p className="about-eyebrow about-eyebrow--dark">{BEHIND_SCENES_DATA.eyebrow}</p>
            <h2 className="about-section-heading">
              <span className="block">{BEHIND_SCENES_DATA.headingLead}</span>
              <span className="block">
                <em>{BEHIND_SCENES_DATA.headingEmphasis}</em>
              </span>
            </h2>
          </div>

          <p className="about-bts-statement">{BEHIND_SCENES_DATA.statement}</p>
        </div>

        <div className="about-bts-collage">
          <svg
            className="about-bts-orbit"
            viewBox="0 0 1200 620"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              ref={orbitPathRef}
              d="M -30 460 C 290 120, 860 540, 1240 165"
              stroke="rgba(182, 155, 126, 0.52)"
              strokeWidth="0.9"
            />
          </svg>

          {BEHIND_SCENES_DATA.images.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                frameRefs.current[index] = el;
              }}
              className={`about-bts-item about-bts-item--${item.id}`}
            >
              <ReplaceableImage
                src={item.src}
                alt={item.alt}
                aspectRatio={item.aspectRatio}
                tone="light"
                className="about-bts-img-shell"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
