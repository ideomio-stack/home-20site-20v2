import React from 'react';
import { Link } from 'react-router-dom';
import { StudioNav } from './components/StudioNav';
import { StudioFooter } from './components/StudioFooter';
import { ServicesMarquee } from './components/ServicesMarquee';
import { Aperiod } from './components/Aperiod';
import { SERVICES_LIST } from './data/servicesList';
import { useProwebScrollAnimations } from './hooks/useProwebScrollAnimations';

export default function Services() {
  useProwebScrollAnimations();

  return (
    <div className="min-h-screen" style={{ background: 'var(--main-grey)', color: 'var(--main-black)' }}>
      <StudioNav />

      <main className="w-full overflow-x-hidden">
        {/* HERO */}
        <section
          className="pw-gutter"
          style={{
            paddingTop: 'clamp(120px, 16vw, 220px)',
            paddingBottom: 'clamp(48px, 6vw, 96px)',
            borderBottom: 'var(--border-heavy)',
          }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="pw-label mb-6 flex items-center gap-2" style={{ opacity: 0.5 }}>
              <Aperiod color="black" size="10px" />
              <span>CAPABILITIES</span>
            </div>

            <h1
              className="pw-title"
              style={{ fontSize: 'clamp(44px, 7.5vw, 128px)', lineHeight: 0.92, letterSpacing: '-0.03em' }}
            >
              What we build —<br />
              and why it <em className="pw-italic" style={{ color: '#666' }}>matters.</em>
            </h1>

            <div
              className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-14 pt-8"
              style={{ borderTop: '1px solid rgba(0,0,0,0.12)' }}
            >
              <p className="pw-body max-w-xl" style={{ fontSize: 'clamp(18px, 1.8vw, 24px)', color: '#555' }}>
                Strategy, creative, and performance media engineered as one cohesive system. No vanity metrics — only work that moves revenue and culture.
              </p>
              <Link
                to="/contact"
                className="pw-submit-btn"
                style={{ fontSize: 'clamp(22px, 2.6vw, 38px)', margin: 0, textDecoration: 'none', whiteSpace: 'nowrap' }}
              >
                Start Project →
              </Link>
            </div>
          </div>
        </section>

        {/* MARQUEE SHOWCASE */}
        <section className="pw-gutter" style={{ paddingTop: 'clamp(48px, 6vw, 80px)', paddingBottom: 'clamp(24px, 4vw, 48px)' }}>
          <div className="max-w-6xl mx-auto">
            <ServicesMarquee />
          </div>
        </section>

        {/* FULL SERVICES BREAKDOWN */}
        <section className="pw-gutter" style={{ paddingTop: 'clamp(40px, 6vw, 80px)', paddingBottom: 'clamp(80px, 10vw, 140px)' }}>
          <div className="max-w-6xl mx-auto">
            <div className="pw-label mb-8" style={{ opacity: 0.45 }}>CORE DISCIPLINES</div>

            <div style={{ borderTop: 'var(--border-heavy)' }}>
              {SERVICES_LIST.map((service) => (
                <div
                  key={service.num}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12"
                  style={{ borderBottom: 'var(--border-heavy)' }}
                >
                  <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                    <div>
                      <div className="pw-label mb-3" style={{ opacity: 0.4 }}>
                        {service.num} · {service.tag}
                      </div>
                      <h2
                        className="pw-section-title"
                        style={{ fontSize: 'clamp(30px, 3.6vw, 52px)', lineHeight: 0.95 }}
                      >
                        {service.title}
                      </h2>
                    </div>
                    <p className="pw-body" style={{ fontSize: '18px', fontStyle: 'italic', color: '#555' }}>
                      {service.hook}
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                    <p className="pw-body" style={{ fontSize: 'clamp(16px, 1.4vw, 20px)', color: '#333', lineHeight: 1.55 }}>
                      {service.body}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 m-0 p-0 list-none">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="text-sm flex items-start gap-2"
                          style={{ color: '#444' }}
                        >
                          <span style={{ fontWeight: 700 }}>—</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3 flex lg:flex-col items-start lg:items-end justify-between gap-4">
                    <Link
                      to="/contact"
                      className="pw-nav inline-flex items-center gap-2 px-5 py-3 hover:bg-black hover:text-white transition-colors"
                      style={{
                        border: '2px solid #000',
                        color: 'var(--main-black)',
                        textDecoration: 'none',
                      }}
                    >
                      GET STARTED →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section
          className="pw-gutter"
          style={{
            background: 'var(--main-black)',
            color: 'var(--main-white)',
            paddingTop: 'clamp(64px, 8vw, 120px)',
            paddingBottom: 'clamp(64px, 8vw, 120px)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
            <div>
              <div className="pw-label mb-4" style={{ opacity: 0.4, color: 'var(--main-white)' }}>
                READY WHEN YOU ARE
              </div>
              <h2
                className="pw-title"
                style={{ fontSize: 'clamp(36px, 5.5vw, 84px)', lineHeight: 0.95, color: 'var(--main-white)' }}
              >
                Let's build something<br />
                that <em className="pw-italic" style={{ color: '#999' }}>compounds.</em>
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="pw-nav px-7 py-4 transition-colors hover:opacity-80"
                style={{
                  background: 'var(--main-white)',
                  color: 'var(--main-black)',
                  textDecoration: 'none',
                }}
              >
                START A PROJECT →
              </Link>
              <Link
                to="/work"
                className="pw-nav px-7 py-4 transition-colors hover:bg-white hover:text-black"
                style={{
                  border: '1px solid rgba(255,255,255,0.35)',
                  color: 'var(--main-white)',
                  textDecoration: 'none',
                }}
              >
                VIEW WORK
              </Link>
            </div>
          </div>
        </section>
      </main>

      <StudioFooter />
    </div>
  );
}
