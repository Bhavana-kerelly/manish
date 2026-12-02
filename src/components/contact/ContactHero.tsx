import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { CONTACT_HERO_DATA } from '@data/contactConfig';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap } from '@utils/gsap';

/**
 * Section 01 of /contact: Warm ivory editorial opening with serif headline on the left,
 * Manish Linga portrait on the right, and scroll prompt down to brand selection.
 */
export function ContactHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const titleLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const supportingRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLParagraphElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const eyebrowEl = eyebrowRef.current;
      const titleLines = titleLinesRef.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );
      const supportingEl = supportingRef.current;
      const metaEl = metaRef.current;
      const mediaEl = mediaRef.current;
      const bottomEl = bottomRef.current;

      if (!sectionEl) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
          { opacity: 0, y: 12, force3D: true },
          { opacity: 1, y: 0, duration: 0.65, force3D: true },
          0.08
        );
      }

      if (titleLines.length > 0) {
        tl.fromTo(
          titleLines,
          { yPercent: 108, opacity: 0, force3D: true },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.14, force3D: true },
          0.18
        );
      }

      if (supportingEl) {
        tl.fromTo(
          supportingEl,
          { opacity: 0, y: 16, force3D: true },
          { opacity: 1, y: 0, duration: 0.78, force3D: true },
          0.46
        );
      }

      if (metaEl) {
        tl.fromTo(
          metaEl,
          { opacity: 0, y: 10, force3D: true },
          { opacity: 1, y: 0, duration: 0.7, force3D: true },
          0.58
        );
      }

      if (mediaEl) {
        tl.fromTo(
          mediaEl,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.35 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.15 },
          0.14
        );
      }

      if (bottomEl) {
        tl.fromTo(
          bottomEl,
          { opacity: 0 },
          { opacity: 1, duration: 0.7 },
          0.72
        );
      }
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="contact-hero"
      className="ct-hero"
      aria-label="Contact Manish Linga"
    >
      <div className="ct-container ct-hero-grid">
        <div className="ct-hero-copy">
          <p ref={eyebrowRef} className="ct-eyebrow">
            {CONTACT_HERO_DATA.eyebrow}
          </p>

          <h1 className="ct-hero-heading">
            <span className="ct-line-mask">
              <span
                ref={(el) => {
                  titleLinesRef.current[0] = el;
                }}
                className="ct-line"
              >
                {CONTACT_HERO_DATA.headingLineOne}
              </span>
            </span>
            <span className="ct-line-mask">
              <span
                ref={(el) => {
                  titleLinesRef.current[1] = el;
                }}
                className="ct-line"
              >
                {CONTACT_HERO_DATA.headingLineTwoLead}
                <em>{CONTACT_HERO_DATA.headingEmphasis}</em>
              </span>
            </span>
          </h1>

          <p ref={supportingRef} className="ct-hero-supporting">
            {CONTACT_HERO_DATA.supporting}
          </p>

          <p ref={metaRef} className="ct-hero-meta-line">
            {CONTACT_HERO_DATA.metadata}
          </p>
        </div>

        <div ref={mediaRef} className="ct-hero-media">
          <ReplaceableImage
            src={CONTACT_HERO_DATA.image.src}
            fallbackSrc={CONTACT_HERO_DATA.image.fallbackSrc}
            alt={CONTACT_HERO_DATA.image.alt}
            aspectRatio={CONTACT_HERO_DATA.image.aspectRatio}
            priority
            tone="light"
            className="ct-img-shell"
            imgClassName="ct-img"
          />
        </div>
      </div>

      <div ref={bottomRef} className="ct-container ct-hero-bottom">
        <button
          type="button"
          onClick={() => scrollTo('#contact-worlds')}
          className="ct-scroll-cue"
        >
          {CONTACT_HERO_DATA.scrollCue}
        </button>
      </div>
    </section>
  );
}
