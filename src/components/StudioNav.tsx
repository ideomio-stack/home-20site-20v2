import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Aperiod } from './Aperiod';
import { Spark } from './Spark';

export const DENTAL_URL = '/dental';
export const EXTERNAL_DENTAL_URL = 'https://ideom-dental.vercel.app/dental';

export const MENU_ITEMS: Array<{ label: string; to: string; external?: boolean; isDental?: boolean }> = [
  { label: 'IDEOM DENTAL', to: DENTAL_URL, external: true, isDental: true },
  { label: 'WORK', to: '/work' },
  { label: 'SERVICES', to: '/services' },
  { label: 'ABOUT', to: '/about' },
  { label: 'CONTACT', to: '/contact' },
  { label: 'FREE GUIDE', to: '/free-guide' },
];

export function StudioNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* FULLSCREEN MENU OVERLAY */}
      <div className={`pw-menu-container ${isMenuOpen ? 'is-open' : ''}`}>
        <div
          className="flex items-center justify-between flex-shrink-0"
          style={{
            padding: '24px clamp(20px, 4vw, 60px)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="pw-logo flex items-end leading-none"
            style={{ color: 'var(--main-white)', textDecoration: 'none' }}
          >
            IDEOM<Aperiod color="white" size="0.26em" />
          </Link>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="pw-menu-toggler"
            style={{ color: 'var(--main-white)', background: 'none', border: 'none' }}
          >
            (CLOSE)
          </button>
        </div>

        <nav
          className="flex flex-col justify-center flex-grow pw-overflow"
          style={{ padding: '4vh clamp(20px, 4vw, 60px)' }}
        >
          {MENU_ITEMS.map(({ label, to, external, isDental }, idx) => (
            <div key={label} className="pw-overflow" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              {external ? (
                <a
                  href={to}
                  className="pw-menu-item"
                  style={{
                    color: isDental ? '#176B60' : 'var(--main-white)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    paddingTop: 'clamp(10px, 1.4vh, 18px)',
                    paddingBottom: 'clamp(10px, 1.4vh, 18px)',
                    transitionDelay: isMenuOpen ? `${0.08 + idx * 0.07}s` : '0s',
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{label}</span>
                  <span style={{ fontSize: '0.4em', opacity: isDental ? 0.7 : 0.3, letterSpacing: '0.2em' }}>↗</span>
                </a>
              ) : (
                <Link
                  to={to}
                  className="pw-menu-item"
                  style={{
                    color: 'var(--main-white)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    paddingTop: 'clamp(10px, 1.4vh, 18px)',
                    paddingBottom: 'clamp(10px, 1.4vh, 18px)',
                    transitionDelay: isMenuOpen ? `${0.08 + idx * 0.07}s` : '0s',
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{label}</span>
                  <span style={{ fontSize: '0.4em', opacity: 0.3, letterSpacing: '0.2em' }}>↗</span>
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div
          className="flex items-center justify-between flex-shrink-0"
          style={{
            padding: '20px clamp(20px, 4vw, 60px)',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <a
            href="https://www.linkedin.com/company/just-an-ideom"
            target="_blank"
            rel="noopener noreferrer"
            className="pw-nav"
            style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}
          >
            LINKEDIN
          </a>
          <span className="pw-nav" style={{ color: 'rgba(255,255,255,0.25)' }}>© 2026 IDEOM</span>
        </div>
      </div>

      {/* NAVBAR — fixed, mix-blend-mode:difference */}
      <header
        id="pw-masthead"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '20px clamp(20px, 4vw, 60px)',
          mixBlendMode: 'difference',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pointerEvents: 'none',
        }}
      >
        <Link
          to="/"
          className="pw-logo flex items-end leading-none"
          style={{
            color: 'var(--main-white)',
            textDecoration: 'none',
            pointerEvents: 'auto',
          }}
        >
          IDEOM<Aperiod color="white" size="0.26em" />
        </Link>

        <div style={{ pointerEvents: 'auto' }}>
          <button
            id="pw-menu-btn"
            className="pw-menu-toggler"
            style={{ color: 'var(--main-white)', background: 'none', border: 'none' }}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
          >
            (MENU)
          </button>
        </div>

        <div style={{ pointerEvents: 'auto' }}>
          <a
            href={DENTAL_URL}
            className="pw-nav flex items-end leading-none"
            style={{ color: 'var(--main-white)', textDecoration: 'none', fontStyle: 'normal' }}
          >
            IDEOM DENTAL<Spark />
          </a>
        </div>
      </header>
    </>
  );
}
