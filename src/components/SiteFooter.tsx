import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { ROUTES } from '@utils/routes';
import './final-closing/closing-sections.css';

interface BrandIdentity {
  name: string;
  description: string;
  instagramUrl: string;
}

const BRAND_IDENTITIES: BrandIdentity[] = [
  {
    name: 'MANISH LINGA',
    description: 'Fashion & Portrait Photography',
    instagramUrl: 'https://www.instagram.com/manish_linga_photography/',
  },
  {
    name: 'LIL MOMENTS',
    description: 'Newborn · Maternity · Toddler · Lifestyle',
    instagramUrl: 'https://www.instagram.com/lilmomentsbymanishlinga/',
  },
  {
    name: 'ARTSY STUDIO',
    description: 'Editorial · Campaign · Lookbook Shoots',
    instagramUrl: 'https://www.instagram.com/artsystudio.hyderabad/',
  },
];

/**
 * Closing luxury photography footer uniting all three creative brands:
 * MANISH LINGA, LIL MOMENTS, and ARTSY STUDIO.
 */
export function SiteFooter() {
  const { scrollTo } = useSmoothScroll();
  const currentYear = new Date().getFullYear();

  const handleBackToTop = useCallback(() => {
    scrollTo(0);
  }, [scrollTo]);

  return (
    <footer className="site-footer-section" aria-label="Site footer">
      <div className="site-footer-inner">
        {/* Top Row */}
        <div className="site-footer-top">
          <button
            type="button"
            onClick={handleBackToTop}
            className="site-footer-logo"
            aria-label="Manish Linga — Back to top"
          >
            MANISH LINGA<sup className="site-footer-tm">®</sup>
          </button>

          <p className="site-footer-location">HYDERABAD, INDIA</p>
        </div>

        {/* Middle Row: Three Creative Business Identities */}
        <nav className="site-footer-brands" aria-label="Creative studio brands">
          {BRAND_IDENTITIES.map((brand) => (
            <a
              key={brand.name}
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-brand-card"
              aria-label={`${brand.name} — ${brand.description} on Instagram`}
            >
              <span className="site-footer-brand-name">{brand.name}</span>
              <span className="site-footer-brand-desc">{brand.description}</span>
              <span className="site-footer-ig">
                <span>Instagram</span>
                <span className="site-footer-ig-arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
            </a>
          ))}
        </nav>

        {/* Bottom Row */}
        <div className="site-footer-bottom">
          <p className="site-footer-copy">
            © {currentYear} MANISH LINGA. ALL RIGHTS RESERVED.
          </p>

          <nav className="site-footer-page-links" aria-label="Footer navigation">
            <Link to={ROUTES.HOME} className="site-footer-page-link">
              Home
            </Link>
            <Link to={ROUTES.WORK} className="site-footer-page-link">
              Selected Works
            </Link>
            <Link to={ROUTES.ABOUT} className="site-footer-page-link">
              About
            </Link>
            <Link to={ROUTES.LIL_MOMENTS} className="site-footer-page-link">
              Lil Moments
            </Link>
            <Link to={ROUTES.ARTSY_STUDIO} className="site-footer-page-link">
              Artsy Studio
            </Link>
            <Link to={ROUTES.CONTACT} className="site-footer-page-link">
              Contact
            </Link>
          </nav>

          <div className="site-footer-bottom-right">
            <a
              href="https://www.instagram.com/manish_linga_photography/"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-icon-link"
              aria-label="Manish Linga on Instagram"
            >
              <svg
                className="site-footer-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <span className="site-footer-location">HYDERABAD, INDIA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
