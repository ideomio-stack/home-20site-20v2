import React from 'react';
import { StudioNav } from './components/StudioNav';
import { StudioFooter } from './components/StudioFooter';
import { ContactSection } from './components/ContactSection';
import { Aperiod } from './components/Aperiod';
import { useProwebScrollAnimations } from './hooks/useProwebScrollAnimations';

export default function Contact() {
  useProwebScrollAnimations();

  return (
    <div className="min-h-screen" style={{ background: 'var(--main-grey)', color: 'var(--main-black)' }}>
      <StudioNav />

      <main className="w-full overflow-x-hidden">
        {/* Top studio intro bar */}
        <section
          className="pw-gutter"
          style={{
            paddingTop: 'clamp(120px, 14vw, 180px)',
            paddingBottom: 'clamp(32px, 4vw, 56px)',
            borderBottom: 'var(--border-heavy)',
          }}
        >
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="pw-label mb-5 flex items-center gap-2" style={{ opacity: 0.5 }}>
                <Aperiod color="black" size="10px" />
                <span>CONTACT IDEOM STUDIO</span>
              </div>
              <h1
                className="pw-title"
                style={{ fontSize: 'clamp(44px, 7vw, 112px)', lineHeight: 0.92, letterSpacing: '-0.03em' }}
              >
                Let's make something<br />
                that <em className="pw-italic" style={{ color: '#666' }}>matters.</em>
              </h1>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2">
              <span className="pw-label" style={{ opacity: 0.4 }}>DIRECT</span>
              <a
                href="mailto:info@ideom.io"
                className="pw-section-title hover:opacity-60 transition-opacity"
                style={{ fontSize: 'clamp(22px, 2.5vw, 34px)', color: 'var(--main-black)', textDecoration: 'none' }}
              >
                info@ideom.io →
              </a>
              <a
                href="tel:+16479695294"
                className="pw-nav hover:opacity-60 transition-opacity"
                style={{ color: '#555', textDecoration: 'none' }}
              >
                +1 647-969-5294
              </a>
            </div>
          </div>
        </section>

        {/* Two-path studio contact & booking layout */}
        <ContactSection />
      </main>

      <StudioFooter />
    </div>
  );
}
