import { useRef } from 'react';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';
import { PHILOSOPHY_DATA } from './aboutData';

/**
 * Section 02 of /about: Warm ivory editorial typography spread with
 * word-by-word GSAP reveal.
 */
export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const words = wordRefs.current.filter((el): el is HTMLSpanElement => el !== null);
      const ruleEl = ruleRef.current;
      const bodyEl = bodyRef.current;

      if (!sectionEl) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      if (words.length > 0) {
        tl.fromTo(
          words,
          { yPercent: 105, opacity: 0, force3D: true },
          { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.045, force3D: true },
          0
        );
      }

      if (ruleEl) {
        tl.fromTo(
          ruleEl,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.8 },
          0.35
        );
      }

      if (bodyEl) {
        tl.fromTo(
          bodyEl,
          { opacity: 0, y: 20, force3D: true },
          { opacity: 1, y: 0, duration: 0.85, force3D: true },
          0.45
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
      id="about-philosophy"
      className="about-philosophy"
      aria-label="The Photography Philosophy"
    >
      <div className="about-container">
        <p className="about-eyebrow about-eyebrow--dark">{PHILOSOPHY_DATA.label}</p>

        <blockquote className="about-philosophy-quote">
          {PHILOSOPHY_DATA.statementSegments.map((seg, idx) => (
            <span key={idx}>
              <span className="about-word-mask">
                <span
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className="about-word"
                >
                  {seg.italic ? <em>{seg.text}</em> : seg.text}
                </span>
              </span>{' '}
              {seg.breakAfter ? <br className="about-quote-break" /> : null}
            </span>
          ))}
        </blockquote>

        <div className="about-philosophy-footer">
          <span ref={ruleRef} className="about-philosophy-rule" aria-hidden="true" />
          <p ref={bodyRef} className="about-philosophy-body">
            {PHILOSOPHY_DATA.supportingParagraph}
          </p>
        </div>
      </div>
    </section>
  );
}
