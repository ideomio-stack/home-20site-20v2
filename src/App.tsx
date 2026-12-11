import { useProwebScrollAnimations } from './hooks/useProwebScrollAnimations';
import { Aperiod } from './components/Aperiod';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { ScrambleText } from './components/ScrambleText';
import { ProHeaderLine } from './components/ProHeaderLine';

// Data
import { CAMPAIGNS, TRAIL_IMAGES } from './data/siteData';
import { SERVICES_LIST } from './data/servicesList';

// Components
import { IntroController } from './components/IntroController';
import { RotatingHeadline } from './components/RotatingHeadline';
import { CircularArcLogos } from './components/CircularArcLogos';
import { ImageTrail } from './components/ImageTrail';
import { ServicesMarquee } from './components/ServicesMarquee';
import { ScrollDrivenTicker } from './components/ScrollDrivenTicker';
import { CaseStudySlider } from './components/CaseStudySlider';
import { StudioNav } from './components/StudioNav';
import { StudioFooter } from './components/StudioFooter';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useProwebScrollAnimations();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: 'var(--main-grey)' }}>
      <IntroController />
      <StudioNav />

      <main className="w-full overflow-x-hidden">

        {/* ═══════════════════════════════════════════════════
            HERO
        ═══════════════════════════════════════════════════ */}
        <section
          className="relative flex flex-col justify-end pw-gutter"
          style={{
            minHeight: '100vh',
            paddingTop: 'var(--top-pad)',
            paddingBottom: 'clamp(40px, 6vw, 80px)',
          }}
        >
          {/* ImageTrail — cursor images overlay entire hero section */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="w-full h-full pointer-events-auto cursor-crosshair">
              <ImageTrail images={TRAIL_IMAGES} />
            </div>
          </div>

          <div className="relative z-10 fade-in-up" data-fade-delay="0.2">
            <RotatingHeadline />
          </div>

          <div
            className="fade-in-up flex flex-col md:flex-row items-start justify-between gap-8 mt-16 pt-6"
            style={{ borderTop: '1px solid rgba(0,0,0,0.12)' }}
            data-fade-delay="0.3"
          >
            <p className="pw-body max-w-lg" style={{ color: '#555', fontSize: 'clamp(16px, 1.6vw, 20px)' }}>
              At Ideom, we translate data into visual dominance —{' '}
              <ScrambleText
                text="elevating brands through design and execution."
                chars="IDEOM"
                className="inline"
              />
            </p>

            <div className="flex flex-col items-end gap-4">
              <span className="pw-label" style={{ color: 'rgba(0,0,0,0.25)' }}>Scroll to Explore</span>
              <a
                href="#contact"
                className="pw-submit-btn"
                style={{ fontSize: 'clamp(24px, 3vw, 48px)', marginLeft: 0, marginRight: 0 }}
              >
                Start Project →
              </a>
            </div>
          </div>
        </section>

        {/* Client Logo Arc */}
        <div className="max-w-6xl mx-auto">
          <CircularArcLogos />
        </div>


        {/* ═══════════════════════════════════════════════════
            SERVICES — proweb editorial grid with ImageTrail overlay
        ═══════════════════════════════════════════════════ */}
        <div className="w-full relative section-gradient-transition">

          <section id="services" className="pw-gutter relative" style={{ paddingTop: 'clamp(60px, 8vw, 120px)', paddingBottom: 'clamp(40px, 6vw, 80px)' }}>
            <div className="max-w-6xl mx-auto">

              {/* Section headline — ScrambleText on section entry */}
              <ProHeaderLine className="mb-12">
                <div className="flex flex-col gap-3 pb-6">
                  <span className="pw-label" style={{ opacity: 0.35 }}>WHAT WE DO</span>
                  <h2 className="pw-title" style={{ fontSize: 'clamp(40px, 7vw, 120px)', color: 'var(--main-white)' }}>
                    <ScrambleText text="Full-stack" as="span" chars="IDEOMADS" />
                    <br />
                    <em className="pw-italic" style={{ opacity: 0.35 }}>marketing.</em>
                  </h2>
                </div>
              </ProHeaderLine>

              {/* Service rows — with ImageTrail overlay scoped to this area only */}
              <div className="relative w-full">
                {/* Dual-sided factory belt carousels framing the list */}
                <ServicesMarquee />

                <div className="relative z-40 max-w-[280px] md:max-w-[500px] lg:max-w-[700px] mx-auto px-4 md:px-0">
                  {SERVICES_LIST.map((service, i) => (
                    <motion.div
                      key={service.num}
                      className="fade-in-up group"
                      data-fade-delay={String(i * 0.05)}
                      style={{
                        borderTop: i === 0 ? '1px solid rgba(255,255,255,0.12)' : 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                      whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                      transition={{ duration: 0.3 }}
                    >
                      <a
                        href="#contact"
                        className="no-underline flex items-center justify-between w-full"
                        style={{ padding: 'clamp(20px, 2.5vh, 36px) 0', cursor: 'pointer' }}
                        onMouseEnter={() => setHoveredService(service.num)}
                        onMouseLeave={() => setHoveredService(null)}
                      >
                        <div className="flex items-baseline gap-6 md:gap-12">
                          <span className="pw-label" style={{ color: 'rgba(255,255,255,0.2)', minWidth: '2ch' }}>{service.num}</span>
                          <span
                            style={{
                              fontFamily: 'var(--main-title-fam)',
                              fontWeight: 700,
                              fontSize: 'clamp(24px, 3.5vw, 56px)',
                              lineHeight: 1,
                              letterSpacing: '-0.04em',
                              color: 'var(--main-white)',
                              transition: 'letter-spacing 0.6s cubic-bezier(0.5, 1, 0.89, 1)',
                            }}
                            className="group-hover:tracking-wide"
                          >
                            {service.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-6 md:gap-12">
                          <span
                            className="pw-label hidden md:block"
                            style={{ color: 'rgba(255,255,255,0.25)' }}
                          >
                            {service.tag}
                          </span>
                          <span
                            style={{
                              fontSize: '1.5rem',
                              color: 'rgba(255,255,255,0.2)',
                              transition: 'var(--main-easing)',
                            }}
                            className="group-hover:text-white group-hover:opacity-100"
                          >
                            ↗
                          </span>
                        </div>
                      </a>
                    </motion.div>
                  ))}

                  <AnimatePresence>
                    {hoveredService && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                          x: mousePos.x - 200,
                          y: mousePos.y - 175,
                        }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{
                          opacity: { duration: 0.25 },
                          scale: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                          x: { type: "spring", damping: 30, stiffness: 200, mass: 0.5 },
                          y: { type: "spring", damping: 30, stiffness: 200, mass: 0.5 },
                        }}
                        className="pointer-events-none fixed top-0 left-0 z-[60] hidden md:block"
                        style={{ width: '380px' }}
                      >
                        {SERVICES_LIST.map((service) => (
                          service.num === hoveredService && (
                            <div
                              key={`hover-tv-${service.num}`}
                              className="tv-static-bg rounded-xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.9)]"
                              style={{
                                background: 'rgba(10,10,10,0.92)',
                                padding: 'clamp(16px, 2vw, 24px)',
                              }}
                            >
                              <div style={{ position: 'relative', zIndex: 2 }}>
                                <span
                                  style={{
                                    fontFamily: 'var(--main-title-fam)',
                                    fontWeight: 900,
                                    fontSize: '13px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.15em',
                                    color: 'rgba(255,255,255,0.3)',
                                    display: 'block',
                                    marginBottom: '6px',
                                  }}
                                >
                                  {service.tag}
                                </span>
                                <h4
                                  style={{
                                    fontFamily: 'var(--main-title-fam)',
                                    fontWeight: 900,
                                    fontSize: '22px',
                                    lineHeight: 1.1,
                                    letterSpacing: '-0.02em',
                                    color: '#fff',
                                    margin: '0 0 10px',
                                    textShadow: '0 0 20px rgba(255,255,255,0.15)',
                                  }}
                                >
                                  {service.hook}
                                </h4>
                                <p
                                  style={{
                                    fontFamily: 'var(--main-title-fam)',
                                    fontWeight: 400,
                                    fontSize: '14px',
                                    lineHeight: 1.5,
                                    color: 'rgba(255,255,255,0.7)',
                                    margin: '0 0 14px',
                                  }}
                                >
                                  {service.body}
                                </p>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                  {service.bullets.map((bullet: string, bi: number) => (
                                    <li
                                      key={bi}
                                      style={{
                                        fontFamily: 'var(--main-title-fam)',
                                        fontWeight: 500,
                                        fontSize: '12px',
                                        lineHeight: 1.3,
                                        color: 'rgba(255,255,255,0.5)',
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: '6px',
                                      }}
                                    >
                                      <span style={{ color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>→</span>
                                      {bullet}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </div>

              {/* Desc below list — proweb style body paragraph */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                <p className="pw-body fade-in-up" style={{ color: 'rgba(255,255,255,0.5)', fontSize: 'clamp(15px, 1.5vw, 20px)' }}>
                  Data without design is invisible. Design without data is decoration. We build both — and run them as one machine.
                </p>
                <div className="flex justify-end items-start fade-in-up" data-fade-delay="0.1">
                  <a href="#contact" className="pw-submit-btn" style={{ color: 'var(--main-white)', fontSize: 'clamp(20px, 2.5vw, 36px)' }}>
                    Get started →
                  </a>
                </div>
              </div>
            </div>
          </section>

          <ScrollDrivenTicker />

          {/* ═══════════════════════════════════════════════════
              ABOUT / STATS
          ═══════════════════════════════════════════════════ */}
          <section id="about" className="pb-24 pt-4 pw-gutter bg-transparent">
            <div className="max-w-6xl mx-auto">

              <ProHeaderLine className="pb-4 mb-12" light>
                <h2 className="fade-in-up pw-section-title text-white mb-6">
                  Crafting exceptional, data-driven strategies to drive impactful results with{' '}
                  <em className="pw-italic" style={{ opacity: 0.4 }}>precision.</em>
                </h2>
              </ProHeaderLine>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-0">
                {[
                  { num: '+40', label: 'Total Projects' },
                  { num: '+15', label: 'Years Combined Exp' },
                  { num: '99%', label: 'Retention Rate' },
                ].map(({ num, label }, i) => (
                  <div
                    key={num}
                    className="fade-in-up flex flex-col gap-2 pt-8 pb-8"
                    style={{
                      borderTop: '4px solid rgba(255,255,255,0.2)',
                      borderRight: i < 2 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                      paddingLeft: i > 0 ? '40px' : '0',
                    }}
                    data-fade-delay={String(i * 0.15)}
                  >
                    <div
                      className="pw-italic"
                      style={{
                        fontFamily: 'var(--main-title-fam)',
                        fontWeight: 900,
                        fontSize: 'clamp(56px, 8vw, 120px)',
                        lineHeight: 0.9,
                        letterSpacing: '-0.04em',
                        color: 'var(--main-white)',
                      }}
                    >
                      {num}
                    </div>
                    <div className="pw-label text-white" style={{ opacity: 0.5 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <CaseStudySlider />

          {/* Campaign Showcase */}
          <section id="work" className="py-24 full-width-section overflow-hidden bg-transparent">
            <div className="max-w-6xl mx-auto px-6 mb-12">
              <ProHeaderLine className="w-full" light>
                <div className="flex items-center justify-between w-full pb-4">
                  <span className="pw-nav text-white opacity-60">Campaigns for top brands</span>
                  <span className="pw-nav text-white opacity-60">Designed by Ideom</span>
                </div>
              </ProHeaderLine>
            </div>

            <div className="swiper-padding">
              <Swiper
                modules={[EffectCoverflow, Autoplay]}
                effect="coverflow"
                grabCursor
                centeredSlides
                slidesPerView="auto"
                loop
                speed={5000}
                autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
                coverflowEffect={{ rotate: 0, stretch: 0, depth: 150, modifier: 1, slideShadows: false }}
                watchSlidesProgress
                allowTouchMove
                className="!overflow-visible py-10"
              >
                {[...CAMPAIGNS, ...CAMPAIGNS, ...CAMPAIGNS].map((item, i) => (
                  <SwiperSlide key={i} className="campaign-slide">
                    {({ isActive }: { isActive: boolean }) => (
                      <div className="relative w-full h-full">
                        <img src={item.src} alt={item.alt} draggable={false} className="img-full" />
                        <div className={`absolute inset-0 bg-black/60 transition-opacity duration-500 pointer-events-none ${isActive ? 'opacity-0' : 'opacity-100'}`} />
                      </div>
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </section>
        </div>

        {/* ═══════════════════════════════════════════════════
            FREE GUIDE TEASER
        ═══════════════════════════════════════════════════ */}
        <section className="py-24 pw-gutter bg-transparent border-t border-black/10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="pw-label text-black/50 mb-4 block">(&nbsp;FREE BENCHMARK GUIDE&nbsp;)</span>
              <h2 className="pw-section-title text-black mb-6" style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}>
                See where you stand next to the best advertisers in the world.
              </h2>
              <p className="pw-body text-black/60 mb-8" style={{ fontSize: '18px' }}>
                Analyze benchmark data, visual hit rates, and conversion hooks from top performing campaigns.
              </p>
              <Link
                to="/free-guide"
                className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-bold uppercase tracking-wider text-xs hover:bg-black/90 transition-all"
                style={{ textDecoration: 'none' }}
              >
                Access the Free Guide
                <ArrowUpRight className="w-4 h-4" style={{ display: 'inline' }} />
              </Link>
            </div>
            <div className="p-8 border border-black/10 bg-black/5 backdrop-blur-md flex flex-col gap-6">
              <span className="text-black/30 text-xs font-bold uppercase tracking-widest block mb-4">WHAT'S INSIDE:</span>
              <ul className="space-y-4 text-black/80 text-sm list-none p-0">
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-black rounded-full"></span> Creative Strategy capacity planning framework</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-black rounded-full"></span> Visual hit-rates of over 20+ creative formats</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-black rounded-full"></span> Standard ad spend performance distributions</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-black rounded-full"></span> Hook hit-rates for offer, price anchor, and FOMO angles</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            CONTACT
        ═══════════════════════════════════════════════════ */}
        <ContactSection />
      </main>

      <StudioFooter />
    </div>
  );
}
