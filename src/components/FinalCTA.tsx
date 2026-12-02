import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap, ScrollTrigger } from '@utils/gsap';
import './final-closing/closing-sections.css';

const BEHIND_SCENES_IMAGE = '/images/about/manish-behind-scenes.webp';

// Configurable WhatsApp enquiry URL (no invented phone number)
const WHATSAPP_ENQUIRY_URL =
  'https://wa.me/?text=Hello%20Manish%2C%20I%20would%20like%20to%20discuss%20a%20creative%20project.';

interface FinalCTAProps {
  contactHeadingLines?: [string, string];
  contactSupporting?: string;
  contactCtaLabel?: string;
  contactTo?: string;
  contactHref?: string;
}

/**
 * Closing editorial CTA band (#241C17) uniting behind-the-scenes portrait,
 * About Manish philosophy, and collaboration invitation.
 */
export function FinalCTA({
  contactHeadingLines = ["Let's create", 'something timeless.'],
  contactSupporting = 'Have a story, a vision or a creative project in mind?',
  contactCtaLabel = 'Get in Touch',
  contactTo,
  contactHref = WHATSAPP_ENQUIRY_URL,
}: FinalCTAProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const aboutLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const learnMoreRef = useRef<HTMLButtonElement>(null);
  const dividerRef = useRef<HTMLSpanElement>(null);
  const contactLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const supportingRef = useRef<HTMLParagraphElement>(null);
  const ctaButtonRef = useRef<HTMLAnchorElement>(null);

  const [imageMissing, setImageMissing] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  const handleLearnMore = useCallback(() => {
    const aboutTarget =
      document.querySelector('#the-eye') ?? document.querySelector('#about-person');
    if (aboutTarget) {
      scrollTo(aboutTarget);
    }
  }, [scrollTo]);

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const mediaEl = mediaRef.current;
      const eyebrowEl = eyebrowRef.current;
      const aboutLines = aboutLinesRef.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );
      const learnMoreEl = learnMoreRef.current;
      const dividerEl = dividerRef.current;
      const contactLines = contactLinesRef.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );
      const supportingEl = supportingRef.current;
      const ctaButtonEl = ctaButtonRef.current;

      if (!sectionEl) return;

      // Recalculate trigger offsets after prior pinned sections settle
      ScrollTrigger.refresh();

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
      });

      // 1 & 2. Background & behind-the-scenes horizontal clip-path reveal
      if (mediaEl) {
        tl.fromTo(
          mediaEl,
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05 },
          0
        );
      }

      // 3. About Manish eyebrow
      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
          { opacity: 0, y: 14, force3D: true },
          { opacity: 1, y: 0, duration: 0.65, force3D: true },
          0.18
        );
      }

      // 4. About heading line by line
      if (aboutLines.length > 0) {
        tl.fromTo(
          aboutLines,
          { yPercent: 105, opacity: 0, force3D: true },
          { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.1, force3D: true },
          0.26
        );
      }

      // 5. Learn more link
      if (learnMoreEl) {
        tl.fromTo(
          learnMoreEl,
          { opacity: 0, y: 12, force3D: true },
          { opacity: 1, y: 0, duration: 0.65, force3D: true },
          0.46
        );
      }

      // 6. Vertical divider scaleY
      if (dividerEl) {
        tl.fromTo(
          dividerEl,
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 0.7, ease: 'power2.out' },
          0.42
        );
      }

      // 7. Contact heading line by line
      if (contactLines.length > 0) {
        tl.fromTo(
          contactLines,
          { yPercent: 105, opacity: 0, force3D: true },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1, force3D: true },
          0.48
        );
      }

      // 8. Supporting text
      if (supportingEl) {
        tl.fromTo(
          supportingEl,
          { opacity: 0, y: 14, force3D: true },
          { opacity: 1, y: 0, duration: 0.7, force3D: true },
          0.66
        );
      }

      // 9. Get in Touch button last
      if (ctaButtonEl) {
        tl.fromTo(
          ctaButtonEl,
          { opacity: 0, y: 14, force3D: true },
          { opacity: 1, y: 0, duration: 0.7, force3D: true },
          0.78
        );
      }

      const alreadyVisible = sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.96;
      if (alreadyVisible) {
        tl.play();
        return;
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 95%',
        once: true,
        onEnter: () => tl.play(),
        onRefresh: () => {
          if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.96) {
            tl.play();
          }
        },
      });
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="final-cta"
      className="final-cta-section"
      aria-label="About Manish Linga and Collaboration Inquiry"
    >
      <div className="final-cta-layout">
        {/* Area 1: Behind-the-Scenes Photograph */}
        <div ref={mediaRef} className="final-cta-media">
          {!imageMissing ? (
            <img
              src={BEHIND_SCENES_IMAGE}
              alt="Manish Linga holding a camera while photographing a fashion shoot"
              className="final-cta-img"
              loading="lazy"
              decoding="async"
              onError={() => setImageMissing(true)}
            />
          ) : (
            <div className="final-cta-placeholder" aria-hidden="true" />
          )}
          <div className="final-cta-media-mask" aria-hidden="true" />
        </div>

        {/* Area 2: About Manish */}
        <div className="final-cta-about">
          <p ref={eyebrowRef} className="final-cta-eyebrow">
            ABOUT MANISH
          </p>

          <h2 className="final-cta-about-heading">
            <span className="final-cta-line-mask">
              <span
                ref={(el) => {
                  aboutLinesRef.current[0] = el;
                }}
                className="final-cta-line"
              >
                Behind every frame,
              </span>
            </span>
            <span className="final-cta-line-mask">
              <span
                ref={(el) => {
                  aboutLinesRef.current[1] = el;
                }}
                className="final-cta-line"
              >
                there is a <em>perspective.</em>
              </span>
            </span>
          </h2>

          <button
            ref={learnMoreRef}
            type="button"
            onClick={handleLearnMore}
            className="final-cta-learn-more"
          >
            <span>Learn more</span>
            <span className="final-cta-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>

        <span ref={dividerRef} className="final-cta-divider" aria-hidden="true" />

        {/* Area 3: Contact Invitation */}
        <div className="final-cta-contact">
          <h2 className="final-cta-contact-heading">
            <span className="final-cta-line-mask">
              <span
                ref={(el) => {
                  contactLinesRef.current[0] = el;
                }}
                className="final-cta-line"
              >
                {contactHeadingLines[0]}
              </span>
            </span>
            <span className="final-cta-line-mask">
              <span
                ref={(el) => {
                  contactLinesRef.current[1] = el;
                }}
                className="final-cta-line"
              >
                {contactHeadingLines[1]}
              </span>
            </span>
          </h2>

          <p ref={supportingRef} className="final-cta-supporting">
            {contactSupporting}
          </p>

          {contactTo ? (
            <Link
              ref={ctaButtonRef as React.RefObject<HTMLAnchorElement>}
              to={contactTo}
              className="final-cta-button"
            >
              <span>{contactCtaLabel}</span>
              <span className="final-cta-button-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ) : (
            <a
              ref={ctaButtonRef}
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              className="final-cta-button"
            >
              <span>{contactCtaLabel}</span>
              <span className="final-cta-button-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
