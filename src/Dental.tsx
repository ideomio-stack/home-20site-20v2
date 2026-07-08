import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Dental.css';
import { Spark } from './components/Spark';

export default function Dental() {
  const [navClass, setNavClass] = useState('nav');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorGrow, setCursorGrow] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [resultsIn, setResultsIn] = useState(false);
  const [activeRegion, setActiveRegion] = useState<'left' | 'right' | 'lens' | null>(null);

  // Interactive Guide State
  const [guideStep, setGuideStep] = useState<number>(0);
  const [guideEmail, setGuideEmail] = useState<string>('');
  const [guideChairs, setGuideChairs] = useState<string>('');
  const [guideBottleneck, setGuideBottleneck] = useState<string>('');
  const [guideLocation, setGuideLocation] = useState<string>('');
  const [reportTab, setReportTab] = useState<'summary' | 'dynamics' | 'burnout' | 'roi'>('summary');
  const [emailError, setEmailError] = useState<string>('');

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideEmail || !guideEmail.includes('@')) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setGuideStep(2);
  };

  const resultsRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const countupRefs = {
    lift: useRef<HTMLDivElement>(null),
    hygiene: useRef<HTMLDivElement>(null),
    google: useRef<HTMLDivElement>(null),
    pipeline: useRef<HTMLDivElement>(null),
  };

  // 1. Scroll effect for Nav
  useEffect(() => {
    let lastY = 0;
    const handleScroll = () => {
      const y = window.scrollY;
      if (y > 100 && y > lastY) {
        setNavClass('nav hide');
      } else {
        setNavClass('nav');
      }
      lastY = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Custom cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (!cursorVisible) setCursorVisible(true);
    };
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.venn-hit') ||
        target.closest('.pillar') ||
        target.closest('summary')
      ) {
        setCursorGrow(true);
      } else {
        setCursorGrow(false);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorVisible]);

  // 3. Intersection observer for .rise and #results
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | null = null;
    
    if ('IntersectionObserver' in window && !reduceMotion) {
      io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
      
      document.querySelectorAll('.rise').forEach(el => io?.observe(el));
    } else {
      document.querySelectorAll('.rise').forEach(el => el.classList.add('in'));
    }

    let resultsIo: IntersectionObserver | null = null;
    if (resultsRef.current && 'IntersectionObserver' in window) {
      resultsIo = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setResultsIn(true);
            animateCountups();
            if (resultsRef.current) resultsIo?.unobserve(resultsRef.current);
          }
        });
      }, { threshold: 0.25 });
      resultsIo.observe(resultsRef.current);
    } else {
      setResultsIn(true);
      animateCountups();
    }

    return () => {
      if (io) {
        document.querySelectorAll('.rise').forEach(el => io?.unobserve(el));
      }
      if (resultsIo && resultsRef.current) {
        resultsIo.unobserve(resultsRef.current);
      }
    };
  }, []);

  // 4. Countup animations
  const animateCountups = () => {
    const countups = [
      { ref: countupRefs.lift, target: 72, prefix: '+', suffix: '%', decimals: 0 },
      { ref: countupRefs.hygiene, target: 128, prefix: '+', suffix: '', decimals: 0 },
      { ref: countupRefs.google, target: 4.1, prefix: '', suffix: '×', decimals: 1 },
      { ref: countupRefs.pipeline, target: 211, prefix: '$', suffix: 'K', decimals: 0 },
    ];
    
    countups.forEach(({ ref, target, prefix, suffix, decimals }) => {
      if (!ref.current) return;
      let current = 0;
      const duration = 1500;
      const startTime = performance.now();
      const el = ref.current;
      
      function update(now: number) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = progress * (2 - progress);
        current = ease * target;
        el.textContent = prefix + current.toFixed(decimals) + suffix;
        
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = prefix + target.toFixed(decimals) + suffix;
        }
      }
      requestAnimationFrame(update);
    });
  };

  // 5. Venn diagram hover handler
  const handleVennMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const rx = e.clientX - rect.left;
    const ry = e.clientY - rect.top;
    
    const svgX = (rx / rect.width) * 680;
    const svgY = (ry / rect.height) * 460;
    
    const d1 = Math.sqrt(Math.pow(svgX - 250, 2) + Math.pow(svgY - 230, 2));
    const d2 = Math.sqrt(Math.pow(svgX - 430, 2) + Math.pow(svgY - 230, 2));
    const r = 155;
    
    if (d1 <= r && d2 <= r) {
      setActiveRegion('lens');
    } else if (d1 <= r) {
      setActiveRegion('left');
    } else if (d2 <= r) {
      setActiveRegion('right');
    } else {
      setActiveRegion(null);
    }
  };

  const handleVennMouseLeave = () => {
    setActiveRegion(null);
  };

  return (
    <div className="dental-page">
      {/* NAV */}
      <nav className={navClass} id="nav">
        <a href="#top" className="brand">
          <span className="lock">
            IDEOM
            <span className="spark" aria-hidden="true">
              <Spark />
            </span>
          </span>
          <span className="div">Dental</span>
        </a>
        <button 
          className="nav-menu" 
          id="menuOpen" 
          aria-haspopup="dialog" 
          {...{ 'aria-expanded': isMenuOpen ? 'true' : 'false' }}
          onClick={() => {
            setIsMenuOpen(true);
            document.body.style.overflow = 'hidden';
          }}
        >
          (&nbsp;Menu&nbsp;)
        </button>
        <div className="nav-right">
          <a href="#audit">Free&nbsp;Audit</a>
        </div>
      </nav>

      {/* MENU OVERLAY */}
      <div className={`overlay ${isMenuOpen ? 'open' : ''}`} id="overlay" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="overlay-top">
          <a href="#top" className="brand" style={{ color: 'var(--paper-inv)' }}>
            <span className="lock">
              IDEOM
              <span className="spark" aria-hidden="true">
                <Spark />
              </span>
            </span>
            <span className="div" style={{ color: 'rgba(241,238,231,.6)', borderColor: 'var(--line-inv)' }}>Dental</span>
          </a>
          <button 
            className="overlay-close" 
            id="menuClose"
            onClick={() => {
              setIsMenuOpen(false);
              document.body.style.overflow = '';
            }}
          >
            (&nbsp;Close&nbsp;)
          </button>
        </div>
        <nav className="overlay-nav">
          <a href="#system" onClick={() => { setIsMenuOpen(false); document.body.style.overflow = ''; }}><span className="idx">01</span> The&nbsp;System</a>
          <a href="#results" onClick={() => { setIsMenuOpen(false); document.body.style.overflow = ''; }}><span className="idx">02</span> Results</a>
          <a href="#process" onClick={() => { setIsMenuOpen(false); document.body.style.overflow = ''; }}><span className="idx">03</span> How&nbsp;It&nbsp;Works</a>
          <a href="#audit" onClick={() => { setIsMenuOpen(false); document.body.style.overflow = ''; }}><span className="idx">04</span> Free&nbsp;Audit</a>
          <Link to="/" onClick={() => { setIsMenuOpen(false); document.body.style.overflow = ''; }}><span className="idx">05</span> Ideom&nbsp;Studio&nbsp;<span className="spark" style={{ width: '.15em', height: '.15em', display: 'inline-block', color: 'var(--accent-2)' }} aria-hidden="true"><Spark /></span></Link>
        </nav>
        <div className="overlay-foot">
          <a href="#" onClick={() => { setIsMenuOpen(false); document.body.style.overflow = ''; }}>LinkedIn</a>
          <a href="#" onClick={() => { setIsMenuOpen(false); document.body.style.overflow = ''; }}>Instagram</a>
          <a href="mailto:info@ideom.io" onClick={() => { setIsMenuOpen(false); document.body.style.overflow = ''; }}>info@ideom.io</a>
        </div>
      </div>

      <div id="top"></div>

      {/* HERO */}
      <header className="hero">
        <div className="hero-inner">
          <span className="eyebrow rise">
            <span className="spark" aria-hidden="true">
              <Spark />
            </span> 
            A dental growth agency · Ontario &amp; the GTA
          </span>
          <p className="hero-hi rise d1">We keep your chairs</p>
          <h1 className="disp rise d1">
            <span className="l3"><span className="mk">full<Spark /></span></span>
          </h1>
          <p className="lede rise d2">We fill family dental practices' empty chairs with a steady, guaranteed flow of <strong>new-patient appointments</strong> — starting by recovering the patients you've already paid for and lost. Ads are just one input. The <strong>system</strong> is what keeps the schedule full.</p>
          <div className="hero-cta rise d2">
            <a href="#audit" className="btn">
              Get your free practice audit
              <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a>
            <span className="btn-note">15 minutes. You'll leave knowing how many calls you're losing — whether or not we work together.</span>
          </div>
          <div className="hero-cue rise d3">Scroll — see how a chair gets filled</div>
        </div>
      </header>

      {/* PROBLEM */}
      <section className="problem">
        <div className="wrap">
          <span className="eyebrow rise">
            <span className="spark" aria-hidden="true">
              <Spark />
            </span> 
            Who we are
          </span>
          <div className="body rise d1">
            <p><strong>We build the complete system that turns attention into booked patients — and one-time visits into recurring care — by connecting the four things most practices run separately:</strong></p>
          </div>

          {/* Looping Carousel */}
          <div className="pillar-carousel rise d2">
            <div className="carousel-track">
              <div className="carousel-slide">
                <span className="carousel-n">01</span>
                <span className="carousel-label">capturing new patients</span>
              </div>
              <div className="carousel-arrow">→</div>
              <div className="carousel-slide">
                <span className="carousel-n">02</span>
                <span className="carousel-label">converting every inquiry</span>
              </div>
              <div className="carousel-arrow">→</div>
              <div className="carousel-slide">
                <span className="carousel-n">03</span>
                <span className="carousel-label">reactivating lost patients</span>
              </div>
              <div className="carousel-arrow">→</div>
              <div className="carousel-slide">
                <span className="carousel-n">04</span>
                <span className="carousel-label">keeping them coming back</span>
              </div>
              <div className="carousel-arrow carousel-loop">↻</div>
              {/* Duplicate for infinite scroll */}
              <div className="carousel-slide">
                <span className="carousel-n">01</span>
                <span className="carousel-label">capturing new patients</span>
              </div>
              <div className="carousel-arrow">→</div>
              <div className="carousel-slide">
                <span className="carousel-n">02</span>
                <span className="carousel-label">converting every inquiry</span>
              </div>
              <div className="carousel-arrow">→</div>
              <div className="carousel-slide">
                <span className="carousel-n">03</span>
                <span className="carousel-label">reactivating lost patients</span>
              </div>
              <div className="carousel-arrow">→</div>
              <div className="carousel-slide">
                <span className="carousel-n">04</span>
                <span className="carousel-label">keeping them coming back</span>
              </div>
              <div className="carousel-arrow carousel-loop">↻</div>
            </div>
          </div>

          <div className="system-foot rise d3" style={{ marginTop: '30px' }}>
            A <span className="u">full schedule</span> isn't our differentiator. It's our promise.
          </div>
        </div>
      </section>

      {/* SYSTEM */}
      <section className="system" id="system">
        <div className="wrap">
          <div className="system-head">
            <span className="eyebrow rise">
              <span className="spark" aria-hidden="true">
                <Spark />
              </span> 
              The system
            </span>
            <h2 className="disp rise d1">One machine. Four moving parts.</h2>
            <p className="rise d1">We build the complete engine that turns attention into booked patients — and one-time visits into recurring care.</p>
          </div>

          <div className="rise d1">
            <div className="pillar">
              <span className="n">01</span><span className="name">Capture</span>
              <span className="desc">New patients via ads, local SEO, and a real lead magnet (not a "book now" button).</span>
              <span className="cat">Demand</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9"/>
              </svg>
            </div>
            <div className="pillar">
              <span className="n">02</span><span className="name">Convert</span>
              <span className="desc">Missed-call text-back, booking scripts, and same-day follow-up so no inquiry dies in voicemail.</span>
              <span className="cat">Bookings</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9"/>
              </svg>
            </div>
            <div className="pillar">
              <span className="n">03</span><span className="name">Reactivate</span>
              <span className="desc">The dormant/recall list that's pure found-money in week one.</span>
              <span className="cat">Found money</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9"/>
              </svg>
            </div>
            <div className="pillar">
              <span className="n">04</span><span className="name">Retain &amp; refer</span>
              <span className="desc">Reviews, recall, and referrals that make every future patient cheaper to get.</span>
              <span className="cat">Lifetime value</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9"/>
              </svg>
            </div>
          </div>

          <p className="system-foot rise d1">A guy selling "10 leads a week" is selling water into a leaky bucket. <span className="u">We sell the bucket and the water.</span></p>
        </div>
      </section>

      {/* RECIPE / VENN */}
      <section className="recipe inv" id="recipe">
        <div className="wrap">
          <span className="eyebrow rise">
            <span className="spark" aria-hidden="true">
              <Spark />
            </span> 
            How a chair gets filled
          </span>
          <h2 className="disp rise d1">The right patient, at the right moment.</h2>
          <p className="sub rise d2">A booked appointment isn't luck — it's an overlap you can manufacture on purpose. <span className="em">Hover the diagram.</span></p>

          <div className="venn-stage rise d2">
            <div>
              <svg 
                className="venn-svg" 
                id="venn" 
                viewBox="0 0 680 460" 
                role="img" 
                aria-label="Venn diagram: what your practice offers, what patients are searching for, and a booked appointment in the overlap."
                onMouseMove={handleVennMouseMove}
                onMouseLeave={handleVennMouseLeave}
                ref={svgRef}
                data-active={activeRegion || undefined}
              >
                <defs>
                  <clipPath id="clipC1"><circle cx="250" cy="230" r="155"/></clipPath>
                  <mask id="notC2"><rect width="680" height="460" fill="#fff"/><circle cx="430" cy="230" r="155" fill="#000"/></mask>
                  <mask id="notC1"><rect width="680" height="460" fill="#fff"/><circle cx="250" cy="230" r="155" fill="#000"/></mask>
                </defs>
                <circle className="venn-fill fill-left" cx="250" cy="230" r="155" fill="var(--accent-2)" mask="url(#notC2)"/>
                <circle className="venn-fill fill-right" cx="430" cy="230" r="155" fill="var(--accent-2)" mask="url(#notC1)"/>
                <circle className="venn-fill fill-lens" cx="430" cy="230" r="155" fill="var(--accent-2)" clipPath="url(#clipC1)"/>
                <circle className="venn-ring" cx="250" cy="230" r="155"/>
                <circle className="venn-ring" cx="430" cy="230" r="155"/>
                
                {/* Text Labels inside SVG */}
                <text className="venn-lbl side lbl-left" x="200" y="230">Your Chairs</text>
                <text className="venn-lbl side lbl-right" x="480" y="230">Their Intent</text>
                <text className="venn-lbl mid lbl-mid" x="340" y="230">Filled Chair</text>
                
                <rect className="venn-hit" id="vennHit" x="0" y="0" width="680" height="460" tabIndex={0} role="button" aria-label="Explore the diagram regions"/>
              </svg>
            </div>
            
            <div className="venn-panel" id="vennPanel">
              {!activeRegion && (
                <div className="default">
                  <span className="p-ey">Interactive</span>
                  <p className="hint">Hover each region of the diagram to reveal what it means.</p>
                </div>
              )}
              {activeRegion === 'left' && (
                <div>
                  <span className="p-ey">What your practice offers</span>
                  <h3>Your chairs</h3>
                  <p>Open hygiene slots, expertise, the treatments you'd like more of, and the hours you're actually available. The value you already have.</p>
                </div>
              )}
              {activeRegion === 'right' && (
                <div>
                  <span className="p-ey">What patients are searching for</span>
                  <h3>Their intent</h3>
                  <p>An overdue cleaning, emergency relief, Invisalign, a dentist who takes their insurance, someone open Saturday. A need, right now.</p>
                </div>
              )}
              {activeRegion === 'lens' && (
                <div>
                  <span className="p-ey">The overlap</span>
                  <h3>A booked appointment</h3>
                  <p>When your availability meets a patient's intent at the moment they're ready to act — that's a filled chair. The system exists to make that overlap happen on purpose, every week.</p>
                </div>
              )}
            </div>
          </div>

          <div className="venn-cards">
            <div className="venn-card">
              <span className="c-ey">What your practice offers</span><h4>Your chairs</h4>
              <p>Open hygiene slots, expertise, the treatments you'd like more of, and the hours you're actually available. The value you already have.</p>
            </div>
            <div className="venn-card">
              <span className="c-ey">What patients are searching for</span><h4>Their intent</h4>
              <p>An overdue cleaning, emergency relief, Invisalign, a dentist who takes their insurance, someone open Saturday. A need, right now.</p>
            </div>
            <div className="venn-card">
              <span className="c-ey">The overlap</span><h4>A booked appointment</h4>
              <p>When your availability meets a patient's intent at the moment they're ready to act — that's a filled chair. The system exists to make that overlap happen on purpose, every week.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LOGO CAROUSEL */}
      <section className="logos" id="clients">
        <div className="cap">
          <span className="spark" aria-hidden="true">
            <Spark />
          </span> 
          Practices we've worked with
        </div>
        <div className="marquee">
          <div className="logos-track" id="logosTrack">
            {/* Set 1 */}
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3C6 7 6 17 12 21 18 17 18 7 12 3Z"/><path d="M12 3v18"/></svg><span className="lname">Maple Grove<em>Family Dental</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 8l4 4.5L16 8M12 12.5V17"/></svg><span class="lname">Dr. Young's<em>Dental</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4C4 4.4 3.2 6.4 3.6 9c.4 3 1 4.6 1.9 7.4.5 1.5 1.9 1.4 2.2-.1l.7-3.5c.2-.9 1-.9 1.2 0l.7 3.5c.3 1.5 1.7 1.6 2.2.1.9-2.8 1.5-4.4 1.9-7.4.4-2.6-.4-4.6-2.4-5-1.2-.2-1.9.5-2.8.5S7.2 3.8 6 4Z"/></svg><span className="lname">Sanjay<em>Dental</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8c2-2 4-2 6 0s4 2 6 0M3 12c2-2 4-2 6 0s4 2 6 0M3 16c2-2 4-2 6 0s4 2 6 0"/></svg><span className="lname">Riverstone<em>Dental Co.</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 11a7 7 0 0 0 14 0"/><circle cx="9" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="8.5" r="1.1" fill="currentColor" stroke="none"/></svg><span className="lname">Bloorview<em>Smile Studio</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21V11a8 8 0 0 1 16 0v10M3 21h18M9.5 21v-6a2.5 2.5 0 0 1 5 0v6"/></svg><span className="lname">Northgate<em>Family Dental</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c3.5 4.5 6 7.7 6 10.5a6 6 0 0 1-12 0C6 10.7 8.5 7.5 12 3Z"/></svg><span className="lname">Lakeshore<em>Orthodontics</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 7.5 10H10l-4 6h5v5h2v-5h5l-4-6h2.5Z"/></svg><span className="lname">Cedar &amp; Main<em>Dental</em></span></div>
            {/* Set 2 (for continuous looping) */}
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3C6 7 6 17 12 21 18 17 18 7 12 3Z"/><path d="M12 3v18"/></svg><span className="lname">Maple Grove<em>Family Dental</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 8l4 4.5L16 8M12 12.5V17"/></svg><span className="lname">Dr. Young's<em>Dental</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4C4 4.4 3.2 6.4 3.6 9c.4 3 1 4.6 1.9 7.4.5 1.5 1.9 1.4 2.2-.1l.7-3.5c.2-.9 1-.9 1.2 0l.7 3.5c.3 1.5 1.7 1.6 2.2.1.9-2.8 1.5-4.4 1.9-7.4.4-2.6-.4-4.6-2.4-5-1.2-.2-1.9.5-2.8.5S7.2 3.8 6 4Z"/></svg><span className="lname">Sanjay<em>Dental</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8c2-2 4-2 6 0s4 2 6 0M3 12c2-2 4-2 6 0s4 2 6 0M3 16c2-2 4-2 6 0s4 2 6 0"/></svg><span className="lname">Riverstone<em>Dental Co.</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 11a7 7 0 0 0 14 0"/><circle cx="9" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="8.5" r="1.1" fill="currentColor" stroke="none"/></svg><span className="lname">Bloorview<em>Smile Studio</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21V11a8 8 0 0 1 16 0v10M3 21h18M9.5 21v-6a2.5 2.5 0 0 1 5 0v6"/></svg><span className="lname">Northgate<em>Family Dental</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c3.5 4.5 6 7.7 6 10.5a6 6 0 0 1-12 0C6 10.7 8.5 7.5 12 3Z"/></svg><span className="lname">Lakeshore<em>Orthodontics</em></span></div>
            <div className="logo"><svg className="lmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 7.5 10H10l-4 6h5v5h2v-5h5l-4-6h2.5Z"/></svg><span className="lname">Cedar &amp; Main<em>Dental</em></span></div>
          </div>
        </div>
      </section>

      {/* CLIENT RESULTS */}
      <section className={`results ${resultsIn ? 'in' : ''}`} id="results" ref={resultsRef}>
        <div className="wrap">
          <span className="eyebrow rise">
            <span className="spark" aria-hidden="true">
              <Spark />
            </span> 
            Client results
          </span>
          <h2 className="disp rise d1">Growth you can see.</h2>
          <p className="note rise d1">Documented results from Ontario practices we've built systems for — representative of what the machine produces, not a guarantee of your numbers.</p>

          <div className="results-grid rise d1">
            <div className="chart-card">
              <div className="chart-top">
                <span className="t">Booked new-patient inquiries / month</span>
                <span className="trend">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                    <path d="M4 18 10 12l4 4 6-8M14 6h6v6"/>
                  </svg> 
                  Trending up
                </span>
              </div>
              <svg className="growth-svg" viewBox="0 0 560 320" role="img" aria-label="Line chart showing booked new-patient inquiries rising month over month.">
                <line className="growth-grid" x1="40" y1="40" x2="540" y2="40"/>
                <line className="growth-grid" x1="40" y1="100" x2="540" y2="100"/>
                <line className="growth-grid" x1="40" y1="160" x2="540" y2="160"/>
                <line className="growth-grid" x1="40" y1="220" x2="540" y2="220"/>
                <line className="growth-grid" x1="40" y1="280" x2="540" y2="280"/>
                <path className="growth-area" d="M40,280 L40,250 L123,232 L206,200 L289,158 L372,124 L455,84 L538,58 L538,280 Z"/>
                <polyline className="growth-line" points="40,250 123,232 206,200 289,158 372,124 455,84 538,58"/>
                <g className="dots">
                  <circle className="growth-dot" cx="40" cy="250" r="5"/>
                  <circle className="growth-dot" cx="123" cy="232" r="5"/>
                  <circle className="growth-dot" cx="206" cy="200" r="5"/>
                  <circle className="growth-dot" cx="289" cy="158" r="5"/>
                  <circle className="growth-dot" cx="372" cy="124" r="5"/>
                  <circle className="growth-dot" cx="455" cy="84" r="5"/>
                  <circle className="growth-dot" cx="538" cy="58" r="5"/>
                </g>
                <text className="growth-xlbl" x="40" y="305">M0</text>
                <text className="growth-xlbl" x="123" y="305">M1</text>
                <text className="growth-xlbl" x="206" y="305">M2</text>
                <text className="growth-xlbl" x="289" y="305">M3</text>
                <text className="growth-xlbl" x="372" y="305">M4</text>
                <text className="growth-xlbl" x="455" y="305">M5</text>
                <text className="growth-xlbl" x="538" y="305">M6</text>
              </svg>
            </div>

            <div className="countups">
              <div className="cu">
                <div className="fig" ref={countupRefs.lift}>+0%</div>
                <div className="lab">Recall rebooking lift</div>
              </div>
              <div className="cu">
                <div className="fig" ref={countupRefs.hygiene}>+0</div>
                <div className="lab">Hygiene visits rebooked</div>
              </div>
              <div className="cu">
                <div className="fig" ref={countupRefs.google}>0.0×</div>
                <div className="lab">Google review velocity</div>
              </div>
              <div className="cu">
                <div className="fig" ref={countupRefs.pipeline}>$0K</div>
                <div className="lab">Attributed pipeline</div>
              </div>
            </div>
          </div>
        </div>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track" id="tickerTrack">
            <span className="ticker-item"><span className="tv">+72%</span><span className="tl">Recall rebooking</span></span><span className="tsep spark"><Spark /></span>
            <span className="ticker-item"><span className="tv">64/mo</span><span className="tl">New-patient inquiries</span></span><span class="tsep spark"><Spark /></span>
            <span className="ticker-item"><span className="tv">4.1×</span><span className="tl">Review velocity</span></span><span className="tsep spark"><Spark /></span>
            <span className="ticker-item"><span className="tv">$211K</span><span className="tl">Attributed pipeline</span></span><span className="tsep spark"><Spark /></span>
            <span className="ticker-item"><span className="tv">+46%</span><span className="tl">Conversion lift</span></span><span className="tsep spark"><Spark /></span>
            <span className="ticker-item"><span class="tv">57/mo</span><span className="tl">Booked opportunities</span></span><span className="tsep spark"><Spark /></span>
            <span className="ticker-item"><span className="tv">2.8×</span><span className="tl">System return</span></span><span className="tsep spark"><Spark /></span>
            <span className="ticker-item"><span className="tv">+41%</span><span className="tl">Recall reactivation</span></span><span className="tsep spark"><Spark /></span>
            <span className="ticker-item"><span className="tv">+128</span><span className="tl">Hygiene visits</span></span><span className="tsep spark"><Spark /></span>
            <span className="ticker-item"><span className="tv">−19%</span><span className="tl">No-shows</span></span><span className="tsep spark"><Spark /></span>
            <span className="ticker-item"><span className="tv">3.2×</span><span className="tl">Review velocity</span></span>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process" id="process">
        <div className="wrap">
          <span className="eyebrow rise">
            <span className="spark" aria-hidden="true">
              <Spark />
            </span> 
            How it works
          </span>
          <h2 className="disp rise d1">Audit. Build. Launch. Optimize.</h2>

          <div className="step rise">
            <div className="sn disp">01</div>
            <div>
              <div className="st">Audit</div>
              <div className="sd">We map the leaks: your recall list, intake, local search, and where calls go to die at the front desk. You get your found-money number — free.</div>
            </div>
            <div className="kpi">Leak map</div><div className="dur">Week 1</div>
          </div>
          <div className="step rise">
            <div className="sn disp">02</div>
            <div>
              <div className="st">Build</div>
              <div className="sd">Landing page, lead magnet, ad angles, recall and reminder flows, review and referral cards, and the call scripts your team will actually use.</div>
            </div>
            <div className="kpi">Launch-ready</div><div className="dur">Weeks 2–3</div>
          </div>
          <div className="step rise">
            <div className="sn disp">03</div>
            <div>
              <div className="st">Launch</div>
              <div className="sd">Paid and recall campaigns go live with call tracking and a reporting dashboard. Reactivation usually starts paying for the engagement first.</div>
            </div>
            <div className="kpi">Booked appts</div><div className="dur">Weeks 4–6</div>
          </div>
          <div className="step rise">
            <div className="sn disp">04</div>
            <div>
              <div className="st">Optimize</div>
              <div className="sd">Weekly signal reviews on creative, offer framing, landing-page friction, and follow-up timing. We scale what books and cut what doesn't.</div>
            </div>
            <div className="kpi">Lead-to-booked</div><div className="dur">Weeks 7–12</div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="why inv">
        <div className="wrap">
          <span className="eyebrow rise">
            <span className="spark" aria-hidden="true">
              <Spark />
            </span> 
            Why Ideom Dental
          </span>
          <h2 className="disp rise d1">Built for dentistry — not "local service businesses."</h2>

          <div className="why-row rise">
            <div className="h">We speak <em>dental</em></div>
            <div className="d">Recall windows, insurance resets, emergency intent, hygiene LTV. We build to how patients actually decide in this category, not a generic funnel.</div>
          </div>
          <div className="why-row rise">
            <div className="h">The <em>closed-loop</em> system</div>
            <div className="d">Anyone can run ads. We build a closed-loop system (capture → book → reactivate → review → refer → repeat). It's the mechanism that actually keeps the schedule full.</div>
          </div>
          <div className="why-row rise">
            <div className="h">Starts with <em>found money</em></div>
            <div className="d">Reactivation recovers patients you've already paid to acquire — no new ad spend — and often covers the engagement in month one.</div>
          </div>
          <div className="why-row rise">
            <div className="h">We don't sell <em>leads</em></div>
            <div className="d">We sell booked appointments, recovered patients, and full schedules. A guy selling "10 leads a week" is selling water into a leaky bucket. We sell the bucket and the water.</div>
          </div>
        </div>
      </section>

      {/* FREE GUIDE / LEAD MAGNET */}
      <section className="guide-section" id="guide">
        <div className="wrap">
          <span className="eyebrow rise">
            <span className="spark" aria-hidden="true">
              <Spark />
            </span> 
            Free Guide
          </span>
          
          <div className="guide-grid d-grid-2">
            {/* Practice Operations Guide - Inline Form */}
            <div className="guide-card rise d1">
              {/* Step 0: Teaser / Hero CTA */}
              {guideStep === 0 && (
                <div className="step-content text-center">
                  <div className="guide-badge">2026 Industry Report</div>
                  <h2 className="disp-small">The State of Dental Practice Operations 2026</h2>
                  <p className="desc-med">The Efficiency Paradox &amp; The Booking Imperative — A strategic analysis of staffing shortages, digital workflows, and margin compression in dental clinics.</p>
                  <button className="btn mt-6" onClick={() => setGuideStep(1)}>
                    Unlock the 2026 Industry Report (Free)
                    <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M5 12h14M13 6l6 6-6 6"/>
                    </svg>
                  </button>
                </div>
              )}

              {/* Step 1: Email Capture */}
              {guideStep === 1 && (
                <div className="step-content">
                  <div className="progress-bar"><div className="progress" style={{ width: '25%' }}></div></div>
                  <h3 className="step-title">Where should we send your copy?</h3>
                  <p className="step-desc">Enter your practice email to unlock the 2026 report. We'll also email you a PDF copy for your records.</p>
                  <form onSubmit={handleEmailSubmit} className="email-form">
                    <div className="input-group">
                      <input 
                        type="email" 
                        placeholder="e.g. dr.kazi@maplegrovedental.ca" 
                        value={guideEmail} 
                        onChange={(e) => setGuideEmail(e.target.value)}
                        className="text-input"
                        required
                      />
                      <button type="submit" className="btn inline-btn">
                        Next
                        <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                          <path d="M5 12h14M13 6l6 6-6 6"/>
                        </svg>
                      </button>
                    </div>
                    {emailError && <p className="error-msg">{emailError}</p>}
                  </form>
                </div>
              )}

              {/* Step 2: Operatories / Chairs */}
              {guideStep === 2 && (
                <div className="step-content">
                  <div className="progress-bar"><div className="progress" style={{ width: '50%' }}></div></div>
                  <span className="step-badge">Question 1 of 3</span>
                  <h3 className="step-title">How many active chairs (operatories) does your practice run?</h3>
                  <div className="option-list">
                    <button className="btn-option" onClick={() => { setGuideChairs('1-3'); setGuideStep(3); }}>1 – 3 Chairs</button>
                    <button className="btn-option" onClick={() => { setGuideChairs('4-7'); setGuideStep(3); }}>4 – 7 Chairs</button>
                    <button className="btn-option" onClick={() => { setGuideChairs('8+'); setGuideStep(3); }}>8+ Chairs</button>
                  </div>
                </div>
              )}

              {/* Step 3: Biggest Bottleneck */}
              {guideStep === 3 && (
                <div className="step-content">
                  <div className="progress-bar"><div className="progress" style={{ width: '75%' }}></div></div>
                  <span className="step-badge">Question 2 of 3</span>
                  <h3 className="step-title">What is your biggest operational bottleneck right now?</h3>
                  <div className="option-list">
                    <button className="btn-option" onClick={() => { setGuideBottleneck('Voicemails'); setGuideStep(4); }}>Missed calls going to voicemail</button>
                    <button className="btn-option" onClick={() => { setGuideBottleneck('Dormant recall'); setGuideStep(4); }}>A recall list that nobody has time to work</button>
                    <button className="btn-option" onClick={() => { setGuideBottleneck('Turnover'); setGuideStep(4); }}>High front-desk turnover or staffing shortages</button>
                    <button className="btn-option" onClick={() => { setGuideBottleneck('Unreachable leads'); setGuideStep(4); }}>Marketing leads that never pick up the phone</button>
                  </div>
                </div>
              )}

              {/* Step 4: Location */}
              {guideStep === 4 && (
                <div className="step-content">
                  <div className="progress-bar"><div className="progress" style={{ width: '100%' }}></div></div>
                  <span className="step-badge">Question 3 of 3</span>
                  <h3 className="step-title">Where is your dental practice located?</h3>
                  <div className="option-list">
                    <button className="btn-option" onClick={() => { setGuideLocation('GTA'); setGuideStep(5); }}>Greater Toronto Area (GTA)</button>
                    <button className="btn-option" onClick={() => { setGuideLocation('Ontario (Outside GTA)'); setGuideStep(5); }}>Ontario (Outside GTA)</button>
                    <button className="btn-option" onClick={() => { setGuideLocation('Other'); setGuideStep(5); }}>Other (Canada / US)</button>
                  </div>
                </div>
              )}

              {/* Step 5: Unlocked Report */}
              {guideStep === 5 && (
                <div className="step-content unlocked-report">
                  <div className="report-header">
                    <div className="report-meta">
                      <span className="unlocked-badge">✓ Report Unlocked</span>
                      <span className="meta-info">Prepared for: {guideEmail} • Practice Size: {guideChairs} chairs • Focus: {guideBottleneck}</span>
                    </div>
                    <h3 className="report-title">State of the Dental Practice Industry 2026</h3>
                    <div className="report-tabs">
                      <button className={`tab-btn ${reportTab === 'summary' ? 'active' : ''}`} onClick={() => setReportTab('summary')}>1. Executive Summary</button>
                      <button className={`tab-btn ${reportTab === 'dynamics' ? 'active' : ''}`} onClick={() => setReportTab('dynamics')}>2. The Efficiency Paradox</button>
                      <button className={`tab-btn ${reportTab === 'burnout' ? 'active' : ''}`} onClick={() => setReportTab('burnout')}>3. The Staffing Crisis</button>
                      <button className={`tab-btn ${reportTab === 'roi' ? 'active' : ''}`} onClick={() => setReportTab('roi')}>4. Operational ROI</button>
                    </div>
                  </div>

                  <div className="report-body">
                    {reportTab === 'summary' && (
                      <div className="tab-pane">
                        <h4>The Automation Imperative</h4>
                        <p>As we navigate 2026, the global dental services market is facing a period of unprecedented contradiction. While patient demand remains high, clinic profit margins are under siege. The Digital Revolution has successfully automated clinical procedures (CAD/CAM, digital impressions, 3D printing), but has failed to address the massive bottlenecks in practice administration.</p>
                        <blockquote className="report-quote">
                          "The competitive advantage of the next decade will not be defined by who can buy the best dental laser, but by who can automate the patient workflow that precedes and follows it."
                        </blockquote>
                        <p>Most practices treat marketing and booking as disconnected manual accidents. In 2026, the primary path to expanding EBITDA is operational consolidation—connecting capture, conversion, reactivation, and retention into a single closed-loop system.</p>
                      </div>
                    )}

                    {reportTab === 'dynamics' && (
                      <div className="tab-pane">
                        <h4>The Efficiency Paradox</h4>
                        <p>Clinics are spending hundreds of thousands of dollars on high-tech clinical equipment while leaving their scheduling and intake completely analog. This creates the <strong>Digital Efficiency Gap</strong>.</p>
                        <div className="stats-box">
                          <div className="stat-item">
                            <span className="stat-val">3 Min</span>
                            <span className="stat-desc">To take a digital scan of a patient's mouth</span>
                          </div>
                          <div className="stat-item">
                            <span className="stat-val">20 Min</span>
                            <span className="stat-desc">Chasing voicemails, manual recall, and follow-ups per case</span>
                          </div>
                        </div>
                        <p>For a typical family practice handling 30 patient inquiries or recall attempts a day, this translates to over <strong>10 hours of lost productivity daily</strong>—meaning 1.2 Full-Time Equivalents (FTEs) are fully consumed by administrative friction that generates zero clinical revenue.</p>
                      </div>
                    )}

                    {reportTab === 'burnout' && (
                      <div className="tab-pane">
                        <h4>The Front Desk Staffing Crisis</h4>
                        <p>The single greatest operational threat to dental practice viability in 2026 is front desk talent burnout. The administrative burden has risen exponentially: staff must manage multiple scanner portals, coordinate insurance claims (such as CDCP in Canada), answer constant phone inquiries, text back missed calls, and manual-dial recall list patients.</p>
                        <p>A clinic cannot hire its way out of this talent crisis. Decoupling practice volume from front desk headcount through automated reactivation engines and immediate missed-call text-back systems is the only scalable path to sustainable growth.</p>
                      </div>
                    )}

                    {reportTab === 'roi' && (
                      <div className="tab-pane">
                        <h4>The ROI of Closed-Loop Automation</h4>
                        <p>Data from Ontario practices that have implemented Ideom's closed-loop patient growth systems shows double-digit year-over-year growth in gross production and margin:</p>
                        <table className="report-table">
                          <thead>
                            <tr>
                              <th>Metric</th>
                              <th>Traditional Manual Practice</th>
                              <th>Ideom Automated Practice</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td><strong>Morning Admin Time</strong></td>
                              <td>3.5 Hours (Voicemails, portal log-ins)</td>
                              <td>20 Minutes (Auto text-back &amp; scripts)</td>
                            </tr>
                            <tr>
                              <td><strong>Dormant Recall Reactivation</strong></td>
                              <td>2% - 3% (Sporadic manual calls)</td>
                              <td>12% - 15% (Segmented SMS/email week 1)</td>
                            </tr>
                            <tr>
                              <td><strong>Turnaround to Booked Appt</strong></td>
                              <td>4 - 14 Days</td>
                              <td>Same Day (Missed-call recovery)</td>
                            </tr>
                            <tr>
                              <td><strong>Headcount to Scale</strong></td>
                              <td>Must hire additional coordinators</td>
                              <td>Grow production with existing staff</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                  
                  <div className="report-footer text-center">
                    <p>Want a complete operational assessment of your practice's scheduling leaks?</p>
                    <a href="#audit" className="btn btn-secondary mt-4">
                      Book Your Free Practice Audit
                      <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="M5 12h14M13 6l6 6-6 6"/>
                      </svg>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Lab Industry Guide - Route Link Teaser */}
            <div className="guide-card rise d1 flex-col justify-between">
              <div className="step-content text-center flex-grow flex flex-col justify-between" style={{ height: '100%' }}>
                <div>
                  <div className="guide-badge">2026 Lab Report</div>
                  <h2 className="disp-small">The State of the Dental Lab Industry 2026</h2>
                  <p className="desc-med">Labor shortages, margin compression, and the automation imperative — what winning labs are doing differently.</p>
                </div>
                <div style={{ marginTop: '24px' }}>
                  <Link to="/free-guide/dental-lab" className="btn">
                    Read the Lab Report
                    <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M5 12h14M13 6l6 6-6 6"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFER */}
      <section className="offer" id="audit">
        <div className="wrap">
          <span className="eyebrow rise">
            <span className="spark" aria-hidden="true">
              <Spark />
            </span> 
            The offer
          </span>
          <h2 className="disp rise d1">Start with a free audit. Keep the found money either way.</h2>
          <p className="rise d1">Every engagement opens with a free practice audit. We show you the leaks in your schedule and how many <strong>new-patient appointments</strong> your area can realistically produce. Then the reactivation engine goes live in week one — usually paying for the entire engagement from patients you've already lost.</p>
          <div className="guarantee rise d1">
            <span className="g-h">Our Grand Slam Guarantee</span>
            <p>We guarantee family dental practices a predictable flow of new-patient appointments — starting by recovering the patients you've already paid for and lost. We don't sell raw leads for you to chase; we sell booked appointments, recovered patients, and full schedules.</p>
          </div>
          <p className="rise d1">No long lock-in games, no vanity reporting. You'll always know your cost per booked opportunity, cost per booked appointment, and where every patient came from.</p>
          <div className="hero-cta rise d1" style={{ marginTop: '30px' }}>
            <a href="mailto:info@ideom.io?subject=Free%20practice%20audit" className="btn">
              Book my free audit
              <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a>
            <span className="btn-note">Prefer email? Write us and we'll send times.</span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq">
        <div className="wrap">
          <span className="eyebrow rise">
            <span className="spark" aria-hidden="true">
              <Spark />
            </span> 
            Straight answers
          </span>
          <div className="rise d1">
            <details open>
              <summary>How fast will I see results? <span className="pm" aria-hidden="true"></span></summary>
              <div className="ans">The conversion engine is live in week one, and reactivation is usually week-one found money — you're rebooking patients you already have. New-patient flow from paid and search ramps right after, through the first 4–6 weeks.</div>
            </details>
            <details>
              <summary>Do I need to spend more on ads? <span class="pm" aria-hidden="true"></span></summary>
              <div className="ans">Not to start. Reactivation recovers patients you've <strong>already paid to acquire</strong>, with no new ad spend. Paid acquisition scales in once the loop is closed and we know your cost per booked opportunity.</div>
            </details>
            <details>
              <summary>What if my front desk can't handle more calls? <span className="pm" aria-hidden="true"></span></summary>
              <div className="ans">That's part of the build. Missed-call text-back, routing rules, and call scripts keep demand manageable — so marketing creates booked appointments, not chaos for your team.</div>
            </details>
            <details>
              <summary>Do you guarantee new patients? <span className="pm" aria-hidden="true"></span></summary>
              <div className="ans">We guarantee a predictable flow of new-patient appointments — starting by recovering the patients you've already paid for and lost. Unlike agencies that hand you unverified leads to chase, we build the complete booking and reactivation system so you get booked appointments, not just clicks.</div>
            </details>
            <details>
              <summary>Is everything compliant? <span className="pm" aria-hidden="true"></span></summary>
              <div className="ans">Review, referral, and patient-appreciation flows are written with clear terms and marked for your clinic's compliance review. Nothing goes live without your sign-off, and we build with Ontario PHIPA / PIPEDA in mind.</div>
            </details>
            <details>
              <summary>Am I locked into a long contract? <span className="pm" aria-hidden="true"></span></summary>
              <div className="ans">No long-term trap. We open with a 90-day initial cycle to build, launch, and dial in the system. After that, it is strictly month-to-month. We want to be hired for our performance, not our paperwork.</div>
            </details>
          </div>
        </div>
      </section>

      {/* CTA / FOOTER */}
      <section className="cta inv" id="contact">
        <div className="cta-inner">
          <h2 className="rise">Let's fill your <em>chairs.</em></h2>
          <p className="lede rise d1">Tell us what you're working with. We'll tell you how many inquiries we can find, where your leaks are, and whether we'd recommend working together.</p>
          <a href="mailto:info@ideom.io" className="mail rise d1">
            info@ideom.io 
            <svg className="arrow" style={{ width: '.7em', height: '.7em' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M5 12h14M13 6l6 6-6 6"/>
            </svg>
          </a>
          <div className="cta-btns rise d2" style={{ marginTop: '40px' }}>
            <a href="mailto:info@ideom.io?subject=Free%20practice%20audit" className="btn">Book a free audit</a>
            <Link to="/" className="btn ghost">Ideom Creative Studio</Link>
          </div>
        </div>

        <div className="foot rise">
          <div>
            <div className="f-brand">
              <span className="lock">
                IDEOM
                <span className="spark" aria-hidden="true">
                  <Spark />
                </span>
              </span>
              <span className="div">Dental</span>
            </div>
            <p className="f-tag">We build patient booking machines for forward-thinking practices.</p>
          </div>
          <div className="f-col">
            <span className="f-ey">(&nbsp;Find us in Ontario&nbsp;)</span>
            <p>92 Main St, Erin, ON</p>
            <p><a href="tel:+16479695294">+1 (647) 969-5294</a></p>
          </div>
          <div className="f-col">
            <span className="f-ey">(&nbsp;Say hello&nbsp;)</span>
            <a href="mailto:info@ideom.io">info@ideom.io</a>
            <a href="https://www.linkedin.com/company/just-an-ideom" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="#">Instagram</a>
          </div>
        </div>

        <div className="f-bottom">
          <span>© 2026 Ideom. All rights reserved.</span>
          <span><Link to="/privacy-policy">Privacy</Link> &middot; <Link to="/terms-of-service">Terms</Link></span>
        </div>
      </section>

      {/* CUSTOM CURSOR */}
      {cursorVisible && (
        <div 
          className={`cursor ${cursorGrow ? 'grow' : ''}`} 
          id="cursor" 
          aria-hidden="true"
          style={{ left: cursorPos.x, top: cursorPos.y, opacity: 1 }}
        ></div>
      )}
    </div>
  );
}
