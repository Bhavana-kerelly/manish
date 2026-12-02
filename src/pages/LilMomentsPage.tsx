import { useCallback, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LilMomentsHero } from '@components/lil-moments/LilMomentsHero';
import { LilMomentsPhilosophy } from '@components/lil-moments/LilMomentsPhilosophy';
import { PhotographyExperiences } from '@components/lil-moments/PhotographyExperiences';
import { LittleMomentsGallery } from '@components/lil-moments/LittleMomentsGallery';
import { PhotographyExperience } from '@components/lil-moments/PhotographyExperience';
import { ParentsNote } from '@components/lil-moments/ParentsNote';
import { PhotographerIntroduction } from '@components/lil-moments/PhotographerIntroduction';
import { LilMomentsCTA } from '@components/lil-moments/LilMomentsCTA';
import { SiteFooter } from '@components/SiteFooter';
import { type LilMomentsCategory } from '@data/lilMoments';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { ROUTES } from '@utils/routes';
import '@components/lil-moments/lil-moments-page.css';

const VALID_CATEGORIES = new Set<Exclude<LilMomentsCategory, 'all'>>([
  'maternity',
  'newborn',
  'toddler',
  'family',
]);

function normalizeCategory(param?: string): LilMomentsCategory {
  if (param && VALID_CATEGORIES.has(param as Exclude<LilMomentsCategory, 'all'>)) {
    return param as Exclude<LilMomentsCategory, 'all'>;
  }
  return 'all';
}

export default function LilMomentsPage() {
  const { category } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();

  const activeCategory = useMemo(() => normalizeCategory(category), [category]);

  useEffect(() => {
    document.title =
      activeCategory === 'all'
        ? 'Lil Moments by Manish Linga — Maternity, Newborn & Family Photography'
        : `Lil Moments (${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}) — Manish Linga`;
  }, [activeCategory]);

  const handleSelectExperience = useCallback(
    (_categoryId: Exclude<LilMomentsCategory, 'all'>, route: string) => {
      navigate(route);
      window.requestAnimationFrame(() => {
        scrollTo('#lm-gallery');
      });
    },
    [navigate, scrollTo]
  );

  const handleSelectGalleryCategory = useCallback(
    (nextCategory: LilMomentsCategory) => {
      if (nextCategory === 'all') {
        navigate(ROUTES.LIL_MOMENTS, { preventScrollReset: true });
      } else {
        navigate(`${ROUTES.LIL_MOMENTS}/${nextCategory}`, { preventScrollReset: true });
      }
    },
    [navigate]
  );

  return (
    <main className="lm-page" aria-label="Lil Moments by Manish Linga">
      <LilMomentsHero />
      <LilMomentsPhilosophy />
      <PhotographyExperiences
        activeCategory={activeCategory}
        onSelectExperience={handleSelectExperience}
      />
      <LittleMomentsGallery
        activeCategory={activeCategory}
        onSelectCategory={handleSelectGalleryCategory}
      />
      <PhotographyExperience />
      <ParentsNote />
      <PhotographerIntroduction />
      <LilMomentsCTA />
      <SiteFooter />
    </main>
  );
}
