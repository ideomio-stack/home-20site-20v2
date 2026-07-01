import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_SHOWCASE } from '../data/siteData';

/**
 * BrandHoverShowcase — proweb-style typographic brand list.
 * Large brand names stacked vertically. When you hover a brand,
 * a cursor-following image card appears showing their email campaign work.
 * Each hover cycles through 2-3 images for that brand.
 */
export function BrandHoverShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [imgIdx, setImgIdx] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Global mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Cycle images when hovering a brand
  useEffect(() => {
    if (hoveredIdx !== null) {
      setImgIdx(0);
      intervalRef.current = setInterval(() => {
        setImgIdx((prev) => {
          const maxImages = BRAND_SHOWCASE[hoveredIdx!]?.images.length ?? 1;
          return (prev + 1) % maxImages;
        });
      }, 1200);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hoveredIdx]);

  const hovered = hoveredIdx !== null ? BRAND_SHOWCASE[hoveredIdx] : null;

  return (
    <section className="py-8 overflow-hidden bg-transparent">
      <div className="max-w-6xl mx-auto px-6 mb-8">
        <div
          style={{
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            paddingBottom: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--main-title-fam)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.5)',
            }}
          >
            Email campaigns
          </span>
          <span
            style={{
              fontFamily: 'var(--main-title-fam)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.5)',
            }}
          >
            Designed by Ideom
          </span>
        </div>
      </div>

      {/* Typographic brand list */}
      <div className="relative max-w-6xl mx-auto px-6">
        {BRAND_SHOWCASE.map((brand, i) => (
          <div
            key={brand.name}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="group cursor-default"
            style={{
              borderTop: i === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div
              className="flex items-center justify-between py-6 md:py-8 transition-all duration-300"
              style={{ paddingLeft: '4px', paddingRight: '4px' }}
            >
              {/* Brand name — oversized, proweb-style */}
              <h3
                className="transition-all duration-500 group-hover:translate-x-3"
                style={{
                  fontFamily: 'var(--main-title-fam)',
                  fontWeight: 900,
                  fontSize: 'clamp(32px, 6vw, 80px)',
                  letterSpacing: '-0.04em',
                  lineHeight: 0.95,
                  color: hoveredIdx === i ? 'var(--main-white)' : 'rgba(255,255,255,0.25)',
                  textTransform: 'uppercase',
                  margin: 0,
                  transition: 'color 0.4s ease, transform 0.5s ease',
                }}
              >
                {brand.name}
              </h3>

              {/* Category tag on the right */}
              <span
                className="hidden md:block transition-all duration-500"
                style={{
                  fontFamily: 'var(--main-title-fam)',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: hoveredIdx === i ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.15)',
                  transition: 'color 0.4s ease',
                }}
              >
                {brand.category}
              </span>
            </div>
          </div>
        ))}

        {/* Cursor-following image card */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: mousePos.x - 200,
                y: mousePos.y - 280,
              }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{
                opacity: { duration: 0.25 },
                scale: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                x: { type: 'spring', damping: 30, stiffness: 200, mass: 0.5 },
                y: { type: 'spring', damping: 30, stiffness: 200, mass: 0.5 },
              }}
              className="pointer-events-none fixed top-0 left-0 z-[50] hidden md:block"
              style={{ width: '400px' }}
            >
              <div className="relative w-full overflow-hidden rounded-xl border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.8)] bg-[#111]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${hoveredIdx}-${imgIdx}`}
                    src={hovered.images[imgIdx]}
                    alt={`${hovered.name} campaign`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-auto object-cover"
                    draggable={false}
                  />
                </AnimatePresence>

                {/* Brand label overlay at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 px-5 py-3"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--main-title-fam)',
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.6)',
                    }}
                  >
                    {hovered.category}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
