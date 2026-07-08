import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Aperiod } from './components/Aperiod';
import './About.css';

const words = ['coders', 'thinkers', 'innovators', 'builders', 'designers', 'strategists', 'researchers', 'writers', 'directors', 'creators'];

export default function About() {
  // Navigation overlay menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Nav hide on scroll down
  const [navClass, setNavClass] = useState('nav');

  // Word rotor cycler
  const [wordIdx, setWordIdx] = useState(0);
  const [prevWordIdx, setPrevWordIdx] = useState(-1);

  // Philo carousel
  const [philoIdx, setPhiloIdx] = useState(0);
  const philoTrackRef = useRef<HTMLDivElement>(null);

  // Venn diagram hover tracking
  const [activeRegion, setActiveRegion] = useState<'left' | 'right' | 'lens' | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Custom cursor follower
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorGrow, setCursorGrow] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  // 1. Inject Fonts and Scroll Reveal
  useEffect(() => {
    // Add Google Font Link
    const fontId = 'google-fonts-inter-tight';
    if (!document.getElementById(fontId)) {
      const link = document.createElement('link');
      link.id = fontId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500;1,700;1,800&family=Inter:ital,wght@0,400;0,500;0,600;1,400&display=swap';
      document.head.appendChild(link);
    }

    // Scroll Reveal (rise -> in class)
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | null = null;

    if ('IntersectionObserver' in window && !reduceMotion) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
      );
      document.querySelectorAll('.rise').forEach((el) => io?.observe(el));
    } else {
      document.querySelectorAll('.rise').forEach((el) => el.classList.add('in'));
    }

    return () => {
      if (io) {
        document.querySelectorAll('.rise').forEach((el) => io?.unobserve(el));
      }
    };
  }, []);

  // 2. Hide Navigation on Scroll Down
  useEffect(() => {
    let lastY = 0;
    const handleScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastY) {
        setNavClass('nav hide');
      } else {
        setNavClass('nav');
      }
      lastY = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 3. Philo Carousel auto-rotate
  useEffect(() => {
    const SLIDES = 2;
    const timer = setInterval(() => {
      setPhiloIdx(prev => {
        const next = (prev + 1) % SLIDES;
        // update track
        if (philoTrackRef.current) {
          philoTrackRef.current.style.transform = `translateX(-${next * 50}%)`;
        }
        // update dots
        const dots = document.querySelectorAll('.philo-carousel .pc-dot');
        dots.forEach((d, i) => d.classList.toggle('active', i === next));
        return next;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // 4. Word Rotor Cycler
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const timer = setInterval(() => {
      setPrevWordIdx(wordIdx);
      setWordIdx((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [wordIdx]);

  // Helper to determine rotor classes
  const getWordClass = (i: number) => {
    if (i === wordIdx) return 'on';
    if (i === prevWordIdx) return 'out';
    return '';
  };

  // 4. Custom Cursor Follower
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
        target.closest('.svc-row') ||
        target.closest('.ind-grid span')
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

  // 5. Lock Body Scroll when Menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // 6. Handle Venn Diagram Interactions
  const handleVennMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const rx = e.clientX - rect.left;
    const ry = e.clientY - rect.top;

    // Map client coordinates to viewBox coordinates (0 to 680, 0 to 460)
    const svgX = (rx / rect.width) * 680;
    const svgY = (ry / rect.height) * 460;

    // Left Circle center (250, 230), Right Circle center (430, 230), Radius 155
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

  // Content configuration for Venn diagram regions
  const getVennContent = () => {
    switch (activeRegion) {
      case 'left':
        return (
          <div>
            <span className="p-ey">What your brand has to say</span>
            <h3>Brand</h3>
            <p>Product news, a manifesto, a launch, a stunt, a fight worth picking. The side most agencies obsess over. Necessary — and not enough.</p>
          </div>
        );
      case 'right':
        return (
          <div>
            <span className="p-ey">What your people care about</span>
            <h3>People</h3>
            <p>Culture, trends, anxieties, jokes, identity, the group chat. They aren't waiting for your campaign — they're scrolling past it. The side most brands underweight.</p>
          </div>
        );
      case 'lens':
        return (
          <div>
            <span className="p-ey">The sweet spot</span>
            <h3>Mattering</h3>
            <p>When what your brand says collides with what your people already care about — that's relevance. Shared, saved, screenshotted, talked about. That's where we live.</p>
          </div>
        );
      default:
        return (
          <div className="default">
            <span className="p-ey">The recipe</span>
            <h3>Brand × People = Mattering</h3>
            <p>Every brand has something to say. Every audience has something they care about. Relevance lives where the two collide — hover a region to see how.</p>
          </div>
        );
    }
  };

  return (
    <div className="about-page">
      {/* ============ NAV ============ */}
      <nav className={navClass} id="nav">
        <Link to="/" className="brand">
          IDEOM
          <Aperiod color="black" size="0.26em" className="mb-[0.1em]" />
        </Link>
        <button
          className="nav-menu"
          id="menuOpen"
          aria-haspopup="dialog"
          {...{ 'aria-expanded': isMenuOpen ? 'true' : 'false' }}
          onClick={() => setIsMenuOpen(true)}
        >
          (&nbsp;Menu&nbsp;)
        </button>
        <div className="nav-right">
          <Link to="/free-guide">Free Guide</Link>
        </div>
      </nav>

      {/* ============ MENU OVERLAY ============ */}
      <div className={`overlay ${isMenuOpen ? 'open' : ''}`} id="overlay" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="overlay-top">
          <Link to="/" className="brand" style={{ color: 'var(--paper-inv)' }} onClick={() => setIsMenuOpen(false)}>
            IDEOM
            <Aperiod color="white" size="0.26em" className="mb-[0.1em]" />
          </Link>
          <button className="overlay-close" id="menuClose" onClick={() => setIsMenuOpen(false)}>
            (&nbsp;Close&nbsp;)
          </button>
        </div>
        <nav className="overlay-nav">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            <span className="idx">01</span> Home
          </Link>
          <a href="#recipe" onClick={() => setIsMenuOpen(false)}>
            <span className="idx">02</span> The&nbsp;Studio
          </a>
          <a href="#work" onClick={() => setIsMenuOpen(false)}>
            <span className="idx">03</span> What&nbsp;We&nbsp;Do
          </a>
          <Link to="/dental" onClick={() => setIsMenuOpen(false)}>
            <span className="idx">04</span> Ideom&nbsp;Dental
          </Link>
          <a href="#leadership" onClick={() => setIsMenuOpen(false)}>
            <span className="idx">05</span> Leadership
          </a>
          <Link to="/free-guide" onClick={() => setIsMenuOpen(false)}>
            <span className="idx">06</span> Free&nbsp;Guide&nbsp;
            <Aperiod color="white" size="0.16em" className="mb-[0.1em]" />
          </Link>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>
            <span className="idx">07</span> Contact
          </a>
        </nav>
        <div className="overlay-foot">
          <a href="https://www.linkedin.com/company/just-an-ideom" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)}>
            LinkedIn
          </a>
          <a href="#" onClick={() => setIsMenuOpen(false)}>
            Instagram
          </a>
          <Link to="/free-guide" onClick={() => setIsMenuOpen(false)}>
            Free&nbsp;Guide
          </Link>
        </div>
      </div>

      <div id="top"></div>

      {/* ============ HERO ============ */}
      <header className="hero">
        <div className="hero-inner">
          <span className="eyebrow rise">
            <Aperiod color="black" size="11px" className="align-middle mr-2" />
            Ideom — a modern creative studio · Est. 2020
          </span>
          <p className="hero-hi rise d1">Hi. We're Ideom.</p>
          <h1 className="disp rise d1">
            <span className="l2">We minor in advertising.</span>
            <span className="l3">
              We major in{' '}
              <span className="mk" style={{ display: 'inline-flex', alignItems: 'flex-end', verticalAlign: 'baseline' }}>
                Mattering<Aperiod color="black" size="0.18em" className="ml-[0.04em]" />
              </span>
            </span>
          </h1>
          <div className="hero-foot rise d2">
            <p>A human-first studio that helps brands make things people actually care about — and keep caring about, long after the campaign ends.</p>
            <div className="hero-cue">
              <div className="lbl">Scroll to explore</div>
              <a href="#manifesto" className="big">
                Read the story{' '}
                <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M12 4v16M6 14l6 6 6-6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ============ MANIFESTO ============ */}
      <section className="manifesto" id="manifesto">
        <div className="wrap">
          <span className="eyebrow rise">
            <Aperiod color="black" size="11px" className="align-middle mr-2" />
            In plainspeak
          </span>
          <div className="body rise d1">
            <p>
              We help brands make things that <span className="em-ink">actually matter</span> to people.
            </p>
            <p>
              Brands that want to take up space in crowded spaces (like, ahem, the internet). Brands that want to get people talking. Brands that
              want to connect what they have to say to what people care about — that ever-elusive thing called <em>relevance</em>.
            </p>
            <p>
              Ideom is a modern creative studio with a human-first lens. We've taken the best of advertising, design, and design thinking, then
              married it to a deep understanding of culture, consumer, and content — to build an effective way for brands to matter. Not just today.
              For a long time.
            </p>
            <p>
              Because whether it's a video series, a social post, a launch campaign, a rebrand, an event, or a stunt — if we can't answer{' '}
              <em>"why does this matter?"</em>…
              <span className="kick">
                <span className="em-ink">well, then we probably shouldn't be doing it at all.</span>
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* ============ RECIPE / VENN ============ */}
      <section className="recipe inv" id="recipe">
        <div className="wrap">
          <span className="eyebrow rise">
            <Aperiod color="white" size="11px" className="align-middle mr-2" />
            Our recipe for brand relevance
          </span>
          <h2 className="disp rise d1">Helping brands matter in real-time — and for a long time.</h2>
          <p className="sub rise d2">
            The work that lives in the middle is the only work worth making. <span className="em">Hover the diagram.</span>
          </p>

          <div className="venn-stage rise d2">
            <div className="venn-svg-wrap">
              <svg
                ref={svgRef}
                className="venn-svg"
                id="venn"
                viewBox="0 0 680 460"
                role="img"
                aria-label="Venn diagram: what your brand has to say, what your people care about, and mattering in the overlap."
                onMouseMove={handleVennMouseMove}
                onMouseLeave={handleVennMouseLeave}
                data-active={activeRegion || undefined}
              >
                <defs>
                  <clipPath id="clipC1">
                    <circle cx="250" cy="230" r="155" />
                  </clipPath>
                  <mask id="notC2">
                    <rect width="680" height="460" fill="#fff" />
                    <circle cx="430" cy="230" r="155" fill="#000" />
                  </mask>
                  <mask id="notC1">
                    <rect width="680" height="460" fill="#fff" />
                    <circle cx="250" cy="230" r="155" fill="#000" />
                  </mask>
                </defs>
                {/* fills */}
                <circle className="venn-fill fill-left" cx="250" cy="230" r="155" mask="url(#notC2)" />
                <circle className="venn-fill fill-right" cx="430" cy="230" r="155" mask="url(#notC1)" />
                <circle className="venn-fill fill-lens" cx="430" cy="230" r="155" clipPath="url(#clipC1)" />
                {/* rings */}
                <circle className="venn-ring" cx="250" cy="230" r="155" />
                <circle className="venn-ring" cx="430" cy="230" r="155" />
                {/* labels */}
                <text className="venn-lbl side lbl-left" x="158" y="230">
                  BRAND
                </text>
                <text className="venn-lbl side lbl-right" x="522" y="230">
                  PEOPLE
                </text>
                <text className="venn-lbl mid  lbl-mid" x="340" y="230">
                  MATTERING
                </text>
                {/* interaction target */}
                <rect
                  className="venn-hit"
                  id="vennHit"
                  x="0"
                  y="0"
                  width="680"
                  height="460"
                  tabIndex={0}
                  role="button"
                  aria-label="Explore the diagram regions"
                />
              </svg>
            </div>

            {/* desktop copy panel */}
            <div className="venn-panel" id="vennPanel">
              {getVennContent()}
            </div>
          </div>

          {/* mobile fallback cards */}
          <div className="venn-cards">
            <div className="venn-card">
              <span className="c-ey">What your brand has to say</span>
              <h4>Brand</h4>
              <p>Product news, a manifesto, a launch, a stunt, a fight worth picking. The side most agencies obsess over. Necessary — and not enough.</p>
            </div>
            <div className="venn-card">
              <span className="c-ey">What your people care about</span>
              <h4>People</h4>
              <p>Culture, trends, anxieties, jokes, identity, the group chat. They aren't waiting for your campaign — they're scrolling past it. The side most brands underweight.</p>
            </div>
            <div className="venn-card">
              <span className="c-ey">The sweet spot</span>
              <h4>Mattering</h4>
              <p>When what your brand says collides with what your people already care about — that's relevance. Shared, saved, screenshotted, talked about. That's where we live.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TIMELINE ============ */}
      <section className="timeline">
        <div className="wrap">
          <span className="eyebrow rise">
            <Aperiod color="black" size="11px" className="align-middle mr-2" />
            A history of making things that matter
          </span>
          <h2 className="disp rise d1">Milestones, not mission statements.</h2>
          <div className="mile rise">
            <div className="yr disp">2020</div>
            <div>
              <div className="m-t">The studio opens</div>
              <div className="m-d">Two people, one belief: advertising is the minor, mattering is the major. We start small, on purpose.</div>
            </div>
          </div>
          <div className="mile rise">
            <div className="yr disp">2022</div>
            <div>
              <div className="m-t">We stop calling ourselves an agency</div>
              <div className="m-d">Our first full brand systems ship. Strategy, identity, and content built as one thing — because that's how people actually experience a brand.</div>
            </div>
          </div>
          <div className="mile rise">
            <div className="yr disp">2024</div>
            <div>
              <div className="m-t">Full-stack, one throughline</div>
              <div className="m-d">Paid, SEO, email, and PR come under one roof — a sales-first engine wired to outcomes, not deliverables.</div>
            </div>
          </div>
          <div className="mile rise">
            <div className="yr disp">2025</div>
            <div>
              <div className="m-t">A division built for dentistry</div>
              <div className="m-d">Ideom Dental launches — the same standard, focused on one industry that most agencies get generically wrong.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PHILOSOPHY ============ */}
      <section className="philo">
        <div className="wrap philo-grid">
          <div className="philo-img rise philo-carousel">
            <div className="pc-track" ref={philoTrackRef}>
              <div className="pc-slide">
                <img src="/about-philo-new.png" alt="The Ideom Team" className="w-full h-full object-cover" />
              </div>
              <div className="pc-slide">
                <img src="/about-culture2.avif" alt="Ideom Culture" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="pc-dots" aria-hidden="true">
              <span className="pc-dot active" data-idx="0" />
              <span className="pc-dot" data-idx="1" />
            </div>
            <span className="cap">The Ideom Team</span>
          </div>
          <div>
            <span className="eyebrow rise">
              <Aperiod color="black" size="11px" className="align-middle mr-2" />
              Human-centered storytelling
            </span>
            <p className="lede rise d1">
              From day one, we've differentiated by understanding people better than anyone else — customers, fans, a whole generation, or the team
              inside the brand.
            </p>
            <p className="sub rise d2">
              We pioneer (and steal, and remix) methods for studying human behavior, then translate the findings into ideas worth making. Observe,
              understand, interpret, create — that loop is still our most valuable capability. Lead with empathy and you ask better questions; ask
              better questions and you make better things.
            </p>
            <div className="pquote rise d3">
              "Mattering isn't a deliverable. It's the only outcome we measure twice."
              <span className="pquote-by">— Fuad Kazi, Founder</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WE ARE ___ + TEAM PHOTO OVERLAY ============ */}
      <section className="studio-moment weare-overlay">
        <div className="wrap">
          <div className="moment-banner rise">
            <img src="/about-culture.jpg" alt="Ideom Culture" className="w-full h-full object-cover bw-reveal" />
            {/* Carousel overlaid on the team photo */}
            <div className="weare-on-photo">
              <div className="lead">We are</div>
              <div className="rotor" id="rotor" aria-label={words.join(', ')}>
                {words.map((word, idx) => (
                  <span key={word} className={getWordClass(idx)}>
                    {word}
                  </span>
                ))}
              </div>
              <p className="tail">We design, build, and deliver. No fluff, no filler — just work that matters.</p>
            </div>
            <span className="cap">The Ideom Team</span>
          </div>
        </div>
      </section>

      {/* ============ WHAT WE DO ============ */}
      <section className="dowork" id="work">
        <div className="wrap">
          <div className="dowork-head">
            <div>
              <span className="eyebrow rise">
                <Aperiod color="black" size="11px" className="align-middle mr-2" />
                Select services
              </span>
              <h2 className="disp rise d1" style={{ marginTop: 14 }}>
                What we do.
              </h2>
            </div>
          </div>

          <div className="rise d1">
            <a className="svc-row" href="#contact">
              <span className="n">01</span>
              <span className="name">Brand Strategy</span>
              <span className="cat">Identity</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <a className="svc-row" href="#contact">
              <span className="n">02</span>
              <span className="name">Creative Direction</span>
              <span className="cat">Vision</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <a className="svc-row" href="#contact">
              <span className="n">03</span>
              <span className="name">Visual Identity &amp; Web</span>
              <span className="cat">Craft</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <a className="svc-row" href="#contact">
              <span className="n">04</span>
              <span className="name">Paid Media &amp; Performance</span>
              <span className="cat">Performance</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <a className="svc-row" href="#contact">
              <span className="n">05</span>
              <span className="name">AI SEO &amp; Visibility</span>
              <span className="cat">Visibility</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <a className="svc-row" href="#contact">
              <span className="n">06</span>
              <span className="name">Email &amp; Lifecycle</span>
              <span className="cat">Retention</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <a className="svc-row" href="#contact">
              <span className="n">07</span>
              <span className="name">Campaign &amp; Content</span>
              <span className="cat">Reach</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <a className="svc-row" href="#contact">
              <span className="n">08</span>
              <span className="name">PR &amp; Social-First Storytelling</span>
              <span className="cat">Influence</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <a className="svc-row" href="#contact">
              <span className="n">09</span>
              <span className="name">Launch &amp; Go-to-Market</span>
              <span className="cat">Momentum</span>
              <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          </div>

          <div className="industries">
            <span className="eyebrow rise">
              <Aperiod color="black" size="11px" className="align-middle mr-2" />
              Select industries
            </span>
            <div className="ind-grid rise d1">
              <span>Technology &amp; AI</span>
              <span>Dental &amp; Healthcare</span>
              <span>Custom Apparel &amp; Sportswear</span>
              <span>Fashion &amp; Beauty</span>
              <span>Lifestyle &amp; Wellness</span>
              <span>Hospitality &amp; F&amp;B</span>
              <span>E-commerce &amp; DTC</span>
              <span>Real Estate</span>
              <span>Culture &amp; Entertainment</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="process">
        <div className="wrap">
          <span className="eyebrow rise">
            <Aperiod color="black" size="11px" className="align-middle mr-2" />
            How we work
          </span>
          <h2 className="disp rise d1">Four steps. One question.</h2>

          <div className="step rise">
            <div className="sn disp">01</div>
            <div>
              <div className="st">Discovery &amp; Understanding</div>
              <div className="sd">We go deep on your business, audience, goals, and the cultural moment you're trying to land in. We listen more than we talk.</div>
            </div>
            <div className="dur">1–2 weeks</div>
          </div>
          <div className="step rise">
            <div className="sn disp">02</div>
            <div>
              <div className="st">Strategy &amp; Planning</div>
              <div className="sd">We craft the brief nobody else would write — the one that answers "why does this matter?" before anyone touches a tool.</div>
            </div>
            <div className="dur">2–3 weeks</div>
          </div>
          <div className="step rise">
            <div className="sn disp">03</div>
            <div>
              <div className="st">Design &amp; Build</div>
              <div className="sd">We make. Iterate. Ship. We sweat the details until the work feels inevitable.</div>
            </div>
            <div className="dur">4–8 weeks</div>
          </div>
          <div className="step rise">
            <div className="sn disp">04</div>
            <div>
              <div className="st">Launch &amp; Beyond</div>
              <div className="sd">We don't ghost after delivery. We measure what mattered, refine what didn't, and stay close — because relevance is a verb.</div>
            </div>
            <div className="dur">Ongoing</div>
          </div>
        </div>
      </section>

      {/* ============ ADVANTAGE ============ */}
      <section className="adv inv">
        <div className="wrap">
          <span className="eyebrow rise">
            <Aperiod color="white" size="11px" className="align-middle mr-2" />
            The Ideom advantage
          </span>
          <h2 className="disp rise d1">The care of an in-house team. The speed of an agency.</h2>
          <p className="sub rise d2">
            Sitting at the intersection of people and technology, strategy and creativity — we help you tell a story that resonates, and keeps
            resonating long after the campaign ends.
          </p>

          <div className="adv-row rise">
            <div className="a-h">
              Faster than a <em>traditional agency</em>
            </div>
            <div className="a-d">No layers. The senior people you meet are the senior people doing the work.</div>
          </div>
          <div className="adv-row rise">
            <div className="a-h">
              More strategic than a <em>freelancer</em>
            </div>
            <div className="a-d">A full team of disciplines, working in lockstep — not one generalist stretched thin.</div>
          </div>
          <div className="adv-row rise">
            <div className="a-h">
              More flexible than <em>in-house</em>
            </div>
            <div className="a-d">Scale up, scale down, or plug into a single moment. You pay for momentum, not headcount.</div>
          </div>
          <div className="adv-row rise">
            <div className="a-h">
              More accountable than <em>all three</em>
            </div>
            <div className="a-d">We tie our work to outcomes you actually care about — LTV, brand search, share of voice, conversion.</div>
          </div>
        </div>
      </section>

      {/* ============ NUMBERS ============ */}
      <section className="numbers">
        <div className="wrap num-grid">
          <div className="num rise">
            <div className="fig disp">40+</div>
            <div className="lab">Projects shipped</div>
          </div>
          <div className="num rise d1">
            <div className="fig disp">15+</div>
            <div className="lab">Years combined experience</div>
          </div>
          <div className="num rise d2">
            <div className="fig disp">9</div>
            <div className="lab">Industries served</div>
          </div>
          <div className="num rise d3">
            <div className="fig disp">1</div>
            <div className="lab">Question we ask first</div>
          </div>
        </div>
      </section>

      {/* ============ TEAM ============ */}
      <section className="team" id="leadership">
        <div className="wrap">
          <span className="eyebrow rise">
            <Aperiod color="black" size="11px" className="align-middle mr-2" />
            Leadership
          </span>
          <h2 className="disp rise d1">Experience, expertise, and wide-eyed imagination.</h2>
          <p className="intro rise d1">
            We don't just hire creatives. From registered nurses to magicians, architects to chefs — our flavor of creativity comes from the alchemy
            of lived experience.
          </p>

          <div className="team-grid">
            <div className="member rise">
              <div className="por">
                <img src="/team-fuad.jpg" alt="Fuad Kazi" className="w-full h-full object-cover" />
              </div>
              <div className="name">
                <span className="tok">Fuad Kazi</span>
              </div>
              <div className="role">CEO / Creative Director</div>
              <div className="bio">Sets the studio's voice and standard. Formerly leading creative campaigns at top-tier global agencies, he founded Ideom to build work that transcends traditional formats.</div>
            </div>
            <div className="member rise d1">
              <div className="por">
                <img src="/team-phat.jpg" alt="Phat Tran" className="w-full h-full object-cover" />
              </div>
              <div className="name">
                <span className="tok">Phat Tran</span>
              </div>
              <div className="role">CTO / Head of Design</div>
              <div className="bio">Directs the technical architecture and development pipelines. With over a decade of building high-performance web systems and scaling engineering teams, he ensures our code is as clean as our designs. Outside the office, he is a mechanical keyboard builder.</div>
            </div>
            <div className="member rise d2">
              <div className="por">
                <img src="/team-david.jpg" alt="David Margolistar" className="w-full h-full object-cover" />
              </div>
              <div className="name">
                <span className="tok">David Margolistar</span>
              </div>
              <div className="role">Co-Founder / Growth Specialist</div>
              <div className="bio">Guides the strategy and growth initiatives of the studio. Drawing on years of experience scaling direct-to-consumer brands and creative agencies, he helps brands find their voice in crowded markets. When offline, he's an avid runner.</div>
            </div>
            <div className="member rise d3">
              <div className="por">
                <img src="/team-mohamad.jpg" alt="Mohamad Atcha" className="w-full h-full object-cover" />
              </div>
              <div className="name">
                <span className="tok">Mohamad Atcha</span>
              </div>
              <div className="role">Dental Marketing Strategist</div>
              <div className="bio">Spearheads our dental marketing and healthcare strategy initiatives. He brings specialized industry insights to deliver performance campaigns that actually convert. Ask him about his magic tricks and card chemistry.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VALUES ============ */}
      <section className="values">
        <div className="wrap">
          <span className="eyebrow rise">
            <Aperiod color="black" size="11px" className="align-middle mr-2" />
            What we believe
          </span>
          <div className="val rise">
            <h3>Empathy first.</h3>
            <p>Before tools, before tactics, before opinions. Understanding people is the whole job — everything else is downstream.</p>
          </div>
          <div className="val rise">
            <h3>Mattering over noise.</h3>
            <p>Loud is easy. Resonant is the job. We'd rather be talked about than merely seen.</p>
          </div>
          <div className="val rise">
            <h3>Craft is non-negotiable.</h3>
            <p>Pixels, words, frames, code — all of it. The details are the difference between good and inevitable.</p>
          </div>
          <div className="val rise">
            <h3>Iteration is honesty.</h3>
            <p>First answers are rarely best answers. We show our thinking and we change our minds when the work asks us to.</p>
          </div>
          <div className="val rise">
            <h3>Show the work.</h3>
            <p>Transparency in process. Transparency in pricing. Transparency in results.</p>
          </div>
        </div>
      </section>

      {/* ============ CTA / FOOTER ============ */}
      <section className="cta inv" id="contact">
        <div className="cta-inner">
          <h2 className="rise">
            Let's make something that <em>matters.</em>
          </h2>
          <p className="lede rise d1">Tell us what you're working on. We'll tell you whether it's worth making — and how we'd make it.</p>
          <a href="mailto:info@ideom.io" className="mail rise d1">
            info@ideom.io{' '}
            <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <div className="cta-btns rise d2">
            <Link to="/work">See the work</Link>
            <a href="mailto:info@ideom.io?subject=30-min intro">Book a 30-min intro</a>
            <Link to="/dental">Ideom Dental</Link>
          </div>
        </div>

        <div className="foot rise">
          <div>
            <div className="f-brand">
              IDEOM
              <Aperiod color="white" size="0.26em" className="mb-[0.1em]" />
            </div>
            <p className="f-tag">We minor in advertising. We major in Mattering<Aperiod color="white" size="0.22em" className="ml-[0.04em]" /></p>
          </div>
          <div className="f-col">
            <span className="f-ey">(&nbsp;Trouvez-nous en Ontario&nbsp;)</span>
            <p>92 Main St, Erin, ON</p>
            <p>
              <a href="tel:+16479695294">+1 (647) 969-5294</a>
            </p>
          </div>
          <div className="f-col">
            <span className="f-ey">(&nbsp;Voilà — dites bonjour&nbsp;)</span>
            <a href="mailto:info@ideom.io">info@ideom.io</a>
            <a href="https://www.linkedin.com/company/just-an-ideom" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="#">Instagram</a>
          </div>
        </div>

        <div className="f-bottom">
          <span>© {new Date().getFullYear()} Ideom. All rights reserved.</span>
          <span>
            <Link to="/privacy-policy">Privacy</Link> · <Link to="/terms-of-service">Terms</Link>
          </span>
        </div>
      </section>

      {/* Custom cursor dot */}
      <div
        className={`cursor ${cursorGrow ? 'grow' : ''}`}
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          opacity: cursorVisible ? 1 : 0,
        }}
        aria-hidden="true"
      />
    </div>
  );
}
