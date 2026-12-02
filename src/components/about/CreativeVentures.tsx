import { useRef } from 'react';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';
import { CREATIVE_VENTURES_DATA } from './aboutData';
import { ReplaceableImage } from './ReplaceableImage';

/**
 * Section 05 of /about: "BEYOND THE LENS" introducing Manish's two distinct
 * creative ventures — Lil Moments (warm/soft) and Artsy Studio (dark/dramatic).
 */
export function CreativeVentures() {
  const sectionRef = useRef<HTMLElement>(null);
  const lilRef = useRef<HTMLElement>(null);
  const artsyRef = useRef<HTMLElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      [lilRef.current, artsyRef.current].forEach((ventureEl) => {
        if (!ventureEl) return;

        const reveal = () => {
          gsap.fromTo(
            ventureEl,
            { opacity: 0.3, y: 28, force3D: true },
            { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', force3D: true }
          );
        };

        if (ventureEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
          reveal();
          return;
        }

        ScrollTrigger.create({
          trigger: ventureEl,
          start: 'top 86%',
          once: true,
          onEnter: reveal,
          onRefresh: () => {
            if (ventureEl.getBoundingClientRect().top <= window.innerHeight * 0.92) {
              reveal();
            }
          },
        });
      });
    },
    [prefersReducedMotion]
  );

  const { lilMoments, artsyStudio } = CREATIVE_VENTURES_DATA;

  return (
    <section
      ref={sectionRef}
      id="about-ventures"
      className="about-ventures"
      aria-label="Beyond Photography — Lil Moments and Artsy Studio"
    >
      <div className="about-container">
        <header className="about-ventures-header">
          <p className="about-eyebrow about-eyebrow--dark">{CREATIVE_VENTURES_DATA.label}</p>
          <h2 className="about-section-heading">
            {CREATIVE_VENTURES_DATA.headingLines.map((line, index) => (
              <span key={line} className="block">
                {index === 1 ? <em>{line}</em> : line}
              </span>
            ))}
          </h2>
          <p className="about-ventures-supporting">{CREATIVE_VENTURES_DATA.supporting}</p>
        </header>

        {/* Venture 01: LIL MOMENTS (Soft ivory & warm beige) */}
        <article ref={lilRef} className="about-venture about-venture--lil">
          <div className="about-venture-copy">
            <p className="about-eyebrow about-eyebrow--dark">{lilMoments.brand}</p>
            <h3 className="about-venture-tagline">
              {lilMoments.taglineLines.map((line) => (
                <span key={line} className="block">
                  <em>{line}</em>
                </span>
              ))}
            </h3>
            <p className="about-venture-desc">{lilMoments.description}</p>
            <a
              href={lilMoments.href}
              target="_blank"
              rel="noopener noreferrer"
              className="about-text-link"
            >
              <span>{lilMoments.ctaLabel}</span>
              <span className="about-link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>

          <div className="about-venture-media-pair about-venture-media-pair--lil">
            <div className="about-venture-frame about-venture-frame--primary">
              <ReplaceableImage
                src={lilMoments.images[0].src}
                alt={lilMoments.images[0].alt}
                aspectRatio={lilMoments.images[0].aspectRatio}
                tone="light"
              />
            </div>
            <div className="about-venture-frame about-venture-frame--secondary">
              <ReplaceableImage
                src={lilMoments.images[1].src}
                alt={lilMoments.images[1].alt}
                aspectRatio={lilMoments.images[1].aspectRatio}
                tone="light"
              />
            </div>
          </div>
        </article>

        {/* Venture 02: ARTSY STUDIO (Dark charcoal & dramatic stone) */}
        <article ref={artsyRef} className="about-venture about-venture--artsy">
          <div className="about-venture-media-pair about-venture-media-pair--artsy">
            <div className="about-venture-frame about-venture-frame--primary">
              <ReplaceableImage
                src={artsyStudio.images[0].src}
                fallbackSrc={artsyStudio.images[0].fallbackImage}
                alt={artsyStudio.images[0].alt}
                aspectRatio={artsyStudio.images[0].aspectRatio}
                tone="dark"
              />
            </div>
            <div className="about-venture-frame about-venture-frame--secondary">
              <ReplaceableImage
                src={artsyStudio.images[1].src}
                fallbackSrc={artsyStudio.images[1].fallbackImage}
                alt={artsyStudio.images[1].alt}
                aspectRatio={artsyStudio.images[1].aspectRatio}
                tone="dark"
              />
            </div>
          </div>

          <div className="about-venture-copy">
            <p className="about-eyebrow about-eyebrow--champagne">{artsyStudio.brand}</p>
            <h3 className="about-venture-tagline about-venture-tagline--ivory">
              <span className="block">{artsyStudio.taglineLead}</span>
              <span className="block">
                <em>{artsyStudio.taglineEmphasis}</em>
              </span>
            </h3>
            <p className="about-venture-desc about-venture-desc--ivory">
              {artsyStudio.description}
            </p>
            <a
              href={artsyStudio.href}
              target="_blank"
              rel="noopener noreferrer"
              className="about-text-link about-text-link--ivory"
            >
              <span>{artsyStudio.ctaLabel}</span>
              <span className="about-link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
