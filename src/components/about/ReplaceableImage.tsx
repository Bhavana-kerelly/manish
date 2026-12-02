import { useState } from 'react';

interface ReplaceableImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  aspectRatio?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  tone?: 'dark' | 'light';
}

/**
 * Editorial image wrapper that loads the primary replaceable asset first,
 * falls back to an existing verified local image if supplied, or renders a
 * clean aspect-locked placeholder indicating the exact replaceable path.
 */
export function ReplaceableImage({
  src,
  fallbackSrc,
  alt,
  aspectRatio,
  priority = false,
  className = '',
  imgClassName = '',
  tone = 'dark',
}: ReplaceableImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string | null>(src);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setCurrentSrc(null);
  };

  return (
    <div
      className={`about-img-shell ${className}`.trim()}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {currentSrc ? (
        <img
          src={currentSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className={`about-img ${imgClassName}`.trim()}
          onError={handleError}
        />
      ) : (
        <div
          className={`about-img-placeholder about-img-placeholder--${tone}`}
          role="img"
          aria-label={alt}
        >
          <span className="about-img-placeholder-path">{src}</span>
        </div>
      )}
    </div>
  );
}
