import { useCallback, useEffect, useRef, useState } from 'react';
import { Lens } from '@components/Lens/Lens';
import { useGsapContext } from '@hooks/useGsapContext';
import { useMediaQuery, useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap, ScrollTrigger } from '@utils/gsap';
import { CameraBackground } from './CameraBackground';
import './hero.css';

const HERO_IMAGE_SRC = '/assets/manish/hero/hero.jpg';

/**
 * Opening photographic experience for Manish Linga.
 * Scroll stage 1 zooms the camera environment toward the optical lens aperture;
 * Scroll stage 2 opens the circular lens mask outward into the full portrait frame.
 */
export function Hero() {
  const runwayRef = useRef(null);
  const heroRef = useRef(null);
  const cameraBgRef = useRef(null);
  const introRef = useRef(null);
  const identityRef = useRef(null);
  const lensSlotRef = useRef(null);

  const nameFirstRef = useRef(null);
  const nameSecondRef = useRef(null);
  const metaRefs = useRef([]);
  const lensRef = useRef(null);

  const photoStageRef = useRef(null);
  const photoDepthRef = useRef(null);
  const photoBreathRef = useRef(null);

  const captionRef = useRef(null);
  const captionLinesRef = useRef([]);

  const timelineRef = useRef(null);
  const breathTweenRef = useRef(null);
  const phaseRef = useRef('intro');

  // 'intro' | 'revealing' | 'revealed'
  const [phase, setPhase] = useState('intro');
  const [isLensFocused, setIsLensFocused] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const { scrollTo } = useSmoothScroll();

  const updatePhase = useCallback((nextPhase) => {
    if (phaseRef.current === nextPhase) return;
    phaseRef.current = nextPhase;
    setPhase(nextPhase);
  }, []);

  const handleFocusChange = useCallback((focused) => {
    if (phaseRef.current !== 'intro') {
      setIsLensFocused(false);
      return;
    }
    setIsLensFocused(focused);
  }, []);

  // Clean up standalone reduced-motion timelines/tweens on unmount
  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
      breathTweenRef.current?.kill();
    };
  }, []);

  // Scroll-scrubbed two-stage choreography:
  // 1) Camera zooms toward the optical lens while intro type drifts away
  // 2) Full portrait expands outward through the circular lens aperture
  useGsapContext(
    runwayRef,
    () => {
      if (prefersReducedMotion) return undefined;

      const runwayEl = runwayRef.current;
      const heroEl = heroRef.current;
      const introEl = introRef.current;
      const identityEl = identityRef.current;
      const lensSlotEl = lensSlotRef.current;
      const photoStageEl = photoStageRef.current;
      const photoDepthEl = photoDepthRef.current;
      const captionEl = captionRef.current;
      const lensApi = lensRef.current;
      const cameraLayerEl = cameraBgRef.current?.getLayerElement();
      const cameraVisualEl = cameraBgRef.current?.getVisualElement();

      if (
        !runwayEl ||
        !heroEl ||
        !introEl ||
        !photoStageEl ||
        !photoDepthEl ||
        !captionEl ||
        !lensApi
      ) {
        return undefined;
      }

      const typographyNodes = [
        nameFirstRef.current,
        nameSecondRef.current,
        ...metaRefs.current.filter(Boolean),
      ].filter(Boolean);

      const lensLabelEl = lensApi.getLabelElement();
      const apertureEl = lensApi.getApertureElement();
      const innerGlassEl = lensApi.getInnerGlassElement();
      const focusDotEl = lensApi.getFocusDotElement();
      const captionLines = captionLinesRef.current.filter(Boolean);

      const getGeometry = () => {
        const heroRect = heroEl.getBoundingClientRect();
        const buttonEl = heroEl.querySelector('.lens-button');
        const lensRect = buttonEl?.getBoundingClientRect() ??
          lensApi.getCenterRect() ?? {
            left: heroRect.left + heroRect.width * 0.62,
            top: heroRect.top + heroRect.height * 0.6,
            width: 84,
            height: 84,
          };

        const centerX = lensRect.left + lensRect.width / 2 - heroRect.left;
        const centerY = lensRect.top + lensRect.height / 2 - heroRect.top;
        const centerXPct = (centerX / Math.max(heroRect.width, 1)) * 100;
        const centerYPct = (centerY / Math.max(heroRect.height, 1)) * 100;

        const startRadius = Math.max(lensRect.width / 2, 24);
        const maxDistance = Math.hypot(
          Math.max(centerX, heroRect.width - centerX),
          Math.max(centerY, heroRect.height - centerY)
        );
        const endRadius = Math.ceil(maxDistance * 1.15);
        const targetApertureScale = (endRadius * 2) / Math.max(lensRect.width, 1);

        // Anchor camera zoom exactly to the interactive lens position inside .camera-bg-motion
        let camOriginX = centerXPct;
        let camOriginY = centerYPct;
        const camMotionEl = cameraVisualEl?.parentElement;
        if (camMotionEl) {
          const camRect = camMotionEl.getBoundingClientRect();
          if (camRect.width > 0 && camRect.height > 0) {
            camOriginX =
              ((lensRect.left + lensRect.width / 2 - camRect.left) / camRect.width) * 100;
            camOriginY =
              ((lensRect.top + lensRect.height / 2 - camRect.top) / camRect.height) * 100;
          }
        }

        return {
          startClip: `circle(${startRadius.toFixed(1)}px at ${centerXPct.toFixed(2)}% ${centerYPct.toFixed(2)}%)`,
          endClip: `circle(${endRadius}px at ${centerXPct.toFixed(2)}% ${centerYPct.toFixed(2)}%)`,
          targetApertureScale,
          camOrigin: `${camOriginX.toFixed(2)}% ${camOriginY.toFixed(2)}%`,
        };
      };

      const initial = getGeometry();
      if (cameraVisualEl) {
        gsap.set(cameraVisualEl, { transformOrigin: initial.camOrigin });
      }
      gsap.set(photoStageEl, {
        autoAlpha: 0,
        clipPath: initial.startClip,
      });
      gsap.set(captionEl, { autoAlpha: 0 });

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: runwayEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          invalidateOnRefresh: true,
          onRefresh: () => {
            const refreshed = getGeometry();
            if (cameraVisualEl) {
              gsap.set(cameraVisualEl, { transformOrigin: refreshed.camOrigin });
            }
          },
          onUpdate: (self) => {
            const p = self.progress;
            if (p > 0.03) {
              setIsLensFocused(false);
              cameraBgRef.current?.setDepth(0, 0);
              if (identityEl || lensSlotEl) {
                gsap.set([identityEl, lensSlotEl].filter(Boolean), { x: 0, y: 0 });
              }
            }

            if (p < 0.05) {
              updatePhase('intro');
            } else if (p >= 0.8) {
              updatePhase('revealed');
            } else {
              updatePhase('revealing');
            }
          },
        },
      });

      // Stage 1 (0.00 -> 0.44): First scroll zooms the camera background straight into the lens
      if (cameraVisualEl) {
        scrollTl.fromTo(
          cameraVisualEl,
          { scale: 1, filter: 'contrast(1.02) brightness(1)' },
          {
            scale: 2.35,
            filter: 'contrast(1.1) brightness(1.14)',
            duration: 0.44,
            ease: 'power1.inOut',
            force3D: true,
          },
          0
        );
      }

      if (typographyNodes.length > 0 || lensLabelEl) {
        scrollTl.fromTo(
          [...typographyNodes, lensLabelEl].filter(Boolean),
          { y: 0, opacity: 1 },
          {
            y: -28,
            opacity: 0,
            duration: 0.24,
            stagger: 0.02,
            ease: 'power2.inOut',
            force3D: true,
          },
          0.02
        );
      }

      if (focusDotEl) {
        scrollTl.fromTo(
          focusDotEl,
          { opacity: 1, scale: 1 },
          { opacity: 0, scale: 0.4, duration: 0.16, ease: 'power2.out' },
          0.14
        );
      }

      if (innerGlassEl) {
        scrollTl.fromTo(
          innerGlassEl,
          { opacity: 1 },
          { opacity: 0.18, duration: 0.22, ease: 'power2.out' },
          0.14
        );
      }

      if (apertureEl) {
        scrollTl
          .fromTo(
            apertureEl,
            { scale: 1, opacity: 1 },
            { scale: 1.24, opacity: 1, duration: 0.36, ease: 'power2.out', force3D: true },
            0
          )
          .to(
            apertureEl,
            {
              scale: () => getGeometry().targetApertureScale,
              opacity: 0,
              duration: 0.4,
              ease: 'power2.inOut',
              force3D: true,
            },
            0.36
          );
      }

      // Stage 2 (0.34 -> 0.82): Continued scrolling opens the full portrait through the lens
      scrollTl
        .fromTo(
          photoStageEl,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.06, ease: 'none' },
          0.34
        )
        .fromTo(
          photoStageEl,
          { clipPath: () => getGeometry().startClip },
          {
            clipPath: () => getGeometry().endClip,
            duration: 0.44,
            ease: 'power2.inOut',
          },
          0.36
        )
        .fromTo(
          photoDepthEl,
          { scale: 1.14, filter: 'blur(6px)' },
          {
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.46,
            ease: 'power2.out',
            force3D: true,
          },
          0.36
        );

      if (cameraLayerEl) {
        scrollTl.fromTo(
          cameraLayerEl,
          { opacity: 1 },
          { opacity: 0, duration: 0.26, ease: 'power2.out' },
          0.46
        );
      }

      // Stage 3 (0.76 -> 0.94): Caption glides into view & full photo holds before exit
      scrollTl.fromTo(
        captionEl,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.06, ease: 'none' },
        0.76
      );

      if (captionLines.length > 0) {
        scrollTl.fromTo(
          captionLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.14,
            stagger: 0.03,
            ease: 'power3.out',
            force3D: true,
          },
          0.77
        );
      }

      // Breathing tail so full portrait remains steady until sticky stage unpins
      scrollTl.to({}, { duration: 0.06 }, 0.94);

      ScrollTrigger.refresh();
      return undefined;
    },
    [prefersReducedMotion, updatePhase]
  );

  // Opening parallax depth across camera background, interactive lens, and typography while at top
  useEffect(() => {
    if (phase !== 'intro' || prefersReducedMotion || !hasFinePointer) {
      return undefined;
    }

    const heroEl = heroRef.current;
    const identityEl = identityRef.current;
    const lensSlotEl = lensSlotRef.current;

    if (!heroEl || !identityEl || !lensSlotEl) return undefined;

    const textX = gsap.quickTo(identityEl, 'x', { duration: 1.0, ease: 'power2.out' });
    const textY = gsap.quickTo(identityEl, 'y', { duration: 1.0, ease: 'power2.out' });
    const lensX = gsap.quickTo(lensSlotEl, 'x', { duration: 0.9, ease: 'power2.out' });
    const lensY = gsap.quickTo(lensSlotEl, 'y', { duration: 0.9, ease: 'power2.out' });

    const onPointerMove = (event) => {
      if (event.pointerType !== 'mouse' || phaseRef.current !== 'intro') return;
      const rect = heroEl.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      textX(nx * 1.5);
      textY(ny * 1.5);
      lensX(nx * 10);
      lensY(ny * 9);
      cameraBgRef.current?.setDepth(-nx * 6, -ny * 5);
    };

    const onPointerLeave = () => {
      textX(0);
      textY(0);
      lensX(0);
      lensY(0);
      cameraBgRef.current?.setDepth(0, 0);
    };

    heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', onPointerLeave);

    return () => {
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
      gsap.set([identityEl, lensSlotEl], { x: 0, y: 0 });
    };
  }, [phase, prefersReducedMotion, hasFinePointer]);

  // Post-reveal subtle ambient breath and restrained 3D cursor depth on hero.jpg
  useEffect(() => {
    if (phase !== 'revealed' || prefersReducedMotion) {
      return undefined;
    }

    const heroEl = heroRef.current;
    const depthEl = photoDepthRef.current;
    const breathEl = photoBreathRef.current;

    if (!heroEl || !depthEl || !breathEl) return undefined;

    breathTweenRef.current = gsap.to(breathEl, {
      scale: 1.03,
      xPercent: -0.3,
      yPercent: -0.2,
      duration: 18,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    if (!hasFinePointer) {
      return () => {
        breathTweenRef.current?.kill();
      };
    }

    const rotateYTo = gsap.quickTo(depthEl, 'rotateY', { duration: 1.2, ease: 'power2.out' });
    const rotateXTo = gsap.quickTo(depthEl, 'rotateX', { duration: 1.2, ease: 'power2.out' });
    const moveXTo = gsap.quickTo(depthEl, 'x', { duration: 1.2, ease: 'power2.out' });
    const moveYTo = gsap.quickTo(depthEl, 'y', { duration: 1.2, ease: 'power2.out' });

    const onPointerMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = heroEl.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      rotateYTo(nx * 0.9);
      rotateXTo(-ny * 0.9);
      moveXTo(-nx * 8);
      moveYTo(-ny * 6);
    };

    const onPointerLeave = () => {
      rotateYTo(0);
      rotateXTo(0);
      moveXTo(0);
      moveYTo(0);
    };

    heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', onPointerLeave);

    return () => {
      breathTweenRef.current?.kill();
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [phase, prefersReducedMotion, hasFinePointer]);

  // Clicking/activating the lens smoothly drives the scroll sequence (or toggles in reduced-motion)
  const handleLookThrough = () => {
    const runwayEl = runwayRef.current;
    const introEl = introRef.current;
    const photoStageEl = photoStageRef.current;
    const photoDepthEl = photoDepthRef.current;
    const captionEl = captionRef.current;
    const lensApi = lensRef.current;
    const cameraLayerEl = cameraBgRef.current?.getLayerElement();

    if (prefersReducedMotion) {
      if (phase !== 'intro' || !introEl || !photoStageEl || !photoDepthEl || !captionEl || !lensApi) {
        return;
      }
      setIsLensFocused(false);
      updatePhase('revealing');

      const typographyNodes = [
        nameFirstRef.current,
        nameSecondRef.current,
        ...metaRefs.current.filter(Boolean),
      ].filter(Boolean);
      const lensLabelEl = lensApi.getLabelElement();
      const apertureEl = lensApi.getApertureElement();

      const reducedTl = gsap.timeline({
        onComplete: () => {
          gsap.set(introEl, { visibility: 'hidden', pointerEvents: 'none' });
          if (cameraLayerEl) gsap.set(cameraLayerEl, { visibility: 'hidden' });
          updatePhase('revealed');
        },
      });
      timelineRef.current = reducedTl;

      reducedTl
        .to([...typographyNodes, lensLabelEl, apertureEl, cameraLayerEl].filter(Boolean), {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
        })
        .set(photoStageEl, {
          visibility: 'visible',
          clipPath: 'none',
          opacity: 0,
        })
        .set(photoDepthEl, { scale: 1, filter: 'none' })
        .to(photoStageEl, {
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
        })
        .set(captionEl, { visibility: 'visible' })
        .to(
          captionEl,
          {
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out',
          },
          '+=0.15'
        );
      return;
    }

    if (!runwayEl) return;
    const runwayTop = window.scrollY + runwayEl.getBoundingClientRect().top;
    const scrollableDistance = Math.max(runwayEl.offsetHeight - window.innerHeight, 0);
    const targetY = runwayTop + scrollableDistance * 0.88;
    scrollTo(targetY, { duration: 1.75 });
  };

  return (
    <div ref={runwayRef} className="hero-runway" data-phase={phase}>
      <section
        ref={heroRef}
        className="hero-stage"
        aria-label="Manish Linga Introduction"
        data-phase={phase}
      >
        {/* Hidden-in-darkness camera environment */}
        <CameraBackground
          ref={cameraBgRef}
          isFocused={isLensFocused}
          phase={phase}
          prefersReducedMotion={prefersReducedMotion}
          hasFinePointer={hasFinePointer}
        />

        {/* Opening asymmetric editorial state */}
        <div ref={introRef} className="hero-intro" data-phase={phase}>
          <div ref={identityRef} className="hero-identity">
            <h1 className="hero-name">
              <span ref={nameFirstRef} className="hero-name-line">
                MANISH
              </span>
              <span
                ref={nameSecondRef}
                className="hero-name-line hero-name-line--offset"
              >
                LINGA
              </span>
            </h1>

            <p className="hero-meta" aria-label="Photographer, Fashion and Portrait, Hyderabad">
              {['PHOTOGRAPHER', 'FASHION & PORTRAIT', 'HYDERABAD'].map((line, index) => (
                <span
                  key={line}
                  ref={(el) => {
                    metaRefs.current[index] = el;
                  }}
                  className="hero-meta-line"
                >
                  {line}
                </span>
              ))}
            </p>
          </div>

          <div className="hero-lens-slot">
            <div ref={lensSlotRef}>
              <Lens
                ref={lensRef}
                label={prefersReducedMotion ? 'LOOK THROUGH' : 'SCROLL THROUGH'}
                onActivate={handleLookThrough}
                onFocusChange={handleFocusChange}
                disabled={phase === 'revealed'}
                disableHover={phase !== 'intro'}
              />
            </div>
          </div>
        </div>

        {/* Full-screen photograph revealed through the lens aperture */}
        <div
          ref={photoStageRef}
          className="hero-photo-stage"
          data-active={phase === 'revealed'}
        >
          <div ref={photoDepthRef} className="hero-photo-depth">
            <div ref={photoBreathRef} className="hero-photo-breath">
              <img
                src={HERO_IMAGE_SRC}
                alt="Woman in a white outfit standing against a monumental natural rock formation"
                className="hero-photo-img"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>

          <div className="hero-vignette" aria-hidden="true" />
          <div className="hero-edge-scrim" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />
        </div>

        {/* Post-reveal subtle editorial caption tailored to the monolith portrait */}
        <aside ref={captionRef} className="hero-caption" aria-label="Editorial caption">
          <p className="hero-caption-label">
            <span className="hero-caption-mask">
              <span
                ref={(el) => {
                  captionLinesRef.current[0] = el;
                }}
                className="hero-caption-line"
              >
                EDITORIAL FRAME 01 — NATURAL ARCHITECTURE
              </span>
            </span>
          </p>

          <h2 className="hero-caption-title">
            <span className="hero-caption-mask">
              <span
                ref={(el) => {
                  captionLinesRef.current[1] = el;
                }}
                className="hero-caption-line"
              >
                Stillness carved
              </span>
            </span>
            <span className="hero-caption-mask">
              <span
                ref={(el) => {
                  captionLinesRef.current[2] = el;
                }}
                className="hero-caption-line"
              >
                in <em>stone &amp; light.</em>
              </span>
            </span>
          </h2>

          <p className="hero-caption-body">
            <span className="hero-caption-mask">
              <span
                ref={(el) => {
                  captionLinesRef.current[3] = el;
                }}
                className="hero-caption-line"
              >
                Stark white drapery poised against weathered Deccan granite — fashion
                in quiet dialogue with raw earth and golden-hour shadow.
              </span>
            </span>
          </p>

          <p className="hero-caption-meta">
            <span className="hero-caption-mask">
              <span
                ref={(el) => {
                  captionLinesRef.current[4] = el;
                }}
                className="hero-caption-line"
              >
                FASHION &amp; PORTRAIT · NATURAL LIGHT · HYDERABAD
              </span>
            </span>
          </p>
        </aside>
      </section>
    </div>
  );
}
