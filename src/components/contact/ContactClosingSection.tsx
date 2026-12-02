import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { CONTACT_CLOSING_DATA } from '@data/contactConfig';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 05 of /contact: Full-width visual closing moment before the footer
 * ("The best stories begin somewhere.").
 */
export function ContactClosingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const bgEl = bgRef.current;
      const copyEl = copyRef.current;
      if (!sectionEl) return;

      if (bgEl) {
        gsap.fromTo(
          bgEl,
          { scale: 1.06 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.15,
            },
          }
        );
      }

      if (copyEl) {
        const reveal = () => {
          gsap.fromTo(
            copyEl,
            { opacity: 0.2, y: 24, force3D: true },
            { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', force3D: true }
          );
        };

        if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
          reveal();
          return;
        }

        ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top 84%',
          once: true,
          onEnter: reveal,
          onRefresh: () => {
            if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
              reveal();
            }
          },
        });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="contact-closing"
      className="ct-closing"
      aria-label="Closing Visual"
    >
      <div ref={bgRef} className="ct-closing-media">
        <ReplaceableImage
          src={CONTACT_CLOSING_DATA.image.src}
          fallbackSrc={CONTACT_CLOSING_DATA.image.fallbackSrc}
          alt={CONTACT_CLOSING_DATA.image.alt}
          tone="dark"
          className="ct-closing-img-shell"
          imgClassName="ct-closing-img"
        />
      </div>
      <div className="ct-closing-scrim" aria-hidden="true" />

      <div className="ct-container ct-closing-content">
        <div ref={copyRef} className="ct-closing-copy">
          <h2 className="ct-closing-heading">{CONTACT_CLOSING_DATA.heading}</h2>
          <p className="ct-closing-sub">{CONTACT_CLOSING_DATA.supporting}</p>
        </div>
      </div>
    </section>
  );
}
