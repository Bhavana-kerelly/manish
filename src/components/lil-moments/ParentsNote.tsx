import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { PARENTS_NOTE_DATA } from '@data/lilMoments';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 06 of /lil-moments: Warm beige emotional note addressed to parents.
 */
export function ParentsNote() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const contentEl = contentRef.current;
      const mediaEl = mediaRef.current;
      if (!sectionEl) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      if (mediaEl) {
        tl.fromTo(
          mediaEl,
          { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.1 },
          0
        );
      }

      if (contentEl) {
        tl.fromTo(
          contentEl,
          { opacity: 0.25, y: 24, force3D: true },
          { opacity: 1, y: 0, duration: 0.9, force3D: true },
          0.18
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
      id="lm-parents-note"
      className="lm-parents-note"
      aria-label="A Note for Parents"
    >
      <div className="lm-container lm-parents-grid">
        <div ref={mediaRef} className="lm-parents-media">
          <ReplaceableImage
            src={PARENTS_NOTE_DATA.image.src}
            alt={PARENTS_NOTE_DATA.image.alt}
            aspectRatio={PARENTS_NOTE_DATA.image.aspectRatio}
            tone="light"
            className="lm-img-shell"
            imgClassName="lm-img"
          />
        </div>

        <div ref={contentRef} className="lm-parents-copy">
          <p className="lm-eyebrow">A NOTE FOR PARENTS</p>
          <h2 className="lm-parents-heading">
            {PARENTS_NOTE_DATA.headingStart}
            <em>{PARENTS_NOTE_DATA.headingEmphasis}</em>
          </h2>

          <div className="lm-parents-body">
            {PARENTS_NOTE_DATA.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <p className="lm-parents-accent">{PARENTS_NOTE_DATA.accentNote}</p>
        </div>
      </div>
    </section>
  );
}
