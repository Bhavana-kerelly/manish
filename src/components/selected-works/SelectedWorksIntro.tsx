import { useRef } from 'react';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap } from '@utils/gsap';

/**
 * Section 01 of /work: Spacious editorial introduction on warm ivory (#F5F1EA).
 */
export function SelectedWorksIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const metaRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const scrollBtnRef = useRef<HTMLButtonElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const eyebrowEl = eyebrowRef.current;
      const lines = lineRefs.current.filter((el): el is HTMLSpanElement => el !== null);
      const copyEl = copyRef.current;
      const metas = metaRefs.current.filter((el): el is HTMLSpanElement => el !== null);
      const scrollBtnEl = scrollBtnRef.current;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
          { opacity: 0, y: 14, force3D: true },
          { opacity: 1, y: 0, duration: 0.7, force3D: true },
          0
        );
      }

      if (lines.length > 0) {
        tl.fromTo(
          lines,
          { yPercent: 105, opacity: 0, force3D: true },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.14, force3D: true },
          0.12
        );
      }

      if (copyEl) {
        tl.fromTo(
          copyEl,
          { opacity: 0, y: 18, force3D: true },
          { opacity: 1, y: 0, duration: 0.8, force3D: true },
          0.42
        );
      }

      if (metas.length > 0) {
        tl.fromTo(
          metas,
          { opacity: 0, y: 12, force3D: true },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, force3D: true },
          0.52
        );
      }

      if (scrollBtnEl) {
        tl.fromTo(
          scrollBtnEl,
          { opacity: 0, y: 12, force3D: true },
          { opacity: 1, y: 0, duration: 0.65, force3D: true },
          0.68
        );
      }
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="selected-works-intro"
      className="work-intro"
      aria-label="Selected Works Introduction"
    >
      <div className="work-container work-intro-inner">
        <p ref={eyebrowRef} className="work-eyebrow">
          THE PORTFOLIO
        </p>

        <div className="work-intro-grid">
          <div className="work-intro-primary">
            <h1 className="work-intro-heading">
              <span className="work-line-mask">
                <span
                  ref={(el) => {
                    lineRefs.current[0] = el;
                  }}
                  className="work-line"
                >
                  Selected
                </span>
              </span>
              <span className="work-line-mask">
                <span
                  ref={(el) => {
                    lineRefs.current[1] = el;
                  }}
                  className="work-line"
                >
                  <em>Works.</em>
                </span>
              </span>
            </h1>

            <p ref={copyRef} className="work-intro-copy">
              An evolving collection of photographs shaped by people, perspectives, and the beauty
              of individual expression.
            </p>
          </div>

          <div className="work-intro-meta">
            <span
              ref={(el) => {
                metaRefs.current[0] = el;
              }}
              className="work-intro-meta-line"
            >
              FASHION · PORTRAITS · EDITORIAL
            </span>
            <span
              ref={(el) => {
                metaRefs.current[1] = el;
              }}
              className="work-intro-meta-line work-intro-meta-line--muted"
            >
              HYDERABAD, INDIA
            </span>
          </div>
        </div>

        <button
          ref={scrollBtnRef}
          type="button"
          onClick={() => scrollTo('#featured-photography')}
          className="work-intro-scroll"
          aria-label="Explore the collection"
        >
          <span>EXPLORE THE COLLECTION</span>
          <span className="work-intro-scroll-arrow" aria-hidden="true">
            ↓
          </span>
        </button>
      </div>
    </section>
  );
}
