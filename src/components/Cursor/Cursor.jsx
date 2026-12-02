import { useEffect, useRef } from 'react';
import { useMediaQuery, useReducedMotion } from '@hooks/useMediaQuery';
import { gsap } from '@utils/gsap';
import './cursor.css';

/**
 * Restrained optical pointer indicator for desktop fine-pointer devices.
 * Uses gsap.quickTo so pointer movement never triggers React re-renders.
 */
export function Cursor() {
  const cursorRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');

  useEffect(() => {
    const el = cursorRef.current;
    if (!el || prefersReducedMotion || !hasFinePointer) {
      return undefined;
    }

    const moveX = gsap.quickTo(el, 'x', { duration: 0.32, ease: 'power3.out' });
    const moveY = gsap.quickTo(el, 'y', { duration: 0.32, ease: 'power3.out' });

    const onPointerMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      el.dataset.visible = 'true';
      moveX(event.clientX);
      moveY(event.clientY);

      const target = event.target;
      if (target instanceof Element) {
        if (target.closest('[data-cursor="lens"]')) {
          el.dataset.mode = 'lens';
        } else if (target.closest('a, button')) {
          el.dataset.mode = 'interactive';
        } else {
          el.dataset.mode = 'default';
        }
      }
    };

    const onMouseLeave = () => {
      el.dataset.visible = 'false';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [prefersReducedMotion, hasFinePointer]);

  if (prefersReducedMotion || !hasFinePointer) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className="optical-cursor"
      data-visible="false"
      data-mode="default"
      aria-hidden="true"
    />
  );
}
