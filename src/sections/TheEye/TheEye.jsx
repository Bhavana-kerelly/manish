import './the-eye.css';

const PORTRAIT_SRC = '/assets/manish/portrait/manish-portrait.jpg';

/**
 * THE EYE — Introduces Manish Linga behind the camera.
 * Renders immediately at full visibility without ScrollTrigger hiding.
 */
export function TheEye() {
  return (
    <section
      id="the-eye"
      className="the-eye-section"
      aria-label="The Eye — Manish Linga"
    >
      <div className="the-eye-grid">
        <header className="the-eye-heading">
          <h2 className="the-eye-title">
            <span className="the-eye-title-line">THE</span>
            <span className="the-eye-title-line the-eye-title-line--offset">EYE</span>
          </h2>
        </header>

        <div className="the-eye-portrait-wrap">
          <img
            src={PORTRAIT_SRC}
            alt="Manish Linga, fashion and portrait photographer"
            width={1024}
            height={1024}
            className="the-eye-portrait-img"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="the-eye-details">
          <div className="the-eye-identity">
            <p className="the-eye-name">MANISH LINGA</p>
            <p className="the-eye-role">FASHION &amp; PORTRAIT PHOTOGRAPHER</p>
            <p className="the-eye-location">HYDERABAD</p>
          </div>

          <div className="the-eye-statement">
            <p>Every frame begins with observation.</p>
            <p className="the-eye-statement-lines">
              <span>The light.</span>
              <span>The gesture.</span>
              <span>The moment before the moment.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
