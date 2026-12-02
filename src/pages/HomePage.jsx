import { FinalCTA } from '@components/FinalCTA';
import { SiteFooter } from '@components/SiteFooter';
import { ThroughMyLensSection } from '@components/ThroughMyLensSection';
import { Hero } from '@sections/Hero/Hero';
import { ImmersivePhotographyHero } from '@sections/ImmersiveHero/ImmersivePhotographyHero';
import { TheEye } from '@sections/TheEye/TheEye';
import { TheFrame } from '@sections/TheFrame/TheFrame';
import { CreativeWorldsShowcase } from '@sections/WorldsShowcase/CreativeWorldsShowcase';

/**
 * Home route entry. Renders all showcase sections followed by FinalCTA and SiteFooter.
 */
export default function HomePage() {
  return (
    <main
      id="main-content"
      data-page="home"
      className="w-full bg-canvas text-ink"
    >
      <Hero />
      <ImmersivePhotographyHero />
      <ThroughMyLensSection />
      <TheFrame />
      <TheEye />
      <CreativeWorldsShowcase />
      <FinalCTA />
      <SiteFooter />
    </main>
  );
}
