import { useCallback, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArtsyHero } from '@components/artsy-studio/ArtsyHero';
import { StudioIntroduction } from '@components/artsy-studio/StudioIntroduction';
import { CreativeOfferings } from '@components/artsy-studio/CreativeOfferings';
import { SelectedCreativeWork } from '@components/artsy-studio/SelectedCreativeWork';
import { CreativeProcess } from '@components/artsy-studio/CreativeProcess';
import { StudioBehindTheScenes } from '@components/artsy-studio/StudioBehindTheScenes';
import { CreativeAudience } from '@components/artsy-studio/CreativeAudience';
import { StudioIntroductionToManish } from '@components/artsy-studio/StudioIntroductionToManish';
import { ArtsyCTA } from '@components/artsy-studio/ArtsyCTA';
import { SiteFooter } from '@components/SiteFooter';
import { type ArtsyCategory } from '@data/artsyStudio';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { ROUTES } from '@utils/routes';
import '@components/artsy-studio/artsy-studio-page.css';

const VALID_CATEGORIES = new Set<Exclude<ArtsyCategory, 'all'>>([
  'editorial',
  'campaigns',
  'lookbooks',
]);

function normalizeCategory(param?: string): ArtsyCategory {
  if (param && VALID_CATEGORIES.has(param as Exclude<ArtsyCategory, 'all'>)) {
    return param as Exclude<ArtsyCategory, 'all'>;
  }
  return 'all';
}

export default function ArtsyStudioPage() {
  const { category } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();

  const activeCategory = useMemo(() => normalizeCategory(category), [category]);

  useEffect(() => {
    document.title =
      activeCategory === 'all'
        ? 'Artsy Studio Hyderabad — Fashion Editorial, Campaigns & Lookbooks'
        : `Artsy Studio (${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}) — Hyderabad`;
  }, [activeCategory]);

  const handleSelectOffering = useCallback(
    (_categoryId: Exclude<ArtsyCategory, 'all'>, route: string) => {
      navigate(route, { preventScrollReset: true });
      window.requestAnimationFrame(() => {
        scrollTo('#artsy-selected-work');
      });
    },
    [navigate, scrollTo]
  );

  const handleSelectGalleryCategory = useCallback(
    (nextCategory: ArtsyCategory) => {
      if (nextCategory === 'all') {
        navigate(ROUTES.ARTSY_STUDIO, { preventScrollReset: true });
      } else {
        navigate(`${ROUTES.ARTSY_STUDIO}/${nextCategory}`, { preventScrollReset: true });
      }
    },
    [navigate]
  );

  return (
    <main className="artsy-page" aria-label="Artsy Studio Hyderabad">
      <ArtsyHero />
      <StudioIntroduction />
      <CreativeOfferings
        activeCategory={activeCategory}
        onSelectOffering={handleSelectOffering}
      />
      <SelectedCreativeWork
        activeCategory={activeCategory}
        onSelectCategory={handleSelectGalleryCategory}
      />
      <CreativeProcess />
      <StudioBehindTheScenes />
      <CreativeAudience />
      <StudioIntroductionToManish />
      <ArtsyCTA />
      <SiteFooter />
    </main>
  );
}
