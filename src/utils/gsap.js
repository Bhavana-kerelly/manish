import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ANIMATION_DEFAULTS = Object.freeze({
  ease: 'power3.out',
  duration: 0.9,
  clipEase: 'power4.inOut',
});

gsap.defaults({
  ease: ANIMATION_DEFAULTS.ease,
  duration: ANIMATION_DEFAULTS.duration,
});

// Prevent mobile address-bar show/hide from triggering unwanted ScrollTrigger recalculations
ScrollTrigger.config({
  ignoreMobileResize: true,
});

/**
 * Creates a GSAP timeline with editorial defaults and optional ScrollTrigger config.
 */
export function createTimeline(options = {}) {
  return gsap.timeline({
    defaults: {
      ease: ANIMATION_DEFAULTS.ease,
      duration: ANIMATION_DEFAULTS.duration,
    },
    ...options,
  });
}

/**
 * Reusable image reveal preset (GPU-accelerated scale + opacity).
 */
export function createImageReveal(target, options = {}) {
  const {
    fromScale = 1.08,
    duration = 1.2,
    ease = ANIMATION_DEFAULTS.ease,
    scrollTrigger,
    ...rest
  } = options;

  return gsap.fromTo(
    target,
    { scale: fromScale, opacity: 0, force3D: true },
    {
      scale: 1,
      opacity: 1,
      duration,
      ease,
      force3D: true,
      clearProps: 'willChange',
      ...(scrollTrigger ? { scrollTrigger } : {}),
      ...rest,
    }
  );
}

/**
 * Reusable clip-path reveal preset for editorial frames.
 */
export function createClipReveal(target, options = {}) {
  const {
    fromClip = 'inset(100% 0% 0% 0%)',
    toClip = 'inset(0% 0% 0% 0%)',
    duration = 1.1,
    ease = ANIMATION_DEFAULTS.clipEase,
    scrollTrigger,
    ...rest
  } = options;

  return gsap.fromTo(
    target,
    { clipPath: fromClip },
    {
      clipPath: toClip,
      duration,
      ease,
      ...(scrollTrigger ? { scrollTrigger } : {}),
      ...rest,
    }
  );
}

/**
 * Reusable GPU-friendly transform + opacity entrance.
 */
export function createTransformReveal(target, options = {}) {
  const {
    x = 0,
    y = 32,
    duration = ANIMATION_DEFAULTS.duration,
    ease = ANIMATION_DEFAULTS.ease,
    scrollTrigger,
    ...rest
  } = options;

  return gsap.fromTo(
    target,
    { x, y, opacity: 0, force3D: true },
    {
      x: 0,
      y: 0,
      opacity: 1,
      duration,
      ease,
      force3D: true,
      ...(scrollTrigger ? { scrollTrigger } : {}),
      ...rest,
    }
  );
}

/**
 * Reusable opacity transition helper.
 */
export function createFadeTransition(target, options = {}) {
  const {
    from = 0,
    to = 1,
    duration = 0.7,
    ease = 'power2.out',
    scrollTrigger,
    ...rest
  } = options;

  return gsap.fromTo(
    target,
    { opacity: from },
    {
      opacity: to,
      duration,
      ease,
      ...(scrollTrigger ? { scrollTrigger } : {}),
      ...rest,
    }
  );
}

/**
 * Reusable 3D transform tween builder for depth/perspective compositions.
 */
export function createPerspectiveTransform(target, options = {}) {
  const {
    perspective = 1200,
    from = { rotateX: 6, rotateY: 0, z: -40, opacity: 0 },
    to = { rotateX: 0, rotateY: 0, z: 0, opacity: 1 },
    duration = 1.1,
    ease = ANIMATION_DEFAULTS.ease,
    scrollTrigger,
    ...rest
  } = options;

  return gsap.fromTo(
    target,
    { transformPerspective: perspective, force3D: true, ...from },
    {
      transformPerspective: perspective,
      force3D: true,
      duration,
      ease,
      ...to,
      ...(scrollTrigger ? { scrollTrigger } : {}),
      ...rest,
    }
  );
}

/**
 * Safely recalculates ScrollTrigger positions after layout/font/image updates.
 */
export function refreshScrollTrigger() {
  ScrollTrigger.refresh();
}

export { gsap, ScrollTrigger };
