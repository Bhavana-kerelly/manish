import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';
import { PERSONAL_INTRO_DATA } from './aboutData';
import { ReplaceableImage } from './ReplaceableImage';

/**
 * Section 03 of /about: Asymmetric portrait (48%) and editorial biography (42%).
 */
export function PersonalIntroduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const paragraphRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const signatureRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const portraitEl = portraitRef.current;
      const paragraphs = paragraphRefs.current.filter(
        (el): el is HTMLParagraphElement => el !== null
      );
      const signatureEl = signatureRef.current;

      if (!sectionEl) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      if (portraitEl) {
        tl.fromTo(
          portraitEl,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.1 },
          0
        );
      }

      if (paragraphs.length > 0) {
        tl.fromTo(
          paragraphs,
          { opacity: 0, y: 20, force3D: true },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.14, force3D: true },
          0.25
        );
      }

      if (signatureEl) {
        tl.fromTo(
          signatureEl,
          { opacity: 0, y: 14, force3D: true },
          { opacity: 1, y: 0, duration: 0.75, force3D: true },
          0.65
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

  return (
    <section
      ref={sectionRef}
      id="about-person"
      className="about-intro"
      aria-label="Meet Manish Linga"
    >
      <div className="about-container about-intro-grid">
        <div ref={portraitRef} className="about-intro-media">
          <ReplaceableImage
            src={PERSONAL_INTRO_DATA.image}
            fallbackSrc={PERSONAL_INTRO_DATA.fallbackImage}
            alt={PERSONAL_INTRO_DATA.alt}
            aspectRatio="4 / 5"
            tone="light"
            className="about-intro-img-shell"
          />
        </div>

        <div className="about-intro-copy">
          <p className="about-eyebrow about-eyebrow--dark">{PERSONAL_INTRO_DATA.eyebrow}</p>

          <h2 className="about-section-heading">
            {PERSONAL_INTRO_DATA.headingLines.map((line, index) => (
              <span key={line} className="block">
                {index === 1 ? <em>{line}</em> : line}
              </span>
            ))}
          </h2>

          <div className="about-intro-bio">
            {PERSONAL_INTRO_DATA.paragraphs.map((text, index) => (
              <p
                key={index}
                ref={(el) => {
                  paragraphRefs.current[index] = el;
                }}
              >
                {text}
              </p>
            ))}
          </div>

          <div ref={signatureRef} className="about-intro-signature">
            <p className="about-signature-name">{PERSONAL_INTRO_DATA.signature}</p>
            <p className="about-signature-role">
              {PERSONAL_INTRO_DATA.roleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>

            <Link to={PERSONAL_INTRO_DATA.ctaTo} className="about-text-link">
              <span>{PERSONAL_INTRO_DATA.ctaLabel}</span>
              <span className="about-link-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
