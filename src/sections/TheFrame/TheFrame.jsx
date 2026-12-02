import { useRef } from 'react';
import { FrameImage } from '@components/FrameImage/FrameImage';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap } from '@utils/gsap';
import { FRAME_SEQUENCE } from './frameData';
import './the-frame.css';

/**
 * THE FRAME — Scroll-controlled horizontal photographic film installation.
 * Vertical scroll drives a 3D-perspective horizontal film strip through all 7
 * Manish fashion & portrait frames before settling into silence and darkness.
 */
export function TheFrame() {
  const sectionRef = useRef(null);
  const backdropRef = useRef(null);
  const headingRef = useRef(null);
  const planeRef = useRef(null);
  const trackRef = useRef(null);
  const stripRef = useRef(null);
  const railsRef = useRef([]);
  const cellRefs = useRef([]);
  const figureRefs = useRef([]);
  const metaDockRef = useRef(null);
  const metaRefs = useRef([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const backdropEl = backdropRef.current;
      const headingEl = headingRef.current;
      const planeEl = planeRef.current;
      const trackEl = trackRef.current;
      const stripEl = stripRef.current;
      const rails = railsRef.current.filter(Boolean);
      const cells = cellRefs.current.filter(Boolean);
      const figures = figureRefs.current.filter(Boolean);
      const metaDockEl = metaDockRef.current;
      const metas = metaRefs.current.filter(Boolean);

      if (!sectionEl || !trackEl || !stripEl || cells.length === 0) return;

      // 1. Gradual cinematic transition after Hero sticky runway completes into Section 2
      const heroRunwayEl = document.querySelector('.hero-runway');
      const heroEl = heroRunwayEl ?? document.querySelector('.hero-stage');
      if (heroEl) {
        const heroImg = heroEl.querySelector('.hero-photo-img');
        const heroCaption = heroEl.querySelector('.hero-caption');

        const heroExitTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroEl,
            start: heroRunwayEl ? 'bottom bottom' : 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });

        if (heroImg) {
          heroExitTl.fromTo(
            heroImg,
            {
              scale: 1,
              yPercent: 0,
              filter: 'contrast(1.03) saturate(0.92) sepia(0.05) brightness(0.96)',
            },
            {
              scale: 1.07,
              yPercent: -7,
              filter: 'contrast(1.06) saturate(0.85) sepia(0.06) brightness(0.2)',
              ease: 'none',
            },
            0
          );
        }

        if (heroCaption) {
          heroExitTl.to(heroCaption, { y: -24, filter: 'brightness(0.25)', ease: 'none' }, 0);
        }
      }

      // 2. Pre-sticky arrival: THE FRAME and opening film edge rise smoothly as section enters
      const preEntryTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 82%',
          end: 'top top',
          scrub: 0.75,
        },
      });

      if (headingEl) {
        preEntryTl.fromTo(headingEl, { y: 36, opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out' }, 0);
      }

      if (planeEl) {
        preEntryTl.fromTo(planeEl, { y: 24, opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out' }, 0.08);
      }

      if (metaDockEl) {
        preEntryTl.fromTo(metaDockEl, { y: 12, opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out' }, 0.14);
      }

      // Cache cell centers & viewport width on init/refresh so onUpdate has zero layout reads
      let cachedVpWidth = window.innerWidth;
      let cellCenters = [];
      let finalCenterTravel = 0;

      const measureTrack = () => {
        cachedVpWidth = window.innerWidth;
        cellCenters = cells.map((cell) => cell.offsetLeft + cell.offsetWidth / 2);
        const lastCenter = cellCenters[cellCenters.length - 1] ?? 0;
        finalCenterTravel = Math.max(0, lastCenter - cachedVpWidth * 0.5);
      };

      measureTrack();

      // Initialize active HUD state (01 / 07)
      let activeIndex = 0;
      metas.forEach((metaEl, idx) => {
        gsap.set(metaEl, { opacity: idx === 0 ? 1 : 0, y: idx === 0 ? 0 : 10 });
      });

      const switchActiveMeta = (nextIndex) => {
        if (nextIndex === activeIndex) return;
        const prevEl = metas[activeIndex];
        const nextEl = metas[nextIndex];
        const dir = nextIndex > activeIndex ? 1 : -1;
        activeIndex = nextIndex;

        if (prevEl) {
          gsap.to(prevEl, {
            opacity: 0,
            y: -10 * dir,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }

        if (nextEl) {
          gsap.fromTo(
            nextEl,
            { opacity: 0, y: 10 * dir },
            {
              opacity: 1,
              y: 0,
              duration: 0.42,
              ease: 'power2.out',
              overwrite: 'auto',
            }
          );
        }
      };

      // 3. Main vertical-to-horizontal film scrub across the sticky 100dvh viewport
      const finalCell = cells[cells.length - 1];
      const finalFigure = figures[figures.length - 1];

      const filmTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
          onRefresh: measureTrack,
          onUpdate: (self) => {
            const progress = self.progress;
            const trackX = Number(gsap.getProperty(trackEl, 'x')) || 0;
            const vpCenter = cachedVpWidth * 0.5;
            const focusRadius = Math.max(cachedVpWidth * 0.52, 260);

            let closestIdx = 0;
            let closestDist = Infinity;

            for (let i = 0; i < cells.length; i += 1) {
              const figEl = figures[i];
              const cellEl = cells[i];
              const centerOnScreen = (cellCenters[i] ?? 0) + trackX;
              const signedOffset = centerOnScreen - vpCenter;
              const absDist = Math.abs(signedOffset);

              if (absDist < closestDist) {
                closestDist = absDist;
                closestIdx = i;
              }

              // Let the dedicated final-hold phase control frame 07 once centered
              if (i === cells.length - 1 && progress >= 0.76) {
                continue;
              }

              if (figEl) {
                const norm = Math.min(1, absDist / focusRadius);
                const isIncoming = signedOffset > 0;
                // Enter: scale 0.92 / opacity 0.55 -> Center: 1 / 1 -> Leave: 0.96 / 0.65
                const targetScale = isIncoming ? 1 - 0.08 * norm : 1 - 0.04 * norm;
                const targetOpacity = isIncoming ? 1 - 0.45 * norm : 1 - 0.35 * norm;

                gsap.set(figEl, {
                  scale: targetScale,
                  opacity: targetOpacity,
                  force3D: true,
                });
              }

              if (cellEl) {
                const signedNorm = Math.max(-1, Math.min(1, signedOffset / focusRadius));
                gsap.set(cellEl, {
                  rotateY: signedNorm * -1.8,
                  z: -Math.abs(signedNorm) * 18,
                  force3D: true,
                });
              }
            }

            switchActiveMeta(closestIdx);
          },
        },
      });

      // Segment A (0 -> 0.78): Scroll vertically -> horizontal film glides left from 01 to 07
      filmTl.to(
        trackEl,
        {
          x: () => -finalCenterTravel,
          duration: 0.78,
          ease: 'none',
          force3D: true,
        },
        0
      );

      // Intro typography recedes cleanly into darkness as the film takes over
      if (headingEl) {
        filmTl.fromTo(
          headingEl,
          { x: 0, y: 0, opacity: 1 },
          {
            x: -48,
            y: -16,
            opacity: 0,
            duration: 0.14,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          0.02
        );
      }

      // Subtle atmospheric backdrop & physical film-plane perspective tilt
      if (backdropEl) {
        filmTl.fromTo(
          backdropEl,
          { xPercent: 2, yPercent: 1 },
          { xPercent: -6, yPercent: -3, duration: 1, ease: 'none' },
          0
        );
      }

      if (planeEl) {
        filmTl
          .fromTo(
            planeEl,
            { rotateY: -1.4, rotateX: 0.7, opacity: 1 },
            { rotateY: 0.8, rotateX: 0, duration: 0.54, ease: 'sine.inOut', immediateRender: false },
            0
          )
          .to(
            planeEl,
            { rotateY: 0, rotateX: 0, duration: 0.24, ease: 'power2.out' },
            0.54
          );
      }

      // Segment B (0.78 -> 1.0): Frame 07 (B&W) slows down, grows slightly, UI fades while image holds until unpin
      filmTl.to(
        trackEl,
        {
          x: () => -(finalCenterTravel + 24),
          duration: 0.22,
          ease: 'power1.out',
          force3D: true,
        },
        0.78
      );

      if (finalFigure) {
        filmTl.fromTo(
          finalFigure,
          { scale: 1, opacity: 1 },
          {
            scale: 1.055,
            opacity: 1,
            duration: 0.18,
            ease: 'power2.out',
            force3D: true,
            immediateRender: false,
          },
          0.78
        );
      }

      if (finalCell) {
        filmTl.to(
          finalCell,
          { rotateY: 0, z: 12, duration: 0.12, ease: 'power2.out', force3D: true, immediateRender: false },
          0.78
        );
      }

      if (rails.length > 0) {
        filmTl.fromTo(
          rails,
          { opacity: 0.14 },
          { opacity: 0, duration: 0.1, ease: 'power2.out', immediateRender: false },
          0.8
        );
      }

      filmTl.to(
        stripEl,
        { borderColor: 'rgba(242, 239, 233, 0)', duration: 0.1, ease: 'power2.out', immediateRender: false },
        0.8
      );

      if (metaDockEl) {
        filmTl.fromTo(
          metaDockEl,
          { opacity: 1, y: 0 },
          { opacity: 0, y: 8, duration: 0.1, ease: 'power2.out', immediateRender: false },
          0.82
        );
      }

      // Fade Frame 07 cleanly ONLY as the sticky stage unpins and THE EYE enters immediately below
      if (planeEl) {
        gsap.fromTo(
          planeEl,
          { opacity: 1, y: 0 },
          {
            opacity: 0,
            y: -28,
            ease: 'none',
            force3D: true,
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionEl,
              start: 'bottom bottom',
              end: 'bottom 35%',
              scrub: true,
            },
          }
        );
      }
    },
    [prefersReducedMotion]
  );

  // Reduced-motion fallback: calm vertical editorial sequence without horizontal scrub
  if (prefersReducedMotion) {
    return (
      <section
        ref={sectionRef}
        id="the-frame"
        className="the-frame-reduced"
        aria-label="The Frame — Photographic Film Sequence"
      >
        <header className="the-frame-reduced-header">
          <h2 className="the-frame-title">
            <span className="the-frame-title-line">THE</span>
            <span className="the-frame-title-line the-frame-title-line--offset">FRAME</span>
          </h2>
        </header>

        <div className="the-frame-reduced-list">
          {FRAME_SEQUENCE.map((frame, index) => (
            <article key={frame.id} className="the-frame-reduced-card">
              <FrameImage
                src={frame.image}
                alt={frame.alt}
                width={frame.width}
                height={frame.height}
                sizeVariant={frame.scaleVariant}
                priority={index === 0}
              />
              <div className="the-frame-reduced-meta">
                <span className="the-frame-index">
                  {frame.index} / {frame.total}
                </span>
                <span className="the-frame-category">{frame.category}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="the-frame"
      className="the-frame-section"
      aria-label="The Frame — Photographic Film Sequence"
    >
      <div className="the-frame-sticky">
        <div ref={backdropRef} className="the-frame-backdrop" aria-hidden="true">
          <div className="the-frame-ambient" />
          <div className="the-frame-grain" />
        </div>

        <header ref={headingRef} className="the-frame-heading">
          <h2 className="the-frame-title">
            <span className="the-frame-title-line">THE</span>
            <span className="the-frame-title-line the-frame-title-line--offset">FRAME</span>
          </h2>
        </header>

        <div className="the-frame-perspective">
          <div ref={planeRef} className="the-frame-plane">
            <div ref={trackRef} className="the-frame-track">
              <div ref={stripRef} className="the-frame-strip">
                <div
                  ref={(el) => {
                    railsRef.current[0] = el;
                  }}
                  className="the-frame-rail the-frame-rail--top"
                  aria-hidden="true"
                />
                <div
                  ref={(el) => {
                    railsRef.current[1] = el;
                  }}
                  className="the-frame-rail the-frame-rail--bottom"
                  aria-hidden="true"
                />

                {FRAME_SEQUENCE.map((frame, index) => {
                  const cellClasses = [
                    'the-frame-cell',
                    frame.overlapLeft ? 'the-frame-cell--overlap' : '',
                    frame.isFinal ? 'the-frame-cell--final' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <div
                      key={frame.id}
                      ref={(el) => {
                        cellRefs.current[index] = el;
                      }}
                      className={cellClasses}
                      data-frame-index={frame.index}
                    >
                      <span className="the-frame-cell-code" aria-hidden="true">
                        {frame.index}
                      </span>

                      <div
                        className="the-frame-cell-inner"
                        style={{ '--frame-offset-y': frame.offsetY }}
                      >
                        <FrameImage
                          ref={(el) => {
                            figureRefs.current[index] = el;
                          }}
                          src={frame.image}
                          alt={frame.alt}
                          width={frame.width}
                          height={frame.height}
                          sizeVariant={frame.scaleVariant}
                          priority={index === 0}
                        />
                      </div>

                      {!frame.isFinal && !FRAME_SEQUENCE[index + 1]?.overlapLeft ? (
                        <span className="the-frame-divider" aria-hidden="true" />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div ref={metaDockRef} className="the-frame-meta-dock" aria-live="polite">
          {FRAME_SEQUENCE.map((frame, index) => (
            <div
              key={frame.id}
              ref={(el) => {
                metaRefs.current[index] = el;
              }}
              className="the-frame-meta-item"
            >
              <span className="the-frame-index">
                {frame.index} / {frame.total}
              </span>
              <span className="the-frame-category">{frame.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
