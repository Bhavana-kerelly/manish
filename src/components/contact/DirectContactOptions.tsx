import { INSTAGRAM_CHANNELS, STUDIO_DIRECT_CONFIG } from '@data/contactConfig';

/**
 * Section 04 of /contact: Minimal editorial direct-contact channels ("Prefer a direct conversation?").
 * Displays only verified/configured email, phone, and WhatsApp channels alongside official Instagram links.
 */
export function DirectContactOptions() {
  const { email, phone, whatsappNumber } = STUDIO_DIRECT_CONFIG;

  return (
    <section
      id="contact-direct"
      className="ct-direct"
      aria-label="Direct Contact Options"
    >
      <div className="ct-container">
        <header className="ct-direct-header">
          <p className="ct-eyebrow">DIRECT CONVERSATIONS</p>
          <h2 className="ct-section-heading">
            Prefer a direct <em>conversation?</em>
          </h2>
          <p className="ct-section-supporting">
            You can also reach out through the contact channels below.
          </p>
        </header>

        <div className="ct-direct-rows">
          {/* Email Row */}
          <div className="ct-direct-row">
            <div className="ct-direct-label-col">
              <span className="ct-direct-kicker">EMAIL US</span>
              <span className="ct-direct-sub">Studio &amp; Editorial Desk</span>
            </div>
            <div className="ct-direct-value-col">
              {email ? (
                <a href={`mailto:${email}`} className="ct-direct-link">
                  <span>{email}</span>
                  <span className="ct-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : (
                <p className="ct-direct-unconfigured">
                  Direct email address not configured yet (set <code>VITE_STUDIO_EMAIL</code>).
                </p>
              )}
            </div>
          </div>

          {/* Phone & WhatsApp Row */}
          <div className="ct-direct-row">
            <div className="ct-direct-label-col">
              <span className="ct-direct-kicker">LET&apos;S TALK</span>
              <span className="ct-direct-sub">Phone &amp; WhatsApp</span>
            </div>
            <div className="ct-direct-value-col ct-direct-multi">
              {phone ? (
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="ct-direct-link">
                  <span>Call: {phone}</span>
                  <span className="ct-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : null}

              {whatsappNumber ? (
                <a
                  href={`https://wa.me/${whatsappNumber}?text=Hello%20Manish%2C%20I%20would%20like%20to%20discuss%20a%20creative%20project.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-direct-link"
                >
                  <span>WhatsApp Studio</span>
                  <span className="ct-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : null}

              {!phone && !whatsappNumber ? (
                <p className="ct-direct-unconfigured">
                  Direct phone / WhatsApp number not configured yet (set{' '}
                  <code>VITE_STUDIO_PHONE</code> / <code>VITE_WHATSAPP_NUMBER</code>).
                </p>
              ) : null}
            </div>
          </div>

          {/* Instagram Row */}
          <div className="ct-direct-row ct-direct-row--last">
            <div className="ct-direct-label-col">
              <span className="ct-direct-kicker">INSTAGRAM</span>
              <span className="ct-direct-sub">Three Creative Identities</span>
            </div>
            <div className="ct-direct-value-col ct-direct-ig-list">
              {INSTAGRAM_CHANNELS.map((ig) => (
                <a
                  key={ig.handle}
                  href={ig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-direct-ig-item"
                >
                  <span className="ct-direct-ig-brand">{ig.brand}</span>
                  <span className="ct-direct-ig-handle">
                    {ig.handle}{' '}
                    <span className="ct-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
