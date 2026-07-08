import { useProwebScrollAnimations } from './hooks/useProwebScrollAnimations';
import { Aperiod } from './components/Aperiod';
import { Link } from 'react-router-dom';
import { Calendar, ArrowUpRight } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { ScrambleText } from './components/ScrambleText';
import { ProHeaderLine } from './components/ProHeaderLine';
import { motion, AnimatePresence } from 'motion/react';

// Data
import { CAMPAIGNS, TRAIL_IMAGES } from './data/siteData';

// Components
import { IntroController } from './components/IntroController';
import { RotatingHeadline } from './components/RotatingHeadline';
import { CircularArcLogos } from './components/CircularArcLogos';
import { ImageTrail } from './components/ImageTrail';
import { ServicesMarquee } from './components/ServicesMarquee';
import { ScrollDrivenTicker } from './components/ScrollDrivenTicker';
import { CaseStudySlider } from './components/CaseStudySlider';
import { Spark } from './components/Spark';

const NAV_ITEMS = [
  { label: 'WORK', to: '/work' },
  { label: 'SERVICES', to: '/#services' },
  { label: 'ABOUT', to: '/about' },
  { label: 'IDEOM DENTAL', to: '/dental' },
  { label: 'CONTACT', to: '/#contact' },
  { label: 'FREE GUIDE', to: '/free-guide' },
];

const SERVICES_LIST = [
  {
    num: '01',
    title: 'Paid Ads',
    desc: 'Performance media across Google, Meta & beyond. We build campaigns that convert, not just get clicks.',
    tag: 'PERFORMANCE',
    img: "https://itscraft.com/wp-content/uploads/2025/11/SundryCraft_PaulaCodoner-1-2.jpg",
    hook: 'Performance that pays for itself.',
    body: 'Data-driven ad ecosystems across Google, Meta, TikTok & beyond — engineered to turn every dollar into measurable, scalable revenue.',
    bullets: ['Full-funnel campaign architecture', 'Real-time bid optimization & creative testing', 'Custom attribution models', 'Weekly performance reporting'],
  },
  {
    num: '02',
    title: 'AI SEO',
    desc: 'Optimised to be cited, recommended, and surfaced by ChatGPT, Perplexity, and Google\'s AI Overviews.',
    tag: 'VISIBILITY',
    img: "https://itscraft.com/wp-content/uploads/2025/11/SundryCraft_PaulaCodoner-8.jpg",
    hook: 'Be the answer AI gives.',
    body: 'Optimize your brand to be cited, recommended, and surfaced by ChatGPT, Perplexity, Gemini, and Google AI Overviews.',
    bullets: ['Entity-based content architecture for LLM citation', 'Structured data for AI search results', 'Brand authority across AI sources', 'AI citation frequency monitoring'],
  },
  {
    num: '03',
    title: 'Email Strategy',
    desc: 'Lifecycle campaigns, flows, and newsletters engineered to turn subscribers into loyal revenue.',
    tag: 'RETENTION',
    img: "https://itscraft.com/wp-content/uploads/2025/11/SundryCraft_PaulaCodoner-2.jpg",
    hook: 'Revenue on autopilot.',
    body: 'Lifecycle flows, retention sequences, and revenue-driving newsletters that convert one-time buyers into loyal, repeat customers.',
    bullets: ['Welcome, abandoned cart & post-purchase flows', 'Advanced behavior-based segmentation', 'A/B testing for subject lines & CTAs', 'Klaviyo, Mailchimp & HubSpot'],
  },
  {
    num: '04',
    title: 'Brand Strategy',
    desc: 'Positioning, identity, and messaging that makes your business impossible to ignore.',
    tag: 'IDENTITY',
    img: "/flower-brand-strategy.jpeg",
    hook: 'Make them remember you.',
    body: 'Positioning, identity, and narrative systems that differentiate your business in crowded markets — so competitors become irrelevant.',
    bullets: ['Market positioning & competitive whitespace', 'Brand voice, tone & visual identity', 'Customer persona research', 'Brand guidelines & consistency'],
  },
  {
    num: '05',
    title: 'SEO',
    desc: 'Technical and content-driven strategies that compound over time and own organic traffic.',
    tag: 'AUTHORITY',
    img: "https://itscraft.com/wp-content/uploads/2025/11/SundryCraft_PaulaCodoner-3-2.jpg",
    hook: 'Own page one. Permanently.',
    body: 'Technical architecture, content velocity, and authority building engineered to compound your organic traffic month over month.',
    bullets: ['Core Web Vitals & crawlability audit', 'Content mapped to search intent', 'High-authority link acquisition', 'Competitive gap analysis'],
  },
  {
    num: '06',
    title: 'P/R',
    desc: 'Strategic press, earned media, and thought leadership that builds lasting credibility.',
    tag: 'INFLUENCE',
    img: "/pr-flower-2.jpeg",
    hook: 'Earn the spotlight.',
    body: 'Strategic media placements, thought leadership positioning, and narrative control that build the kind of brand authority money can\'t buy.',
    bullets: ['Earned media across tier-1 publications', 'Crisis communication & rapid response', 'Executive thought leadership', 'Media relationship development'],
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [contactTab, setContactTab] = useState<'quote' | 'call'>('quote');
  const [formData, setFormData] = useState({
    name: '', email: '', message: '', budget: '', services: [] as string[]
  });
  const [scrolled, setScrolled] = useState(false);
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useProwebScrollAnimations();

  // Track scroll for header state
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--main-grey)' }}>
      <IntroController />

      {/* ═══════════════════════════════════════════════════
          FULLSCREEN MENU — must come BEFORE header in DOM
          so it renders above everything
      ═══════════════════════════════════════════════════ */}
      <div
        className={`pw-menu-container ${isMenuOpen ? 'is-open' : ''}`}
        role="dialog"
        {...(isMenuOpen ? { 'aria-modal': 'true' } : { 'aria-hidden': 'true' })}
      >
        {/* Menu header row */}
        <div
          className="flex items-center justify-between flex-shrink-0"
          style={{ padding: '20px clamp(20px, 4vw, 60px)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        >
          <span className="pw-logo flex items-end leading-none" style={{ color: 'var(--main-white)' }}>
            IDEOM<Aperiod color="white" size="0.26em" />
          </span>
          <button
            className="pw-menu-toggler"
            style={{ color: 'var(--main-white)' }}
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
          >
            (CLOSE)
          </button>
        </div>

        {/* Nav links */}
        <nav
          className="flex flex-col justify-center flex-grow pw-overflow"
          style={{ padding: '6vh clamp(20px, 4vw, 60px)' }}
        >
          {NAV_ITEMS.map(({ label, to }, idx) => (
            <div key={label} className="pw-overflow" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <Link
                to={to}
                className="pw-menu-item"
                style={{
                  color: 'var(--main-white)',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  paddingTop: 'clamp(12px, 1.5vh, 20px)',
                  paddingBottom: 'clamp(12px, 1.5vh, 20px)',
                  transitionDelay: isMenuOpen ? `${0.1 + idx * 0.08}s` : '0s',
                }}
                onClick={() => setIsMenuOpen(false)}
              >
                <span>{label}</span>
                <span style={{ fontSize: '0.4em', opacity: 0.3, letterSpacing: '0.2em' }}>↗</span>
              </Link>
            </div>
          ))}
        </nav>

        {/* Bottom social row */}
        <div
          className="flex items-center justify-between flex-shrink-0"
          style={{
            padding: '20px clamp(20px, 4vw, 60px)',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <a href="https://www.linkedin.com/company/just-an-ideom" target="_blank" rel="noopener noreferrer" className="pw-nav" style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>LINKEDIN</a>
          <span className="pw-nav" style={{ color: 'rgba(255,255,255,0.25)' }}>© 2026 IDEOM</span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          NAVBAR — fixed, mix-blend-mode:difference
      ═══════════════════════════════════════════════════ */}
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
        {/* Logo — spinning Aperiod asterisk */}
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

        {/* Center menu toggler */}
        <div style={{ pointerEvents: 'auto' }}>
          <button
            id="pw-menu-btn"
            className="pw-menu-toggler"
            style={{ color: 'var(--main-white)' }}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            {...{ 'aria-expanded': isMenuOpen ? 'true' : 'false' }}
          >
            (MENU)
          </button>
        </div>

        {/* Right: IDEOM DENTAL */}
        <div style={{ pointerEvents: 'auto' }}>
          <Link
            to="/dental"
            className="pw-nav flex items-end leading-none"
            style={{ color: 'var(--main-white)', textDecoration: 'none', fontStyle: 'normal' }}
          >
            IDEOM DENTAL<Spark />
          </Link>
        </div>
      </header>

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
        <section id="contact" className="py-24 pw-gutter" style={{ background: 'var(--main-grey)' }}>
          <div className="max-w-6xl mx-auto">

            <ProHeaderLine className="pw-f-contact-title" style={{ margin: '0 0 20px' }}>
              <span>LET'S WORK TOGETHER</span>
            </ProHeaderLine>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-12">
              {/* Left: CTA copy */}
              <div className="lg:col-span-4 fade-in-up">
                <h2
                  className="pw-title mb-8"
                  style={{ fontSize: 'clamp(40px, 5.5vw, 96px)' }}
                >
                  Ready to<br />
                  <em className="pw-italic" style={{ color: '#888' }}>Get started</em>
                </h2>
                <p className="pw-body" style={{ fontSize: '18px', color: '#666', lineHeight: 1.6 }}>
                  No sales pitch — just honest advice on whether we're the right fit.
                </p>
              </div>

              {/* Right: form */}
              <div className="lg:col-span-8 fade-in-up" data-fade-delay="0.15">
                {/* Tabs */}
                <div className="flex gap-8 mb-10" style={{ borderBottom: 'var(--border-heavy)' }}>
                  {(['quote', 'call'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setContactTab(tab)}
                      className="pw-section-title pb-4"
                      style={{
                        fontSize: 'clamp(18px, 2vw, 28px)',
                        borderBottom: contactTab === tab ? '4px solid #000' : '4px solid transparent',
                        marginBottom: '-4px',
                        opacity: contactTab === tab ? 1 : 0.3,
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'var(--main-easing)',
                        outline: 'none',
                      }}
                    >
                      {tab === 'quote' ? 'Request a quote' : 'Book a free call'}
                    </button>
                  ))}
                </div>

                {contactTab === 'quote' ? (
                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="pw-form-row">
                      <label className="pw-label pt-3">NAME</label>
                      <input type="text" required placeholder="Full name" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} />
                    </div>
                    <div className="pw-form-row">
                      <label className="pw-label pt-3">EMAIL</label>
                      <input type="email" required placeholder="Business email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} />
                    </div>
                    <div className="pw-form-row">
                      <label className="pw-label pt-3">MESSAGE</label>
                      <textarea required placeholder="Tell us about your project" value={formData.message} onChange={e => setFormData(p => ({ ...p, message: e.target.value }))} />
                    </div>
                    <div className="pw-form-row">
                      <label className="pw-label pt-3">BUDGET</label>
                      <select
                        required
                        aria-label="Budget range"
                        value={formData.budget}
                        onChange={e => setFormData(p => ({ ...p, budget: e.target.value }))}
                        style={{ padding: 0, border: 'none', outline: 'none', fontSize: '28px', fontFamily: 'var(--main-text-fam)', background: 'transparent', textAlign: 'right', cursor: 'pointer', appearance: 'none' }}
                      >
                        <option value="">Select...</option>
                        <option value="5k-10k">$5K – $10K</option>
                        <option value="10k-25k">$10K – $25K</option>
                        <option value="25k-50k">$25K – $50K</option>
                        <option value="50k+">$50K +</option>
                      </select>
                    </div>

                    <div className="mt-8 mb-10">
                      <div className="pw-label mb-6" style={{ opacity: 0.5 }}>HOW CAN WE HELP</div>
                      <div className="flex flex-wrap gap-3">
                        {['Ads', 'AI SEO', 'SEO', 'Email', 'P/R', 'Brand Strategy'].map(service => (
                          <button
                            key={service}
                            type="button"
                            onClick={() => handleServiceToggle(service)}
                            className="pw-nav"
                            style={{
                              padding: '10px 20px',
                              border: formData.services.includes(service) ? '2px solid #000' : '2px solid rgba(0,0,0,0.2)',
                              background: formData.services.includes(service) ? '#000' : 'transparent',
                              color: formData.services.includes(service) ? '#fff' : '#000',
                              cursor: 'pointer',
                              transition: 'var(--main-easing-fast)',
                              outline: 'none',
                            }}
                          >
                            {service}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div style={{ borderTop: 'var(--border-heavy)', paddingTop: '30px', marginTop: '10px' }}>
                      <button type="submit" className="pw-submit-btn">Send message →</button>
                    </div>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="pw-section-title mb-4" style={{ fontSize: '28px' }}>No sales pitch</h3>
                      <p className="pw-body" style={{ fontSize: '18px', color: '#666' }}>
                        Just honest advice on whether we're the right fit. Let's bring your vision to life!
                      </p>
                    </div>
                    <div className="flex flex-col gap-4">
                      {[
                        { label: '15 Min Meeting', sub: 'Quick alignment call', href: 'https://portal.ideom.io/widget/booking/gDSNwtHTHOesH52PujCg' },
                        { label: '30 Min Meeting', sub: 'Deep dive strategy', href: 'https://portal.ideom.io/widget/booking/XfvzSstcxxqp36Zr2e6h' },
                      ].map(({ label, sub, href }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between py-5 no-underline transition-all"
                          style={{ borderBottom: 'var(--border-heavy)', textDecoration: 'none' }}
                        >
                          <div className="flex items-center gap-4">
                            <div style={{ width: 48, height: 48, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <Calendar className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="pw-section-title" style={{ fontSize: '22px' }}>{label}</div>
                              <div className="pw-label" style={{ opacity: 0.4, marginTop: 4 }}>{sub}</div>
                            </div>
                          </div>
                          <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════ */}
      <footer style={{ background: 'var(--main-black)', color: 'var(--main-white)' }}>

        {/* Full-width brand marquee */}
        <div className="pw-marquee-row" style={{ height: '22vw', minHeight: 100 }}>
          <div className="pw-marquee-inner">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} style={{ color: 'var(--main-white)' }}>
                IDEOM<span style={{ display: 'inline-flex', alignItems: 'center', margin: '0 1vw 0 4vw' }}><Aperiod color="white" size="0.35em" /></span>
              </span>
            ))}
          </div>
        </div>

        {/* Footer body */}
        <div className="pw-gutter" style={{ paddingBottom: 60 }}>
          <div className="max-w-6xl mx-auto">

            {/* Top row */}
            <div className="pw-f-top-row" style={{ borderBottom: 'var(--border-heavy-white)', marginBottom: 60 }}>
              <span>IDEOM<Aperiod color="white" size="0.18em" /></span>
              <a href="#" className="pw-nav" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>↑ BACK TO TOP</a>
            </div>

            {/* Address grid */}
            <div className="pw-address-grid">
              <div>
                <h4>IDEOM STUDIO</h4>
                <p>92 Main St, Erin, ON<br />N0B 1T0, Canada</p>
                <a href="tel:+16479695294" style={{ color: 'var(--main-white)', textDecoration: 'none' }}>+1 647-969-5294</a>
              </div>
              <div>
                <h4>GET IN TOUCH</h4>
                <a href="mailto:info@ideom.io" style={{ color: 'var(--main-white)', textDecoration: 'none' }}>info@ideom.io</a>
                <p style={{ marginTop: 20, opacity: 0.4, fontSize: 15 }}>Open Mon–Fri, 9am–6pm EST</p>
              </div>
            </div>

            {/* Social row */}
            <div className="pw-social-row" style={{ borderTop: 'var(--border-heavy-white)' }}>
              <a href="https://www.linkedin.com/company/just-an-ideom" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--main-white)', textDecoration: 'none' }}>LINKEDIN</a>
            </div>

            {/* Copyright */}
            <div
              className="flex flex-col md:flex-row items-center justify-between gap-4"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 30, marginTop: 10 }}
            >
              <p className="pw-label" style={{ opacity: 0.3, color: 'var(--main-white)' }}>© 2026 IDEOM DIGITAL MARKETING. ALL RIGHTS RESERVED.</p>
              <div className="flex gap-8">
                <Link to="/privacy-policy" className="pw-label" style={{ opacity: 0.3, color: 'var(--main-white)', textDecoration: 'none' }}>PRIVACY POLICY</Link>
                <Link to="/terms-of-service" className="pw-label" style={{ opacity: 0.3, color: 'var(--main-white)', textDecoration: 'none' }}>TERMS</Link>
              </div>
            </div>

          </div>
        </div>
      </footer>
    </div>
  );
}
