import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CASE_STUDIES } from '../data/siteData';

// No image overrides needed — siteData.ts has correct images

/**
 * CaseStudySlider — proweb editorial card style:
 * - Full-bleed images, sharp corners
 * - 4px border dividers
 * - Metric number overlay (proweb italic stat style)
 * - Hover: full-colour reveal from monochrome treatment
 * - Tags in pw-label style
 */
export function CaseStudySlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx(i => (i + 1) % CASE_STUDIES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featured = CASE_STUDIES[activeIdx];
  const featuredImg = featured.image;

  return (
    <section className="py-0 overflow-hidden bg-transparent">
      <div
        className="max-w-6xl mx-auto"
        style={{
          paddingLeft: 'clamp(20px, 4vw, 60px)',
          paddingRight: 'clamp(20px, 4vw, 60px)',
          paddingTop: 'clamp(40px, 5vw, 80px)',
          paddingBottom: 'clamp(40px, 5vw, 80px)',
        }}
      >
        {/* Section header */}
        <div
          className="flex items-end justify-between pb-6 mb-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.12)' }}
        >
          <div>
            <span className="pw-label" style={{ color: 'rgba(255,255,255,0.35)', display: 'block', marginBottom: 12 }}>
              PROVEN AT SCALE
            </span>
            <h2
              style={{
                fontFamily: 'var(--main-title-fam)',
                fontWeight: 900,
                fontSize: 'clamp(32px, 5vw, 80px)',
                lineHeight: 0.95,
                letterSpacing: '-0.04em',
                color: 'var(--main-white)',
                margin: 0,
              }}
            >
              Results<br />
              <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.3)' }}>that compound.</em>
            </h2>
          </div>
          {/* Dot nav */}
          <div className="flex gap-3 pb-2">
            {CASE_STUDIES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                aria-label={`Case study ${i + 1}`}
                style={{
                  width: i === activeIdx ? 28 : 8,
                  height: 8,
                  background: i === activeIdx ? 'var(--main-white)' : 'rgba(255,255,255,0.2)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.6s cubic-bezier(0.5, 1, 0.89, 1)',
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* Featured large card */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.12)' }}
        >
          {/* Image */}
          <motion.div
            key={`img-${activeIdx}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.5, 1, 0.89, 1] }}
            className="relative overflow-hidden"
            style={{ aspectRatio: width < 1024 ? '16/9' : (featured.id === 3 ? '16/10' : '4/3') }}
          >
            <img
              src={featuredImg}
              alt={featured.title}
              className="w-full h-full"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
                background: '#111',
              }}
            />
            {/* Metric overlay */}
            <div
              className="absolute bottom-0 left-0 right-0 flex items-end justify-between"
              style={{ padding: 'clamp(16px, 3%, 32px)', background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)' }}
            >
              <span
                className="pw-italic"
                style={{
                  fontFamily: 'var(--main-title-fam)',
                  fontWeight: 900,
                  fontSize: 'clamp(40px, 6vw, 100px)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.04em',
                  color: 'var(--main-white)',
                }}
              >
                {featured.metric}
              </span>
              <span className="pw-label" style={{ color: 'rgba(255,255,255,0.6)' }}>{featured.metricLabel}</span>
            </div>
          </motion.div>

          {/* Copy */}
          <motion.div
            key={`copy-${activeIdx}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.5, 1, 0.89, 1], delay: 0.1 }}
            className="flex flex-col justify-between"
            style={{
              padding: 'clamp(24px, 4%, 48px)',
              borderLeft: width >= 1024 ? '1px solid rgba(255,255,255,0.12)' : 'none',
              borderTop: width < 1024 ? '1px solid rgba(255,255,255,0.12)' : 'none',
            }}
          >
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="pw-label" style={{ color: 'rgba(255,255,255,0.3)' }}>{featured.category}</span>
                <span style={{ color: 'rgba(255,255,255,0.1)' }}>—</span>
                <span className="pw-label" style={{ color: 'rgba(255,255,255,0.3)' }}>{featured.tags.split('•')[0].trim()}</span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--main-title-fam)',
                  fontWeight: 700,
                  fontSize: 'clamp(22px, 2.5vw, 40px)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.04em',
                  color: 'var(--main-white)',
                  marginBottom: 'clamp(16px, 3%, 28px)',
                }}
              >
                {featured.subtitle}
              </h3>

              <p style={{ fontSize: 'clamp(14px, 1.5vw, 18px)', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                {featured.description}
              </p>
            </div>

            <div style={{ marginTop: 'clamp(24px, 4%, 48px)' }}>
              <Link
                to={featured.href}
                className="pw-submit-btn"
                style={{
                  color: 'var(--main-white)',
                  fontSize: 'clamp(18px, 2vw, 28px)',
                  margin: 0,
                  display: 'inline-block',
                  textDecoration: 'none',
                }}
              >
                Read case study →
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Thumbnail row */}
        <div className="grid" style={{ gridTemplateColumns: `repeat(${Math.min(CASE_STUDIES.length, 5)}, 1fr)` }}>
          {CASE_STUDIES.map((study, i) => {
            const thumbImg = study.image;
            return (
              <button
                key={study.id}
                onClick={() => setActiveIdx(i)}
                className="group relative overflow-hidden"
                style={{
                  aspectRatio: '1/1',
                  borderRight: i < CASE_STUDIES.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                  borderTop: '1px solid rgba(255,255,255,0.12)',
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  position: 'relative',
                }}
              >
                <img
                  src={thumbImg}
                  alt={study.title}
                  className="w-full h-full transition-all duration-700"
                  style={{
                    objectFit: 'cover',
                    objectPosition: 'center',
                    background: '#111',
                    filter: i === activeIdx ? 'none' : 'grayscale(100%) brightness(0.4)',
                    transform: i === activeIdx ? 'scale(1.05)' : 'scale(1)',
                    transition: 'all 0.6s cubic-bezier(0.5, 1, 0.89, 1)',
                  }}
                />
                {/* Active indicator */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: 'var(--main-white)',
                    transform: i === activeIdx ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.6s cubic-bezier(0.5, 1, 0.89, 1)',
                  }}
                />
                {/* Title overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 12,
                    background: i === activeIdx ? 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' : 'rgba(0,0,0,0.2)',
                    transition: 'background 0.5s ease',
                  }}
                >
                  <span
                    className="pw-label"
                    style={{
                      color: 'rgba(255,255,255,0.8)',
                      fontSize: '9px',
                      letterSpacing: '0.15em',
                    }}
                  >
                    {study.title.toUpperCase()}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
