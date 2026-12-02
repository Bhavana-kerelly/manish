import { useCallback, useEffect, useRef, useState } from 'react';
import { useGsapContext } from '@hooks/useGsapContext';
import { useMediaQuery, useReducedMotion } from '@hooks/useMediaQuery';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { MEDIA_QUERIES } from '@utils/breakpoints';
import { gsap } from '@utils/gsap';
import {
  FloatingPanelGallery,
  type FloatingPanelGalleryHandle,
} from './FloatingPanelGallery';
import { HeroTypography, type HeroTypographyHandle } from './HeroTypography';
import { HERO_MAIN_PORTRAIT } from './immersiveHeroData';
import { OrbitalGraphics, type OrbitalGraphicsHandle } from './OrbitalGraphics';
import './immersive-hero.css';

/**
 * Second section of the Manish Linga website.
 * Warm champagne-ivory editorial hero featuring the centre-right portrait,
 * left-side serif typography, SVG elliptical orbit, and three floating 3D panels.
 */
export function ImmersivePhotographyHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const typographyRef = useRef<HeroTypographyHandle>(null);
  const orbitRef = useRef<OrbitalGraphicsHandle>(null);
  const galleryRef = useRef<FloatingPanelGalleryHandle>(null);

  const [heroImgSrc, setHeroImgSrc] = useState(HERO_MAIN_PORTRAIT.src);
  const [ambientReady, setAmbientReady] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const isDesktop = useMediaQuery(MEDIA_QUERIES.isDesktop);

  const handleNavigateTarget = useCallback(
    (selector: string) => {
      const targetEl = document.querySelector(selector);
      if (targetEl) {
        scrollTo(targetEl);
      }
    },
    [scrollTo]
  );

  useGsapContext(
    sectionRef,
    () => {
      if (prefersReducedMotion) return;

      const sectionEl = sectionRef.current;
      const portraitLayerEl = portraitLayerRef.current;
      const portraitParallaxEl = portraitParallaxRef.current;
      const portraitImgEl = portraitImgRef.current;
      const typo = typographyRef.current;
      const orbit = orbitRef.current;
      const gallery = galleryRef.current;

      if (!sectionEl || !portraitLayerEl || !portraitImgEl || !typo || !orbit || !gallery) {
        return;
      }

      const eyebrowEl = typo.getEyebrow();
      const headingLines = typo.getHeadingLines();
      const dividerEl = typo.getDivider();
      const locationEl = typo.getLocation();
      const scrollCueEl = typo.getScrollIndicator();

      const primaryOrbit = orbit.getPrimaryOrbit();
      const secondaryArc = orbit.getSecondaryArc();
      const orbitNodes = orbit.getNodes();

      const centerLabelEl = gallery.getCenterLabel();
      const panels = gallery.getPanels();

      // Prepare SVG path stroke lengths for progressive draw-in (1.5s–2.2s)
      const preparePathDraw = (path: SVGPathElement | null) => {
        if (!path) return 0;
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        return length;
      };

      preparePathDraw(primaryOrbit);
      preparePathDraw(secondaryArc);

      // Initial resting states prior to ScrollTrigger entry
      gsap.set(portraitLayerEl, { opacity: 0 });
      gsap.set(portraitImgEl, { scale: 1.06, force3D: true });
      if (eyebrowEl) gsap.set(eyebrowEl, { opacity: 0, y: 16 });
      if (headingLines.length > 0) gsap.set(headingLines, { yPercent: 105, opacity: 0 });
      if (dividerEl) gsap.set(dividerEl, { scaleX: 0, opacity: 0 });
      if (locationEl) gsap.set(locationEl, { opacity: 0, y: 12 });
      if (scrollCueEl) gsap.set(scrollCueEl, { opacity: 0, y: 14 });
      if (orbitNodes.length > 0) gsap.set(orbitNodes, { opacity: 0, scale: 0.5, transformOrigin: 'center' });
      if (centerLabelEl) gsap.set(centerLabelEl, { opacity: 0, y: 14 });

      panels.forEach((panel, index) => {
        const root = panel.getRoot();
        const caption = panel.getCaption();
        if (root) {
          const offsetX = index === 0 ? -36 : index === 2 ? 36 : 0;
          const offsetY = index === 1 ? 32 : 16;
          const rotZ = index === 0 ? -4 : index === 2 ? 4 : 0;
          gsap.set(root, {
            opacity: 0,
            x: offsetX,
            y: offsetY,
            scale: 0.94,
            rotateZ: rotZ,
            force3D: true,
          });
        }
        if (caption) {
          gsap.set(caption, { opacity: 0, y: 10 });
        }
      });

      // Choreographed 0.0–3.8s entrance timeline triggered when entering Section 2
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 85%',
          once: true,
        },
        onComplete: () => {
          setAmbientReady(true);
        },
      });

      // 0.0–0.8s: Background & main photograph fade into view
      entranceTl.to(
        portraitLayerEl,
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        0
      );

      // 0.5–1.3s: Main portrait scales 1.06 -> 1; eyebrow fades upward
      entranceTl.to(
        portraitImgEl,
        { scale: 1, duration: 0.9, ease: 'power3.out', force3D: true },
        0.5
      );

      if (eyebrowEl) {
        entranceTl.to(
          eyebrowEl,
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', force3D: true },
          0.55
        );
      }

      // 1.0–1.8s: Heading lines reveal line by line
      if (headingLines.length > 0) {
        entranceTl.to(
          headingLines,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            force3D: true,
          },
          1.0
        );
      }

      // 1.5–2.2s: Rule, location, scroll indicator, and SVG orbital draw-in
      if (dividerEl) {
        entranceTl.to(
          dividerEl,
          { scaleX: 1, opacity: 1, duration: 0.6, ease: 'power3.out' },
          1.45
        );
      }

      if (locationEl) {
        entranceTl.to(
          locationEl,
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', force3D: true },
          1.55
        );
      }

      if (scrollCueEl) {
        entranceTl.to(
          scrollCueEl,
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', force3D: true },
          1.65
        );
      }

      if (primaryOrbit) {
        entranceTl.to(
          primaryOrbit,
          { strokeDashoffset: 0, duration: 0.85, ease: 'power2.inOut' },
          1.5
        );
      }

      if (secondaryArc) {
        entranceTl.to(
          secondaryArc,
          { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' },
          1.6
        );
      }

      if (orbitNodes.length > 0) {
        entranceTl.to(
          orbitNodes,
          { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
          1.85
        );
      }

      // 2.0–3.0s: Three floating panels enter sequentially
      panels.forEach((panel, index) => {
        const root = panel.getRoot();
        if (!root) return;
        entranceTl.to(
          root,
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            rotateZ: 0,
            duration: 0.85,
            ease: 'power3.out',
            force3D: true,
          },
          2.0 + index * 0.2
        );
      });

      // 3.0–3.8s: Panel captions and central THREE CREATIVE WORLDS label fade in
      const captions = panels
        .map((panel) => panel.getCaption())
        .filter((el): el is HTMLDivElement => el !== null);

      if (captions.length > 0) {
        entranceTl.to(
          captions,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            force3D: true,
          },
          3.0
        );
      }

      if (centerLabelEl) {
        entranceTl.to(
          centerLabelEl,
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', force3D: true },
          3.15
        );
      }

      // Gentle vertical scroll depth on portrait while scrolling through Section 2
      if (portraitParallaxEl) {
        gsap.to(portraitParallaxEl, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    [prefersReducedMotion]
  );

  // Ambient floating loops, orbital pulse, and desktop mouse depth after entrance settles
  useEffect(() => {
    if (!ambientReady || prefersReducedMotion) return undefined;

    const sectionEl = sectionRef.current;
    const portraitParallaxEl = portraitParallaxRef.current;
    const orbit = orbitRef.current;
    const gallery = galleryRef.current;

    if (!sectionEl || !orbit || !gallery) return undefined;

    const primaryOrbit = orbit.getPrimaryOrbit();
    const orbitNodes = orbit.getNodes();
    const panels = gallery.getPanels();

    const ctx = gsap.context(() => {
      const floatConfigs = [
        { y: -6, duration: 5.4, delay: 0 },
        { y: -4.5, duration: 6.2, delay: 0.4 },
        { y: -6.5, duration: 5.8, delay: 0.8 },
      ];

      panels.forEach((panel, idx) => {
        const floatEl = panel.getFloatWrapper();
        const cfg = floatConfigs[idx];
        if (floatEl && cfg) {
          gsap.to(floatEl, {
            y: cfg.y,
            duration: cfg.duration,
            delay: cfg.delay,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            force3D: true,
          });
        }
      });

      if (primaryOrbit) {
        gsap.to(primaryOrbit, {
          opacity: 0.65,
          duration: 4.6,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }

      if (orbitNodes.length > 0) {
        gsap.to(orbitNodes, {
          opacity: 0.45,
          scale: 1.25,
          duration: 3.4,
          stagger: { each: 0.65, repeat: -1, yoyo: true },
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    if (!hasFinePointer || !isDesktop) {
      return () => ctx.revert();
    }

    const portraitX = portraitParallaxEl
      ? gsap.quickTo(portraitParallaxEl, 'x', { duration: 1.2, ease: 'power2.out' })
      : null;
    const portraitY = portraitParallaxEl
      ? gsap.quickTo(portraitParallaxEl, 'y', { duration: 1.2, ease: 'power2.out' })
      : null;

    const panelMovers = panels.map((panel, index) => {
      const root = panel.getRoot();
      if (!root) return null;
      const intensityX = index === 1 ? 7 : 14;
      const intensityY = index === 1 ? 5 : 9;
      return {
        intensityX,
        intensityY,
        xTo: gsap.quickTo(root, 'x', { duration: 1.05, ease: 'power2.out' }),
        yTo: gsap.quickTo(root, 'y', { duration: 1.05, ease: 'power2.out' }),
      };
    });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = sectionEl.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      portraitX?.(-nx * 10);
      portraitY?.(-ny * 7);

      panelMovers.forEach((mover) => {
        if (!mover) return;
        mover.xTo(nx * mover.intensityX);
        mover.yTo(ny * mover.intensityY);
      });
    };

    const onPointerLeave = () => {
      portraitX?.(0);
      portraitY?.(0);
      panelMovers.forEach((mover) => {
        mover?.xTo(0);
        mover?.yTo(0);
      });
    };

    sectionEl.addEventListener('pointermove', onPointerMove, { passive: true });
    sectionEl.addEventListener('pointerleave', onPointerLeave);

    return () => {
      sectionEl.removeEventListener('pointermove', onPointerMove);
      sectionEl.removeEventListener('pointerleave', onPointerLeave);
      ctx.revert();
    };
  }, [ambientReady, prefersReducedMotion, hasFinePointer, isDesktop]);

  return (
    <section
      ref={sectionRef}
      id="immersive-hero"
      className="immersive-hero-section"
      aria-label="Manish Linga — Stories told through the art of seeing"
    >
      {/* Layer 1: Warm champagne backdrop & centre-right fashion portrait */}
      <div className="immersive-hero-backdrop" aria-hidden="true" />

      <div ref={portraitLayerRef} className="immersive-hero-portrait-layer">
        <div ref={portraitParallaxRef} className="immersive-hero-portrait-parallax">
          <img
            ref={portraitImgRef}
            src={heroImgSrc}
            alt={HERO_MAIN_PORTRAIT.alt}
            className="immersive-hero-portrait-img"
            loading="lazy"
            decoding="async"
            onError={() => {
              if (heroImgSrc !== HERO_MAIN_PORTRAIT.fallbackSrc) {
                setHeroImgSrc(HERO_MAIN_PORTRAIT.fallbackSrc);
              }
            }}
          />
        </div>
        <div className="immersive-hero-portrait-blend" aria-hidden="true" />
      </div>

      {/* Layer 2: Orbital SVG graphics & left editorial typography */}
      <OrbitalGraphics ref={orbitRef} />
      <HeroTypography
        ref={typographyRef}
        onScrollExplore={() => handleNavigateTarget('#the-frame')}
      />

      {/* Layer 3: Central label & three floating 3D creative-world panels */}
      <FloatingPanelGallery ref={galleryRef} onSelectWorld={handleNavigateTarget} />
    </section>
  );
}
