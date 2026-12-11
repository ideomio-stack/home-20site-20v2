import React from 'react';
import { Link } from 'react-router-dom';
import { Aperiod } from './Aperiod';

export function StudioFooter() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: 'var(--main-black)', color: 'var(--main-white)', paddingBottom: 0 }}>
      {/* Footer body */}
      <div className="pw-gutter" style={{ paddingTop: 40, paddingBottom: 40 }}>
        <div className="max-w-6xl mx-auto">

          {/* Top row */}
          <div className="pw-f-top-row" style={{ borderBottom: 'var(--border-heavy-white)', marginBottom: 60 }}>
            <span>IDEOM<Aperiod color="white" size="0.18em" /></span>
            <a
              href="#top"
              onClick={scrollToTop}
              className="pw-nav"
              style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}
            >
              ↑ BACK TO TOP
            </a>
          </div>

          {/* Two columns below the rule */}
          <div className="pw-address-grid">
            <div>
              <h4>IDEOM STUDIO</h4>
              <a
                href="https://www.linkedin.com/company/just-an-ideom"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--main-white)',
                  textDecoration: 'none',
                  display: 'inline-block',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                }}
              >
                LINKEDIN
              </a>
            </div>
            <div>
              <h4>GET IN TOUCH</h4>
              <div className="flex flex-col gap-2">
                <a href="tel:+16479695294" style={{ color: 'var(--main-white)', textDecoration: 'none' }}>
                  +1 647-969-5294
                </a>
                <a href="mailto:info@ideom.io" style={{ color: 'var(--main-white)', textDecoration: 'none' }}>
                  info@ideom.io
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 30, marginTop: 10 }}
          >
            <p className="pw-label" style={{ opacity: 0.3, color: 'var(--main-white)' }}>
              © 2026 IDEOM DIGITAL MARKETING. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-8">
              <Link to="/privacy-policy" className="pw-label" style={{ opacity: 0.3, color: 'var(--main-white)', textDecoration: 'none' }}>
                PRIVACY POLICY
              </Link>
              <Link to="/terms-of-service" className="pw-label" style={{ opacity: 0.3, color: 'var(--main-white)', textDecoration: 'none' }}>
                TERMS
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Full-width brand marquee flush at bottom, ~1/5th cropped off */}
      <div className="pw-marquee-row" style={{ overflow: 'hidden' }}>
        <div className="pw-marquee-inner">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              style={{
                color: 'var(--main-white)',
                lineHeight: 0.85,
                transform: 'translateY(20%)',
              }}
            >
              IDEOM
              <span style={{ display: 'inline-flex', alignItems: 'center', margin: '0 1vw 0 4vw', transform: 'none' }}>
                <Aperiod color="white" size="0.35em" />
              </span>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
