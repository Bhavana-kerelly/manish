import {
  ARTSY_PROJECT_TYPE_OPTIONS,
  LIL_MOMENTS_INTEREST_OPTIONS,
  LIL_MOMENTS_SESSION_PERIODS,
  MANISH_INTEREST_OPTIONS,
  type ArtsySpecificValues,
  type BrandSpecificState,
  type CreativeIdentityId,
  type LilMomentsSpecificValues,
  type ManishSpecificValues,
} from '@data/contactConfig';

interface BrandSpecificFieldsProps {
  identity: CreativeIdentityId;
  values: BrandSpecificState;
  interestError?: string;
  referenceLinkError?: string;
  onUpdateManish: (patch: Partial<ManishSpecificValues>) => void;
  onUpdateLilMoments: (patch: Partial<LilMomentsSpecificValues>) => void;
  onUpdateArtsy: (patch: Partial<ArtsySpecificValues>) => void;
}

/**
 * Dynamic enquiry fields tailored cleanly to the active creative identity
 * (Manish Linga, Lil Moments, or Artsy Studio).
 */
export function BrandSpecificFields({
  identity,
  values,
  interestError,
  referenceLinkError,
  onUpdateManish,
  onUpdateLilMoments,
  onUpdateArtsy,
}: BrandSpecificFieldsProps) {
  if (identity === 'manish') {
    const manish = values.manish;
    return (
      <div className="ct-dynamic-fields" key="manish-fields">
        <div className="ct-field-group">
          <span className="ct-label">
            Photography Interest <span aria-hidden="true">*</span>
          </span>
          <div className="ct-chip-group" role="group" aria-label="Photography Interest">
            {MANISH_INTEREST_OPTIONS.map((opt) => {
              const active = manish.interest === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onUpdateManish({ interest: opt })}
                  aria-pressed={active}
                  className={`ct-chip ${active ? 'is-selected' : ''}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {interestError ? (
            <p className="ct-error" role="alert">
              {interestError}
            </p>
          ) : null}
        </div>

        <div className="ct-field-row">
          <div className="ct-field">
            <label htmlFor="manish-shoot-date" className="ct-label">
              Preferred Shoot Date <span className="ct-optional">(Optional)</span>
            </label>
            <input
              id="manish-shoot-date"
              type="date"
              value={manish.preferredDate}
              onChange={(e) => onUpdateManish({ preferredDate: e.target.value })}
              className="ct-input"
            />
          </div>

          <div className="ct-field">
            <label htmlFor="manish-additional-details" className="ct-label">
              Additional Details <span className="ct-optional">(Optional)</span>
            </label>
            <input
              id="manish-additional-details"
              type="text"
              value={manish.additionalDetails}
              onChange={(e) => onUpdateManish({ additionalDetails: e.target.value })}
              placeholder="e.g., studio vs. outdoor concept, look count"
              className="ct-input"
            />
          </div>
        </div>
      </div>
    );
  }

  if (identity === 'lil-moments') {
    const lm = values['lil-moments'];
    return (
      <div className="ct-dynamic-fields" key="lil-moments-fields">
        <div className="ct-field-group">
          <span className="ct-label">
            Photography Interest <span aria-hidden="true">*</span>
          </span>
          <div className="ct-chip-group" role="group" aria-label="Lil Moments Session Interest">
            {LIL_MOMENTS_INTEREST_OPTIONS.map((opt) => {
              const active = lm.interest === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onUpdateLilMoments({ interest: opt })}
                  aria-pressed={active}
                  className={`ct-chip ${active ? 'is-selected' : ''}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {interestError ? (
            <p className="ct-error" role="alert">
              {interestError}
            </p>
          ) : null}
        </div>

        <div className="ct-field-row">
          <div className="ct-field">
            <label htmlFor="lm-birth-date" className="ct-label">
              Expected or Baby&apos;s Date of Birth <span className="ct-optional">(Optional)</span>
            </label>
            <input
              id="lm-birth-date"
              type="date"
              value={lm.expectedOrBirthDate}
              onChange={(e) => onUpdateLilMoments({ expectedOrBirthDate: e.target.value })}
              className="ct-input"
            />
          </div>

          <div className="ct-field">
            <label htmlFor="lm-additional-details" className="ct-label">
              Additional Details <span className="ct-optional">(Optional)</span>
            </label>
            <input
              id="lm-additional-details"
              type="text"
              value={lm.additionalDetails}
              onChange={(e) => onUpdateLilMoments({ additionalDetails: e.target.value })}
              placeholder="e.g., baby's age, family members joining"
              className="ct-input"
            />
          </div>
        </div>

        <div className="ct-field-group">
          <span className="ct-label">
            Preferred Session Period <span className="ct-optional">(Optional)</span>
          </span>
          <div className="ct-chip-group" role="group" aria-label="Preferred Session Period">
            {LIL_MOMENTS_SESSION_PERIODS.map((period) => {
              const active = lm.preferredSessionPeriod === period;
              return (
                <button
                  key={period}
                  type="button"
                  onClick={() => onUpdateLilMoments({ preferredSessionPeriod: period })}
                  aria-pressed={active}
                  className={`ct-chip ${active ? 'is-selected' : ''}`}
                >
                  {period}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const artsy = values['artsy-studio'];
  return (
    <div className="ct-dynamic-fields" key="artsy-fields">
      <div className="ct-field-group">
        <span className="ct-label">
          Project Type <span aria-hidden="true">*</span>
        </span>
        <div className="ct-chip-group" role="group" aria-label="Artsy Studio Project Type">
          {ARTSY_PROJECT_TYPE_OPTIONS.map((opt) => {
            const active = artsy.projectType === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => onUpdateArtsy({ projectType: opt })}
                aria-pressed={active}
                className={`ct-chip ${active ? 'is-selected' : ''}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {interestError ? (
          <p className="ct-error" role="alert">
            {interestError}
          </p>
        ) : null}
      </div>

      <div className="ct-field-row">
        <div className="ct-field">
          <label htmlFor="artsy-brand-name" className="ct-label">
            Brand / Company Name <span className="ct-optional">(Optional)</span>
          </label>
          <input
            id="artsy-brand-name"
            type="text"
            value={artsy.brandName}
            onChange={(e) => onUpdateArtsy({ brandName: e.target.value })}
            placeholder="e.g., Label or Studio Name"
            className="ct-input"
          />
        </div>

        <div className="ct-field">
          <label htmlFor="artsy-estimated-date" className="ct-label">
            Estimated Project Date <span className="ct-optional">(Optional)</span>
          </label>
          <input
            id="artsy-estimated-date"
            type="date"
            value={artsy.estimatedDate}
            onChange={(e) => onUpdateArtsy({ estimatedDate: e.target.value })}
            className="ct-input"
          />
        </div>
      </div>

      <div className="ct-field">
        <label htmlFor="artsy-reference-link" className="ct-label">
          Reference or Inspiration Link <span className="ct-optional">(Optional)</span>
        </label>
        <input
          id="artsy-reference-link"
          type="url"
          value={artsy.referenceLink}
          onChange={(e) => onUpdateArtsy({ referenceLink: e.target.value })}
          placeholder="https://..."
          className="ct-input"
          aria-invalid={Boolean(referenceLinkError)}
        />
        {referenceLinkError ? (
          <p className="ct-error" role="alert">
            {referenceLinkError}
          </p>
        ) : null}
      </div>
    </div>
  );
}
