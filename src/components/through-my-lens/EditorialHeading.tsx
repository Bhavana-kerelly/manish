import { useImperativeHandle, useRef, type Ref } from 'react';

export interface EditorialHeadingHandle {
  getHeadingLines: () => HTMLElement[];
  getDescription: () => HTMLParagraphElement | null;
  getCta: () => HTMLButtonElement | null;
}

interface EditorialHeadingProps {
  onViewPortfolio: () => void;
  ref?: Ref<EditorialHeadingHandle>;
}

/**
 * Left-aligned editorial typography block for "Through my lens."
 */
export function EditorialHeading({ onViewPortfolio, ref }: EditorialHeadingProps) {
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useImperativeHandle(ref, () => ({
    getHeadingLines: () => lineRefs.current.filter((el): el is HTMLSpanElement => el !== null),
    getDescription: () => descRef.current,
    getCta: () => ctaRef.current,
  }));

  return (
    <div className="tml-editorial-copy">
      <h2 className="tml-heading">
        <span className="tml-line-mask">
          <span
            ref={(el) => {
              lineRefs.current[0] = el;
            }}
            className="tml-line"
          >
            Through
          </span>
        </span>
        <span className="tml-line-mask">
          <span
            ref={(el) => {
              lineRefs.current[1] = el;
            }}
            className="tml-line"
          >
            <em>my lens.</em>
          </span>
        </span>
      </h2>

      <p ref={descRef} className="tml-description">
        A collection of moments, emotions and stories.
      </p>

      <button
        ref={ctaRef}
        type="button"
        onClick={onViewPortfolio}
        className="tml-cta"
      >
        <span>View Portfolio</span>
        <span className="tml-cta-arrow" aria-hidden="true">
          ↗
        </span>
      </button>
    </div>
  );
}
