import { useRef } from 'react';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap } from '@utils/gsap';
import { ABOUT_HERO_DATA } from './aboutData';
import { ReplaceableImage } from './ReplaceableImage';

/**
 * Section 01 of /about: Full-bleed cinematic portrait hero introducing
 * "THE PERSON BEHIND THE LENS".
 */
export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const mediaParallaxRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const supportingRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLButtonElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const mediaWrapEl = mediaWrapRef.current;
      const mediaParallaxEl = mediaParallaxRef.current;
      const eyebrowEl = eyebrowRef.current;
      const lines = lineRefs.current.filter((el): el is HTMLSpanElement => el !== null);
      const supportingEl = supportingRef.current;
      const scrollEl = scrollRef.current;

      if (!sectionEl) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (mediaWrapEl) {
        tl.fromTo(
          mediaWrapEl,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.25 },
          0
        );
      }

      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
          { opacity: 0, y: 16, force3D: true },
          { opacity: 1, y: 0, duration: 0.75, force3D: true },
          0.2
        );
      }

      if (lines.length > 0) {
        tl.fromTo(
          lines,
          { yPercent: 105, opacity: 0, force3D: true },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.14, force3D: true },
          0.35
        );
      }

      if (supportingEl) {
        tl.fromTo(
          supportingEl,
          { opacity: 0, y: 16, force3D: true },
          { opacity: 1, y: 0, duration: 0.75, force3D: true },
          0.72
        );
      }

      if (scrollEl) {
        tl.fromTo(
          scrollEl,
          { opacity: 0, y: 14, force3D: true },
          { opacity: 1, y: 0, duration: 0.7, force3D: true },
          0.9
        );
      }

      if (mediaParallaxEl) {
        gsap.fromTo(
          mediaParallaxEl,
          { scale: 1.04, yPercent: 0 },
          {
            scale: 1.08,
            yPercent: 7,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="about-hero"
      className="about-hero"
      aria-label="About Manish Linga — The Person Behind the Lens"
    >
      <div ref={mediaWrapRef} className="about-hero-media">
        <div ref={mediaParallaxRef} className="about-hero-media-parallax">
          <ReplaceableImage
            src={ABOUT_HERO_DATA.image}
            alt={ABOUT_HERO_DATA.alt}
            priority
            tone="dark"
            className="about-hero-img-shell"
            imgClassName="about-hero-img"
          />
        </div>
        <div className="about-hero-scrim" aria-hidden="true" />
      </div>

      <div className="about-hero-content">
        <p ref={eyebrowRef} className="about-eyebrow about-eyebrow--light">
          {ABOUT_HERO_DATA.eyebrow}
        </p>

        <h1 className="about-hero-heading">
          {ABOUT_HERO_DATA.headingLines.map((line, index) => (
            <span key={index} className="about-line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[index] = el;
                }}
                className="about-line"
              >
                {line.lead}
                {line.emphasis ? <em>{line.emphasis}</em> : null}
              </span>
            </span>
          ))}
        </h1>

        <p ref={supportingRef} className="about-hero-supporting">
          {ABOUT_HERO_DATA.supporting.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>

      <button
        ref={scrollRef}
        type="button"
        onClick={() => scrollTo('#about-philosophy')}
        className="about-hero-scroll"
        aria-label="Scroll to explore The Philosophy"
      >
        <span className="about-hero-scroll-stem" aria-hidden="true" />
        <span className="about-hero-scroll-text">SCROLL TO EXPLORE</span>
      </button>
    </section>
  );
}
