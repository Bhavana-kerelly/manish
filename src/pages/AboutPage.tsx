import { AboutCTA } from '@components/about/AboutCTA';
import { AboutHero } from '@components/about/AboutHero';
import { BehindTheScenes } from '@components/about/BehindTheScenes';
import { CreativeJourney } from '@components/about/CreativeJourney';
import { CreativeVentures } from '@components/about/CreativeVentures';
import { PersonalIntroduction } from '@components/about/PersonalIntroduction';
import { PhilosophySection } from '@components/about/PhilosophySection';
import { SelectedWorks } from '@components/about/SelectedWorks';
import { SiteFooter } from '@components/SiteFooter';
import '@components/about/about.css';

/**
 * Complete About Manish editorial experience (/about).
 * Reuses shared Navbar (from App.jsx), FinalCTA (via AboutCTA), SiteFooter,
 * and existing Lenis + GSAP ScrollTrigger foundation.
 */
export default function AboutPage() {
  return (
    <main id="main-content" data-page="about" className="about-page">
      <AboutHero />
      <PhilosophySection />
      <PersonalIntroduction />
      <CreativeJourney />
      <CreativeVentures />
      <BehindTheScenes />
      <SelectedWorks />
      <AboutCTA />
      <SiteFooter />
    </main>
  );
}
