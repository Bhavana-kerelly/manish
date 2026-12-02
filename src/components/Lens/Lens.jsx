import { useEffect, useImperativeHandle, useRef } from 'react';
import { useMediaQuery, useReducedMotion } from '@hooks/useMediaQuery';
import { gsap } from '@utils/gsap';
import './lens.css';

/**
 * Reusable photographic camera-lens aperture trigger.
 * Provides restrained magnetic cursor tracking on fine-pointer desktops
 * and exposes optical DOM layers to parent GSAP reveal timelines.
 */
export function Lens({
  label = 'LOOK THROUGH',
  onActivate,
  onFocusChange,
  disabled = false,
  disableHover = false,
  className = '',
  ref,
}) {
  const zoneRef = useRef(null);
  const apertureRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerGlassRef = useRef(null);
  const focusDotRef = useRef(null);
  const labelRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');

  useImperativeHandle(ref, () => ({
    getApertureElement: () => apertureRef.current,
    getOuterRingElement: () => outerRingRef.current,
    getInnerGlassElement: () => innerGlassRef.current,
    getFocusDotElement: () => focusDotRef.current,
    getLabelElement: () => labelRef.current,
    getCenterRect: () => apertureRef.current?.getBoundingClientRect() ?? null,
  }));

  useEffect(() => {
    const zone = zoneRef.current;
    const aperture = apertureRef.current;
    const innerGlass = innerGlassRef.current;

    if (!zone || !aperture || !innerGlass) return undefined;
    if (disableHover) {
      gsap.set([aperture, innerGlass], { x: 0, y: 0 });
      return undefined;
    }
    if (disabled || prefersReducedMotion || !hasFinePointer) {
      gsap.set([aperture, innerGlass], { x: 0, y: 0, scale: 1 });
      return undefined;
    }

    const moveApertureX = gsap.quickTo(aperture, 'x', { duration: 0.7, ease: 'power3.out' });
    const moveApertureY = gsap.quickTo(aperture, 'y', { duration: 0.7, ease: 'power3.out' });
    const scaleAperture = gsap.quickTo(aperture, 'scale', { duration: 0.7, ease: 'power3.out' });

    const moveGlassX = gsap.quickTo(innerGlass, 'x', { duration: 0.85, ease: 'power3.out' });
    const moveGlassY = gsap.quickTo(innerGlass, 'y', { duration: 0.85, ease: 'power3.out' });

    const onPointerMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = zone.getBoundingClientRect();
      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      const clampedX = Math.max(-1, Math.min(1, relX));
      const clampedY = Math.max(-1, Math.min(1, relY));

      moveApertureX(clampedX * 10);
      moveApertureY(clampedY * 10);
      scaleAperture(1.05);

      // Slightly deeper inner glass shift creates restrained multi-plane optical depth
      moveGlassX(clampedX * 5);
      moveGlassY(clampedY * 5);
    };

    const onPointerEnter = (event) => {
      if (event.pointerType === 'mouse') {
        onFocusChange?.(true);
      }
    };

    const onPointerLeave = () => {
      onFocusChange?.(false);
      moveApertureX(0);
      moveApertureY(0);
      scaleAperture(1);
      moveGlassX(0);
      moveGlassY(0);
    };

    zone.addEventListener('pointerenter', onPointerEnter);
    zone.addEventListener('pointermove', onPointerMove);
    zone.addEventListener('pointerleave', onPointerLeave);

    return () => {
      zone.removeEventListener('pointerenter', onPointerEnter);
      zone.removeEventListener('pointermove', onPointerMove);
      zone.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [disabled, disableHover, prefersReducedMotion, hasFinePointer, onFocusChange]);

  const handleActivate = () => {
    if (disabled) return;
    onActivate?.();
  };

  return (
    <div className={`lens-trigger-wrap ${className}`.trim()}>
      <div
        ref={zoneRef}
        className="lens-magnetic-zone"
        data-cursor="lens"
      >
        <button
          type="button"
          className="lens-button"
          onClick={handleActivate}
          onFocus={() => onFocusChange?.(true)}
          onBlur={() => onFocusChange?.(false)}
          disabled={disabled}
          aria-label={label}
        >
          <span ref={apertureRef} className="lens-aperture">
            <span ref={outerRingRef} className="lens-outer-ring" aria-hidden="true" />
            <span ref={innerGlassRef} className="lens-inner-glass" aria-hidden="true">
              <span className="lens-inner-ring" />
            </span>
            <span ref={focusDotRef} className="lens-focus-point" aria-hidden="true" />
          </span>
        </button>
      </div>

      {label ? (
        <button
          ref={labelRef}
          type="button"
          onClick={handleActivate}
          onMouseEnter={() => hasFinePointer && !disabled && onFocusChange?.(true)}
          onMouseLeave={() => hasFinePointer && onFocusChange?.(false)}
          onFocus={() => onFocusChange?.(true)}
          onBlur={() => onFocusChange?.(false)}
          disabled={disabled}
          className="lens-label-btn"
          data-cursor="lens"
        >
          {label}
        </button>
      ) : null}
    </div>
  );
}
