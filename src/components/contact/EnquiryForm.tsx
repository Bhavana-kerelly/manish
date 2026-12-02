import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandSpecificFields } from '@components/contact/BrandSpecificFields';
import {
  CREATIVE_IDENTITIES,
  INITIAL_BRAND_SPECIFIC_VALUES,
  INITIAL_COMMON_VALUES,
  STUDIO_DIRECT_CONFIG,
  submitStudioEnquiry,
  validateEnquiryForm,
  type ArtsySpecificValues,
  type BrandSpecificState,
  type CommonEnquiryValues,
  type CreativeIdentityId,
  type EnquiryFieldErrors,
  type LilMomentsSpecificValues,
  type ManishSpecificValues,
  type PreferredContactMethod,
  type PreferredContactTime,
  type SubmissionStatus,
} from '@data/contactConfig';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import { ROUTES } from '@utils/routes';

interface EnquiryFormProps {
  selectedIdentity: CreativeIdentityId;
  onChangeIdentity: (id: CreativeIdentityId) => void;
}

const CONTACT_METHODS: { id: PreferredContactMethod; label: string }[] = [
  { id: 'email', label: 'Email' },
  { id: 'phone', label: 'Phone Call' },
  { id: 'whatsapp', label: 'WhatsApp' },
];

const CONTACT_TIMES: { id: PreferredContactTime; label: string }[] = [
  { id: 'morning', label: 'Morning' },
  { id: 'afternoon', label: 'Afternoon' },
  { id: 'evening', label: 'Evening' },
  { id: 'flexible', label: 'Flexible' },
];

/**
 * Section 03 of /contact: Conversion-focused editorial enquiry form with
 * persistent common fields, brand-specific fields, Indian/international validation,
 * and honest configurable submission handling.
 */
export function EnquiryForm({ selectedIdentity, onChangeIdentity }: EnquiryFormProps) {
  const { scrollTo } = useSmoothScroll();

  const [common, setCommon] = useState<CommonEnquiryValues>(INITIAL_COMMON_VALUES);
  const [brandValues, setBrandValues] = useState<BrandSpecificState>(
    INITIAL_BRAND_SPECIFIC_VALUES
  );
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [serverFeedback, setServerFeedback] = useState<string | null>(null);

  const activeBrand =
    CREATIVE_IDENTITIES.find((item) => item.id === selectedIdentity) ?? CREATIVE_IDENTITIES[0];

  const handleIdentitySwitch = (nextId: CreativeIdentityId) => {
    if (nextId === selectedIdentity) return;
    onChangeIdentity(nextId);
    // Clear brand-specific state for the inactive branches while keeping common inputs intact
    setBrandValues((prev) => ({
      ...INITIAL_BRAND_SPECIFIC_VALUES,
      [nextId]: prev[nextId],
    }));
    setErrors((prev) => {
      const { brandInterest: _bi, referenceLink: _rl, ...rest } = prev;
      return rest;
    });
    setServerFeedback(null);
    if (status !== 'idle') setStatus('idle');
  };

  const updateCommon = <K extends keyof CommonEnquiryValues>(
    key: K,
    value: CommonEnquiryValues[K]
  ) => {
    setCommon((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const updateManish = (patch: Partial<ManishSpecificValues>) => {
    setBrandValues((prev) => ({
      ...prev,
      manish: { ...prev.manish, ...patch },
    }));
    if (patch.interest) {
      setErrors((prev) => ({ ...prev, brandInterest: undefined }));
    }
  };

  const updateLilMoments = (patch: Partial<LilMomentsSpecificValues>) => {
    setBrandValues((prev) => ({
      ...prev,
      'lil-moments': { ...prev['lil-moments'], ...patch },
    }));
    if (patch.interest) {
      setErrors((prev) => ({ ...prev, brandInterest: undefined }));
    }
  };

  const updateArtsy = (patch: Partial<ArtsySpecificValues>) => {
    setBrandValues((prev) => ({
      ...prev,
      'artsy-studio': { ...prev['artsy-studio'], ...patch },
    }));
    if (patch.projectType) {
      setErrors((prev) => ({ ...prev, brandInterest: undefined }));
    }
    if (patch.referenceLink !== undefined) {
      setErrors((prev) => ({ ...prev, referenceLink: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const validationErrors = validateEnquiryForm(selectedIdentity, common, brandValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setServerFeedback(null);
    setStatus('submitting');

    const result = await submitStudioEnquiry({
      identity: selectedIdentity,
      identityTitle: activeBrand.title,
      common,
      details: brandValues[selectedIdentity],
      submittedAt: new Date().toISOString(),
      sourceUrl: window.location.href,
    });

    setStatus(result.status);
    setServerFeedback(result.message);
  };

  if (status === 'success') {
    return (
      <section id="contact-form" className="ct-form-section" aria-label="Enquiry confirmation">
        <div className="ct-container ct-form-container">
          <div className="ct-success-panel" role="status" aria-live="polite">
            <p className="ct-eyebrow">ENQUIRY RECEIVED · {activeBrand.title.toUpperCase()}</p>
            <h2 className="ct-section-heading">
              Thank you for <em>reaching out.</em>
            </h2>
            <p className="ct-success-copy">
              Your enquiry has been received. We&apos;ll be in touch soon.
            </p>
            <div className="ct-success-meta">
              <span>Selected Creative Identity:</span>
              <strong>
                {activeBrand.title} ({activeBrand.categoryLabel})
              </strong>
            </div>
            <Link to={ROUTES.HOME} className="ct-btn ct-btn--primary">
              <span>BACK TO HOME</span>
              <span className="ct-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact-form" className="ct-form-section" aria-label="Project Enquiry Form">
      <div className="ct-container ct-form-container">
        <div className="ct-progress" aria-label="Enquiry progress">
          <button
            type="button"
            onClick={() => scrollTo('#contact-worlds')}
            className="ct-progress-step ct-progress-link"
          >
            01 — CHOOSE YOUR EXPERIENCE
          </button>
          <span className="ct-progress-divider" aria-hidden="true" />
          <span className="ct-progress-step is-current">02 — SHARE YOUR DETAILS</span>
        </div>

        <header className="ct-form-header">
          <h2 className="ct-section-heading">
            Tell us a little about your <em>idea.</em>
          </h2>
          <p className="ct-section-supporting">
            A few details will help us understand your requirements and get back to you with the
            right information.
          </p>
        </header>

        {/* Active Creative Identity Switcher (Always visible & switchable) */}
        <div className="ct-active-brand-bar" role="region" aria-label="Selected creative identity">
          <div className="ct-active-brand-info">
            <span className="ct-active-brand-kicker">SELECTED CREATIVE IDENTITY</span>
            <p className="ct-active-brand-name">
              {activeBrand.title} <span>· {activeBrand.categoryLabel}</span>
            </p>
          </div>

          <div className="ct-active-brand-switcher" role="group" aria-label="Change creative identity">
            {CREATIVE_IDENTITIES.map((item) => {
              const active = item.id === selectedIdentity;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleIdentitySwitch(item.id)}
                  aria-pressed={active}
                  className={`ct-brand-switch-btn ${active ? 'is-active' : ''}`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="ct-form">
          <div className="ct-field-row">
            <div className="ct-field">
              <label htmlFor="contact-full-name" className="ct-label">
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-full-name"
                type="text"
                autoComplete="name"
                required
                value={common.fullName}
                onChange={(e) => updateCommon('fullName', e.target.value)}
                placeholder="e.g., Ananya Sharma"
                className="ct-input"
                aria-invalid={Boolean(errors.fullName)}
              />
              {errors.fullName ? (
                <p className="ct-error" role="alert">
                  {errors.fullName}
                </p>
              ) : null}
            </div>

            <div className="ct-field">
              <label htmlFor="contact-email" className="ct-label">
                Email Address <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                value={common.email}
                onChange={(e) => updateCommon('email', e.target.value)}
                placeholder="you@domain.com"
                className="ct-input"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? (
                <p className="ct-error" role="alert">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="ct-field-row">
            <div className="ct-field">
              <label htmlFor="contact-phone" className="ct-label">
                Phone Number <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                required
                value={common.phone}
                onChange={(e) => updateCommon('phone', e.target.value)}
                placeholder="+91 98765 43210"
                className="ct-input"
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone ? (
                <p className="ct-error" role="alert">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div className="ct-field">
              <span className="ct-label">
                Preferred Contact Method <span className="ct-optional">(Optional)</span>
              </span>
              <div className="ct-chip-group" role="group" aria-label="Preferred Contact Method">
                {CONTACT_METHODS.map((method) => {
                  const active = common.preferredContactMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() =>
                        updateCommon('preferredContactMethod', active ? '' : method.id)
                      }
                      aria-pressed={active}
                      className={`ct-chip ${active ? 'is-selected' : ''}`}
                    >
                      {method.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="ct-field-group">
            <span className="ct-label">
              Preferred Contact Time <span className="ct-optional">(Optional)</span>
            </span>
            <div className="ct-chip-group" role="group" aria-label="Preferred Contact Time">
              {CONTACT_TIMES.map((time) => {
                const active = common.preferredContactTime === time.id;
                return (
                  <button
                    key={time.id}
                    type="button"
                    onClick={() => updateCommon('preferredContactTime', active ? '' : time.id)}
                    aria-pressed={active}
                    className={`ct-chip ${active ? 'is-selected' : ''}`}
                  >
                    {time.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic brand-specific fields */}
          <BrandSpecificFields
            identity={selectedIdentity}
            values={brandValues}
            interestError={errors.brandInterest}
            referenceLinkError={errors.referenceLink}
            onUpdateManish={updateManish}
            onUpdateLilMoments={updateLilMoments}
            onUpdateArtsy={updateArtsy}
          />

          <div className="ct-field">
            <label htmlFor="contact-message" className="ct-label">
              {selectedIdentity === 'artsy-studio'
                ? 'Project Description'
                : 'Message / Project Description'}{' '}
              <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={common.message}
              onChange={(e) => updateCommon('message', e.target.value)}
              placeholder="Share your vision, timing, location in Hyderabad or beyond, and any references you have in mind."
              className="ct-textarea"
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message ? (
              <p className="ct-error" role="alert">
                {errors.message}
              </p>
            ) : null}
          </div>

          {serverFeedback && (status === 'error' || status === 'unconfigured') ? (
            <div
              className={`ct-status-banner ct-status-banner--${status}`}
              role="alert"
            >
              <strong>
                {status === 'unconfigured'
                  ? 'Live Submission Configuration Required'
                  : 'Unable to Send Enquiry'}
              </strong>
              <p>{serverFeedback}</p>
            </div>
          ) : null}

          <div className="ct-form-submit-row">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="ct-btn ct-btn--primary ct-btn--submit"
            >
              <span>
                {status === 'submitting' ? 'SENDING ENQUIRY...' : 'SEND YOUR ENQUIRY'}
              </span>
              {status !== 'submitting' ? (
                <span className="ct-arrow" aria-hidden="true">
                  ↗
                </span>
              ) : null}
            </button>

            <p className="ct-privacy-note">
              We&apos;ll use your information only to respond to your enquiry.
            </p>
            {!STUDIO_DIRECT_CONFIG.contactEndpoint ? (
              <p className="ct-config-hint">
                Integration note: set <code>VITE_CONTACT_ENDPOINT</code> to enable live form
                delivery.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
