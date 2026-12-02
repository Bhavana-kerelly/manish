import { useEffect, useMemo, useRef, useState } from 'react';
import { ReplaceableImage } from '@components/about/ReplaceableImage';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '@data/portfolio';
import { useGsapContext } from '@hooks/useGsapContext';
import { useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { gsap, ScrollTrigger } from '@utils/gsap';

interface EditorialArchiveProps {
  activeCategory: PortfolioCategory;
  onSelectCategory: (category: PortfolioCategory) => void;
}

/**
 * Section 04 of /work: Irregular exhibition archive with working category filters,
 * varied scroll reveals, subtle parallax, and an understated light-box frame viewer.
 */
export function EditorialArchive({
  activeCategory,
  onSelectCategory,
}: EditorialArchiveProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const { stop, start } = useSmoothScroll();

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  // Pause Lenis scroll and support Escape key while exhibition frame viewer is open
  useEffect(() => {
    if (!activeProject) {
      start();
      return undefined;
    }

    stop();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      start();
    };
  }, [activeProject, stop, start]);

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const items = itemRefs.current.filter((el): el is HTMLElement => el !== null);
      if (items.length === 0) return;

      items.forEach((el, idx) => {
        const fromOffset = idx % 3 === 0 ? { y: 30 } : idx % 3 === 1 ? { x: -20, y: 18 } : { x: 20, y: 18 };
        gsap.fromTo(
          el,
          { opacity: 0.35, ...fromOffset, force3D: true },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    },
    [prefersReducedMotion, activeCategory]
  );

  return (
    <section
      ref={sectionRef}
      id="editorial-archive"
      className="work-archive"
      aria-label="The Editorial Archive"
    >
      <div className="work-container">
        <header className="work-archive-header">
          <div>
            <h2 className="work-section-heading">
              Frames <em>that stay.</em>
            </h2>
            <p className="work-archive-supporting">
              A collection of moments, expressions, and perspectives.
            </p>
          </div>

          <div className="work-archive-filters" role="group" aria-label="Filter works by category">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  aria-pressed={active}
                  className={`work-filter-btn ${active ? 'is-active' : ''}`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </header>

        <div className="work-archive-flow">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`work-archive-item work-archive-item--${project.sizeClass} work-archive-item--slot-${
                (index % 4) + 1
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="work-archive-trigger"
                aria-label={`View ${project.title} — ${project.categoryLabel}`}
              >
                <div className="work-archive-media">
                  <ReplaceableImage
                    src={project.coverImage}
                    fallbackSrc={project.fallbackImage}
                    alt={project.alt}
                    aspectRatio={project.aspectRatio}
                    tone="light"
                    className="work-img-shell"
                    imgClassName="work-img"
                  />
                </div>

                <div className="work-archive-meta">
                  <span className="work-archive-index">{project.index}</span>
                  <span className="work-archive-title">{project.title}</span>
                  <span className="work-archive-cat">{project.categoryLabel}</span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Exhibition light-box detail view */}
      {activeProject ? (
        <div
          className="work-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
        >
          <div className="work-lightbox-dialog" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="work-lightbox-close"
              aria-label="Close photograph viewer"
            >
              CLOSE ✕
            </button>

            <div className="work-lightbox-media">
              <ReplaceableImage
                src={activeProject.coverImage}
                fallbackSrc={activeProject.fallbackImage}
                alt={activeProject.alt}
                aspectRatio={activeProject.aspectRatio}
                tone="dark"
                className="work-lightbox-img-shell"
                imgClassName="work-lightbox-img"
              />
            </div>

            <div className="work-lightbox-info">
              <span className="work-lightbox-cat">
                {activeProject.index} / {activeProject.categoryLabel}
              </span>
              <h3 className="work-lightbox-title">{activeProject.title}</h3>
              <p className="work-lightbox-desc">{activeProject.description}</p>
              {activeProject.location ? (
                <p className="work-lightbox-loc">{activeProject.location}</p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
