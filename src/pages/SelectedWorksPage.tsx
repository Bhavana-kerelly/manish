import { useCallback, useState } from 'react';
import { FinalCTA } from '@components/FinalCTA';
import { CreativeWorlds } from '@components/selected-works/CreativeWorlds';
import { EditorialArchive } from '@components/selected-works/EditorialArchive';
import { FeaturedPhotography } from '@components/selected-works/FeaturedPhotography';
import { FullBleedPhotography } from '@components/selected-works/FullBleedPhotography';
import { PhotographyCollections } from '@components/selected-works/PhotographyCollections';
import { SelectedWorksIntro } from '@components/selected-works/SelectedWorksIntro';
import { SiteFooter } from '@components/SiteFooter';
import type { PortfolioCategory } from '@data/portfolio';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import '@components/selected-works/selected-works.css';

/**
 * Selected Works exhibition page (/work).
 * Reuses shared Navbar (from App.jsx), FinalCTA, SiteFooter, and Lenis/GSAP setup.
 */
export default function SelectedWorksPage() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const { scrollTo } = useSmoothScroll();

  const handleSelectCollection = useCallback(
    (category: PortfolioCategory) => {
      setActiveCategory(category);
      const archiveEl = document.querySelector('#editorial-archive');
      if (archiveEl) {
        scrollTo(archiveEl);
      }
    },
    [scrollTo]
  );

  return (
    <main id="main-content" data-page="work" className="work-page">
      <SelectedWorksIntro />
      <FeaturedPhotography />
      <PhotographyCollections
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCollection}
      />
      <EditorialArchive
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <FullBleedPhotography />
      <CreativeWorlds />
      <FinalCTA
        contactHeadingLines={['Have a story', 'in mind?']}
        contactSupporting="Let's create something meaningful together."
        contactCtaLabel="START A CONVERSATION"
        contactTo="/contact"
      />
      <SiteFooter />
    </main>
  );
}
