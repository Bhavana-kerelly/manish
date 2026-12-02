import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { STUDIO_INTRO_DATA } from '@data/artsyStudio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap, ScrollTrigger } from '@utils/gsap';

/**
 * Section 02 of /artsy-studio: Editorial manifesto ("More than a studio.")
 * paired with an asymmetrical three-image shoot collage and configurable focus areas.
 */
export function StudioIntroduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const capRefs = useRef<(HTMLLIElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const headingEl = headingRef.current;
      const descEl = descRef.current;
      const caps = capRefs.current.filter((el): el is HTMLLIElement => el !== null);
      const medias = mediaRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (!sectionEl) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });

      if (headingEl) {
        tl.fromTo(
          headingEl,
          { opacity: 0.25, y: 28, force3D: true },
          { opacity: 1, y: 0, duration: 0.95, force3D: true },
          0
        );
      }

      if (descEl) {
        tl.fromTo(
          descEl,
          { opacity: 0.25, y: 18, force3D: true },
          { opacity: 1, y: 0, duration: 0.85, force3D: true },
          0.16
        );
      }

      if (caps.length > 0) {
        tl.fromTo(
          caps,
          { opacity: 0.2, y: 14, force3D: true },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, force3D: true },
          0.28
        );
      }

      if (medias.length > 0) {
        tl.fromTo(
          medias,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.35 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.0, stagger: 0.16 },
          0.2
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
      id="artsy-intro"
      className="artsy-intro"
      aria-label="What is Artsy Studio"
    >
      <div className="artsy-container">
        <div className="artsy-intro-top">
          <div className="artsy-intro-copy-col">
            <p className="artsy-eyebrow">{STUDIO_INTRO_DATA.eyebrow}</p>
            <h2 ref={headingRef} className="artsy-intro-heading">
              {STUDIO_INTRO_DATA.headingLineOne}{' '}
              <span className="artsy-intro-heading-break">
                {STUDIO_INTRO_DATA.headingLineTwo}
                <em>{STUDIO_INTRO_DATA.headingEmphasis}</em>
              </span>
            </h2>
          </div>

          <div className="artsy-intro-side-col">
            <p ref={descRef} className="artsy-intro-desc">
              {STUDIO_INTRO_DATA.description}
            </p>

            <div className="artsy-intro-capabilities">
              <span className="artsy-intro-cap-note">{STUDIO_INTRO_DATA.capabilitiesNotice}</span>
              <ul className="artsy-cap-list">
                {STUDIO_INTRO_DATA.capabilities.map((cap, idx) => (
                  <li
                    key={cap.number}
                    ref={(el) => {
                      capRefs.current[idx] = el;
                    }}
                    className="artsy-cap-item"
                  >
                    <span className="artsy-cap-num">{cap.number}</span>
                    <span className="artsy-cap-dash" aria-hidden="true">
                      —
                    </span>
                    <span className="artsy-cap-title">{cap.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="artsy-intro-collage">
          <figure
            ref={(el) => {
              mediaRefs.current[0] = el as HTMLDivElement | null;
            }}
            className="artsy-intro-frame artsy-intro-frame--wide"
          >
            <ReplaceableImage
              src={STUDIO_INTRO_DATA.images.wide.src}
              alt={STUDIO_INTRO_DATA.images.wide.alt}
              aspectRatio={STUDIO_INTRO_DATA.images.wide.aspectRatio}
              tone="light"
              className="artsy-img-shell"
              imgClassName="artsy-img"
            />
            <figcaption className="artsy-frame-caption">
              {STUDIO_INTRO_DATA.images.wide.caption}
            </figcaption>
          </figure>

          <figure
            ref={(el) => {
              mediaRefs.current[1] = el as HTMLDivElement | null;
            }}
            className="artsy-intro-frame artsy-intro-frame--detail"
          >
            <ReplaceableImage
              src={STUDIO_INTRO_DATA.images.detail.src}
              alt={STUDIO_INTRO_DATA.images.detail.alt}
              aspectRatio={STUDIO_INTRO_DATA.images.detail.aspectRatio}
              tone="light"
              className="artsy-img-shell"
              imgClassName="artsy-img"
            />
            <figcaption className="artsy-frame-caption">
              {STUDIO_INTRO_DATA.images.detail.caption}
            </figcaption>
          </figure>

          <figure
            ref={(el) => {
              mediaRefs.current[2] = el as HTMLDivElement | null;
            }}
            className="artsy-intro-frame artsy-intro-frame--bts"
          >
            <ReplaceableImage
              src={STUDIO_INTRO_DATA.images.bts.src}
              alt={STUDIO_INTRO_DATA.images.bts.alt}
              aspectRatio={STUDIO_INTRO_DATA.images.bts.aspectRatio}
              tone="light"
              className="artsy-img-shell"
              imgClassName="artsy-img"
            />
            <figcaption className="artsy-frame-caption">
              {STUDIO_INTRO_DATA.images.bts.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
