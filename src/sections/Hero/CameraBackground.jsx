import { useEffect, useImperativeHandle, useRef } from 'react';
import { useMediaQuery } from '@hooks/useMediaQuery';
import { MEDIA_QUERIES } from '@utils/breakpoints';
import { gsap } from '@utils/gsap';

const CAMERA_IMAGE_SRC = '/assets/manish/hero/camera-lens.jpg';

/**
 * Independent photographic camera environment behind the opening hero.
 * Emerges subtly from #080808 darkness, responds gently to optical focus
 * on lens hover, supports subtle depth parallax, and masks corner artifacts.
 */
export function CameraBackground({
  isFocused = false,
  phase = 'intro',
  prefersReducedMotion = false,
  hasFinePointer = false,
  ref,
}) {
  const layerRef = useRef(null);
  const motionRef = useRef(null);
  const visualRef = useRef(null);
  const idleTweenRef = useRef(null);
  const quickMoveRef = useRef(null);
  const isTabletUp = useMediaQuery(MEDIA_QUERIES.isTabletUp);

  useImperativeHandle(ref, () => ({
    getLayerElement: () => layerRef.current,
    getVisualElement: () => visualRef.current,
    setDepth: (x, y) => {
      quickMoveRef.current?.x(x);
      quickMoveRef.current?.y(y);
    },
  }));

  // Set up mouse parallax quickTo on desktop or subtle idle drift on touch devices
  useEffect(() => {
    const motionEl = motionRef.current;
    if (!motionEl || phase !== 'intro' || prefersReducedMotion) {
      idleTweenRef.current?.kill();
      idleTweenRef.current = null;
      quickMoveRef.current = null;
      if (motionEl) {
        gsap.set(motionEl, { x: 0, y: 0 });
      }
      return undefined;
    }

    if (hasFinePointer) {
      quickMoveRef.current = {
        x: gsap.quickTo(motionEl, 'x', { duration: 1.15, ease: 'power2.out' }),
        y: gsap.quickTo(motionEl, 'y', { duration: 1.15, ease: 'power2.out' }),
      };

      return () => {
        quickMoveRef.current = null;
      };
    }

    // Subtle idle drift on touch devices where mouse hover parallax does not exist
    idleTweenRef.current = gsap.to(motionEl, {
      x: -5,
      y: -4,
      duration: 12,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    return () => {
      idleTweenRef.current?.kill();
      idleTweenRef.current = null;
    };
  }, [phase, prefersReducedMotion, hasFinePointer]);

  // Optical focus response when pointer/focus approaches the interactive lens
  useEffect(() => {
    const visualEl = visualRef.current;
    if (!visualEl || phase !== 'intro') return;

    const baseOpacity = isTabletUp ? 1 : 0.92;
    const focusedOpacity = 1;

    if (prefersReducedMotion) {
      gsap.set(visualEl, {
        opacity: isFocused ? focusedOpacity : baseOpacity,
        scale: 1,
        filter: 'none',
      });
      return;
    }

    gsap.to(visualEl, {
      opacity: isFocused ? focusedOpacity : baseOpacity,
      scale: isFocused ? 1.016 : 1,
      filter: isFocused
        ? 'contrast(1.06) brightness(1.06)'
        : 'contrast(1.02) brightness(1)',
      duration: 0.65,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }, [isFocused, phase, prefersReducedMotion, isTabletUp]);

  return (
    <div
      ref={layerRef}
      className="camera-bg-layer"
      data-phase={phase}
      aria-hidden="true"
    >
      <div ref={motionRef} className="camera-bg-motion">
        <div ref={visualRef} className="camera-bg-frame">
          <img
            src={CAMERA_IMAGE_SRC}
            alt=""
            className="camera-bg-img"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="camera-bg-vignette" />
        </div>
      </div>

      {/* Subtle dark atmospheric veil & grain above camera environment */}
      <div className="camera-bg-veil" />
      <div className="camera-bg-grain" />
    </div>
  );
}
