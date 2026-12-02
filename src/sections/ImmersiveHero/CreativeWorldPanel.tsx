import { useImperativeHandle, useRef, useState, type Ref } from 'react';
import type { CreativeWorldItem } from './immersiveHeroData';

export interface CreativeWorldPanelHandle {
  getRoot: () => HTMLButtonElement | null;
  getFloatWrapper: () => HTMLDivElement | null;
  getPrintFrame: () => HTMLDivElement | null;
  getImage: () => HTMLImageElement | null;
  getCaption: () => HTMLDivElement | null;
}

interface CreativeWorldPanelProps {
  item: CreativeWorldItem;
  onSelect: (targetSectionId: string) => void;
  ref?: Ref<CreativeWorldPanelHandle>;
}

/**
 * Suspended 3D photographic print panel for one of Manish Linga's three creative worlds.
 * Separates outer entrance/parallax wrapper, inner continuous float wrapper,
 * and 3D perspective print frame so GSAP transforms compose without conflict.
 */
export function CreativeWorldPanel({ item, onSelect, ref }: CreativeWorldPanelProps) {
  const rootRef = useRef<HTMLButtonElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  const [imgSrc, setImgSrc] = useState<string | null>(item.image);

  useImperativeHandle(ref, () => ({
    getRoot: () => rootRef.current,
    getFloatWrapper: () => floatRef.current,
    getPrintFrame: () => printRef.current,
    getImage: () => imgRef.current,
    getCaption: () => captionRef.current,
  }));

  const handleImageError = () => {
    if (item.fallbackImage && imgSrc !== item.fallbackImage) {
      setImgSrc(item.fallbackImage);
      return;
    }
    setImgSrc(null);
  };

  return (
    <button
      ref={rootRef}
      type="button"
      onClick={() => onSelect(item.targetSectionId)}
      className={`immersive-panel immersive-panel--${item.position}`}
      aria-label={`${item.brand} — ${item.descriptionLines.join(' ')}. Explore`}
    >
      <div ref={floatRef} className="immersive-panel-float">
        <div ref={printRef} className="immersive-panel-print">
          {imgSrc ? (
            <img
              ref={imgRef}
              src={imgSrc}
              alt={item.alt}
              className="immersive-panel-img"
              loading="lazy"
              decoding="async"
              onError={handleImageError}
            />
          ) : (
            <div className="immersive-panel-matte" aria-hidden="true" />
          )}
        </div>

        <div ref={captionRef} className="immersive-panel-caption">
          <h3 className="immersive-panel-brand">
            {item.brand}
            {item.trademark ? <sup className="immersive-panel-tm">®</sup> : null}
          </h3>

          <p className="immersive-panel-desc">
            {item.descriptionLines.map((line) => (
              <span key={line} className="immersive-panel-desc-line">
                {line}
              </span>
            ))}
          </p>

          <span className="immersive-panel-cta">
            {item.ctaLabel} <span aria-hidden="true">↗</span>
          </span>
        </div>
      </div>
    </button>
  );
}
