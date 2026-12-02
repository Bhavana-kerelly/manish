import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';
import { SELECTED_WORKS_DATA } from './aboutData';
import { ReplaceableImage } from './ReplaceableImage';

/**
 * Section 07 of /about: Editorial preview of Manish's portfolio (#29211C)
 * with one dominant work and four varied supporting frames.
 */
export function SelectedWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const workRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const works = workRefs.current.filter((el): el is HTMLAnchorElement => el !== null);
      if (!sectionEl || works.length === 0) return;

      const reveal = () => {
        gsap.fromTo(
          works,
          { opacity: 0.25, y: 26, force3D: true },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', force3D: true }
        );
      };

      if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        reveal();
        return;
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 86%',
        once: true,
        onEnter: reveal,
        onRefresh: () => {
          if (sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
            reveal();
          }
        },
      });
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="about-selected-works"
      className="about-works"
      aria-label="Selected Works"
    >
      <div className="about-container">
        <div className="about-works-header">
          <h2 className="about-section-heading about-section-heading--ivory">
            <span className="block">{SELECTED_WORKS_DATA.headingLead}</span>
            <span className="block">
              <em>{SELECTED_WORKS_DATA.headingEmphasis}</em>
            </span>
          </h2>

          <Link to={SELECTED_WORKS_DATA.ctaTo} className="about-text-link about-text-link--ivory">
            <span>{SELECTED_WORKS_DATA.ctaLabel}</span>
            <span className="about-link-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        <div className="about-works-mosaic">
          {SELECTED_WORKS_DATA.works.map((work, index) => (
            <Link
              key={work.id}
              ref={(el) => {
                workRefs.current[index] = el;
              }}
              to={SELECTED_WORKS_DATA.ctaTo}
              className={`about-work-item about-work-item--${work.id}`}
              aria-label={`${work.index} — ${work.category}`}
            >
              <ReplaceableImage
                src={work.src}
                fallbackSrc={work.fallbackImage}
                alt={work.alt}
                aspectRatio={work.aspectRatio}
                tone="dark"
                className="about-work-img-shell"
              />
              <div className="about-work-caption">
                <span className="about-work-index">{work.index}</span>
                <span className="about-work-category">
                  {work.category} <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
