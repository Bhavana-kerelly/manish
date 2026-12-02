import { useImperativeHandle, useRef, useState, type Ref } from 'react';
import type { CollagePhotoItem } from './throughMyLensData';

export interface PortfolioImageHandle {
  getParallaxWrapper: () => HTMLDivElement | null;
  getCard: () => HTMLDivElement | null;
}

interface PortfolioImageProps {
  item: CollagePhotoItem;
  ref?: Ref<PortfolioImageHandle>;
}

/**
 * Individual physical-print photograph layer inside the "Through my lens." collage.
 * Isolates outer positioning, middle mouse-parallax wrapper, and inner 3D print card.
 */
export function PortfolioImage({ item, ref }: PortfolioImageProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [imgSrc, setImgSrc] = useState(item.src);
  const [usingFallback, setUsingFallback] = useState(false);

  useImperativeHandle(ref, () => ({
    getParallaxWrapper: () => parallaxRef.current,
    getCard: () => cardRef.current,
  }));

  const handleError = () => {
    if (!usingFallback && item.fallbackSrc) {
      setImgSrc(item.fallbackSrc);
      setUsingFallback(true);
    }
  };

  const imgClasses = [
    'tml-photo-img',
    usingFallback && item.monochromeFallback ? 'tml-photo-img--mono' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`tml-photo-slot tml-photo-slot--${item.id}`}>
      <div ref={parallaxRef} className="tml-photo-parallax">
        <div ref={cardRef} className={`tml-photo-card tml-photo-card--${item.id}`}>
          <img
            src={imgSrc}
            alt={item.alt}
            className={imgClasses}
            loading="lazy"
            decoding="async"
            onError={handleError}
          />
        </div>
      </div>
    </div>
  );
}
