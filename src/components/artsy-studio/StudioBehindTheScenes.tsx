import { useRef } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import { STUDIO_BTS_FRAMES } from '@data/artsyStudio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { gsap } from '@utils/gsap';

/**
 * Section 06 of /artsy-studio: Dark architectural studio collage ("Behind every frame.")
 * presenting replaceable studio/lighting/camera/on-set frames without fabricated claims.
 */
export function StudioBehindTheScenes() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<(HTMLElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const frames = frameRefs.current.filter((el): el is HTMLElement => el !== null);
      if (frames.length === 0) return;

      frames.forEach((el, idx) => {
        const btsItem = STUDIO_BTS_FRAMES[idx];
        const mediaWrap = el.querySelector('.artsy-bts-media');

        if (mediaWrap) {
          gsap.fromTo(
            mediaWrap,
            { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.35 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 1.0,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }

        if (btsItem && window.innerWidth >= 768) {
          gsap.to(el, {
            y: btsItem.parallaxOffset,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.15,
            },
          });
        }
      });
    },
    [prefersReducedMotion]
  );

  return (
    <section
      ref={sectionRef}
      id="artsy-inside-studio"
      className="artsy-bts"
      aria-label="Inside Artsy Studio"
    >
      <div className="artsy-container">
        <header className="artsy-bts-header">
          <div className="artsy-bts-title-col">
            <p className="artsy-eyebrow artsy-eyebrow--silver">INSIDE THE STUDIO</p>
            <h2 className="artsy-section-heading artsy-section-heading--light">
              Behind every <em>frame.</em>
            </h2>
          </div>

          <p className="artsy-bts-supporting">
            A glimpse into the creative energy, experimentation, and collaboration behind the
            imagery.
          </p>
        </header>

        <div className="artsy-bts-collage">
          {STUDIO_BTS_FRAMES.map((frame, index) => (
            <figure
              key={frame.id}
              ref={(el) => {
                frameRefs.current[index] = el;
              }}
              className={`artsy-bts-item artsy-bts-item--${frame.slot}`}
            >
              <div className="artsy-bts-media">
                <ReplaceableImage
                  src={frame.src}
                  alt={frame.alt}
                  aspectRatio={frame.aspectRatio}
                  tone="dark"
                  className="artsy-img-shell"
                  imgClassName="artsy-img"
                />
              </div>
              <figcaption className="artsy-bts-caption">
                <span className="artsy-bts-label">{frame.label}</span>
                <span className="artsy-bts-sub">{frame.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
