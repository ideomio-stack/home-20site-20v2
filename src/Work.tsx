import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useInView, useTransform } from 'motion/react';
import { Aperiod } from './components/Aperiod';
import {
  Linkedin,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Asterisk
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CASE_STUDIES } from './data/siteData';
import { WordReveal } from './components/WordReveal';

const Cursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState("");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleHoverStart = (e: any) => {
      const target = e.target as HTMLElement;
      if (target.closest('.hover-trigger')) {
        setIsHovering(true);
        setCursorText(target.closest('.hover-trigger')?.getAttribute('data-cursor') || "");
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleHoverStart);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleHoverStart);
    };
  }, []);

  return (
    <motion.div
      className="cursor-follower hidden lg:flex items-center justify-center text-[10px] font-bold uppercase tracking-tighter text-white z-[9999]"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        pointerEvents: 'none'
      }}
      animate={{
        x: mousePos.x - (isHovering ? 50 : 10),
        y: mousePos.y - (isHovering ? 50 : 10),
        scale: isHovering ? 2.5 : 1,
        width: isHovering ? 100 : 20,
        height: isHovering ? 100 : 20,
        backgroundColor: isHovering ? "rgba(0, 0, 0, 0.9)" : "rgba(0, 0, 0, 0.1)",
        backdropFilter: isHovering ? "blur(10px)" : "blur(4px)"
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.4 }}
    >
      {isHovering && (
        <motion.span
          initial={{ opacity: 0, scale: 0.5, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-white"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full z-[100] px-6 py-8 md:px-12 flex justify-between items-center mix-blend-difference text-white"
    >
      <Link to="/" className="flex items-center group">
        <span className="text-3xl font-bold tracking-tighter flex items-end leading-none">
          IDEOM
          <Aperiod color="white" size="1rem" className="mb-1" />
        </span>
      </Link>

      <button
        className="text-xs font-bold uppercase tracking-[0.4em] hover:opacity-50 transition-opacity"
        onClick={() => setIsOpen(true)}
      >
        (MENU)
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black text-white z-[200] flex flex-col"
          >
            <div className="flex justify-between items-center p-12">
              <span className="text-3xl font-bold tracking-tighter flex items-end leading-none">
                IDEOM
                <Aperiod color="white" size="1rem" className="mb-1" />
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold uppercase tracking-[0.4em] hover:opacity-50 transition-opacity"
              >
                (CLOSE)
              </button>
            </div>

            <div className="flex flex-col items-center justify-center flex-grow">
              {['WORK', 'SERVICES', 'ABOUT', 'CONTACT'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={item === 'WORK' ? '/work' : (item === 'ABOUT' ? '/about' : '/')}
                    className="text-7xl md:text-[min(10vw,150px)] font-bold tracking-tighter uppercase leading-[0.9] hover:italic transition-all duration-500"
                    onClick={() => setIsOpen(false)}
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </div>

             <div className="p-12 flex justify-between items-end border-t border-white/10 text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
              <div className="flex gap-12">
                <a href="https://www.linkedin.com/company/just-an-ideom" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LINKEDIN</a>
              </div>
              <p>© 2026 IDEOM STUDIO</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const MagneticButton = ({ children }: { children: React.ReactNode }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPos({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', damping: 20, stiffness: 180, mass: 0.1 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
};

const HeroHeader = () => {
  return (
    <header className="relative w-full h-[110vh] flex items-center justify-start overflow-hidden">
      <motion.div
        className="absolute inset-0 z-20 bg-black flex items-center justify-start px-6 md:px-12 pointer-events-none"
      >
        <motion.div
          initial={{ scale: 4, x: '-8%' }}
          animate={{ scale: 1, x: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col leading-[0.82] font-bold tracking-tighter uppercase select-none"
        >
          <span className="text-[18vw] text-white">
            <WordReveal text="CRAFTING" />
          </span>
          <span className="text-[18vw] text-white/30 italic">
            <WordReveal text="DIGITAL" delay={0.2} />
          </span>
          <span className="text-[18vw] text-white">
            <WordReveal text="IDEOMS" delay={0.4} />
          </span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col leading-[0.82] font-bold tracking-tighter uppercase select-none px-6 md:px-12"
      >
        {/* CRAFTING + spinning asterisk on the right */}
        <div className="flex items-center gap-6">
          <span className="text-[18vw] text-black leading-[0.82]">Crafting</span>
          <Aperiod color="black" size="5vw" className="opacity-[0.18] mt-[1vw]" />
        </div>
        <span className="text-[18vw] text-black/20 italic">Digital</span>
        <div className="flex items-center gap-12">
          <span className="text-[18vw] text-black">ideoms</span>
          <motion.div
            initial={{ rotate: 0, opacity: 0, scale: 0 }}
            animate={{ rotate: 360, opacity: 1, scale: 1 }}
            transition={{ delay: 2.8, duration: 2, ease: [0.16, 1, 0.3, 1] }}
            className="w-[10vw] h-[10vw] flex items-center justify-center text-black/5"
          >
            <Asterisk size="100%" strokeWidth={1} />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-12 right-6 md:right-12 max-w-sm text-right z-30 hidden md:flex flex-col items-end gap-12"
      >
        <p className="text-[18px] text-neutral-500 leading-tight">
          We translate complex ideas into visual languages that resonate. Every project is a unique expression of digital excellence.
        </p>

        <div
          className="flex items-center gap-6 group cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.6em] text-neutral-400 group-hover:text-black group-hover:tracking-[0.65em] transition-all duration-500">
            Explore Work
          </span>

          {/* Spinning Ideom asterisk button */}
          <div className="relative w-24 h-24 rounded-full bg-black flex items-center justify-center overflow-hidden shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:shadow-black/30 flex-shrink-0">
            <Aperiod color="white" size="2.5rem" />
          </div>
        </div>
      </motion.div>
    </header>
  );
};

// ── Typographic Project List (Proweb Inspired) ──
// Oversized typography list with hover image reveal
const TypographicProjectList = ({ projects }: { projects: any[] }) => {
  const [hoveredProject, setHoveredProject] = useState<string | number | null>(null);

  // Mouse position state for moving the image
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-full py-20 lg:py-40 group/list">
      {/* Container for the following image */}
      <AnimatePresence>
        {hoveredProject !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: mousePos.x - 300, // offset by half width
              y: mousePos.y - 200, // offset by half height
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{
              opacity: { duration: 0.3 },
              scale: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
              x: { type: "spring", damping: 30, stiffness: 200, mass: 0.5 },
              y: { type: "spring", damping: 30, stiffness: 200, mass: 0.5 },
            }}
            className="pointer-events-none fixed top-0 left-0 z-[40] hidden md:block w-[600px] h-[400px]"
          >
            {projects.map((project) => (
              project.id === hoveredProject && (
                <div
                  key={project.id}
                  className="w-full h-full rounded-2xl overflow-hidden bg-[#111] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex items-center justify-center"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full ${project.imageFit === "contain" ? "object-contain" : "object-cover"}`}
                  />
                </div>
              )
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col relative z-50">
        {projects.map((project, index) => (
          <Link
            key={project.id}
            to={project.href || "#"}
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
            className="group relative border-t border-white/10 last:border-b py-10 md:py-16 px-6 md:px-12 flex flex-col md:flex-row md:items-center gap-4 md:gap-12 transition-all duration-500 hover:bg-white/[0.02]"
          >
            {/* Index */}
            <span className="text-xl md:text-3xl italic text-white/30 group-hover:text-white/60 transition-colors">
              0{index + 1}
            </span>

            {/* Title */}
            <h2 className="text-5xl md:text-[clamp(4rem,8vw,12rem)] font-bold tracking-tighter uppercase leading-[0.85] text-white/40 group-hover:text-white md:group-hover:translate-x-8 transition-all duration-500 will-change-transform">
              {project.title}
            </h2>

            {/* Tags / Category */}
            <div className="md:ml-auto flex flex-col items-start md:items-end gap-3 mt-4 md:mt-0">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 group-hover:text-white transition-colors">
                {project.category}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-white/20">
                {project.metric} {project.metricLabel}
              </span>
            </div>

            {/* Mobile Reveal Image (Animated on Scroll) */}
            <div className="md:hidden mt-8 relative w-full h-[250px] flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: index % 2 === 0 ? -8 : 8, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, scale: 1, rotate: index % 2 === 0 ? -3 : 3, x: 0 }}
                viewport={{ amount: 0.6 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="w-[85vw] h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 z-40"
                style={{ backgroundColor: project.imageBg || '#111' }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full ${project.imageFit === "contain" ? "object-contain p-6" : "object-cover"}`}
                />
              </motion.div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default function Work() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white overflow-x-clip">
      <div className="noise" />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-black z-[100] origin-left"
        style={{ scaleX }}
      />
      <Cursor />
      <Navbar />

      <main className="relative z-10">
        <HeroHeader />

        <div className="relative z-20 bg-black -mt-20">
          <div className="max-w-[1440px] mx-auto pb-40 relative z-10" key="proweb-list-v3">
            <TypographicProjectList projects={CASE_STUDIES} />

            <section className="mt-40 py-40 relative flex flex-col items-center text-center px-6">
              <div className="absolute inset-0 bg-white/5 blur-[150px] rounded-full" />

              <motion.h2
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="text-7xl md:text-[min(12vw,180px)] font-bold tracking-tighter leading-none mb-20 bg-gradient-to-br from-white to-white/40 bg-clip-text text-transparent uppercase z-10"
              >
                Let's build <br /> your <span className="text-white italic">legacy</span>
              </motion.h2>

              <MagneticButton>
                <Link
                  to="/"
                  className="group relative inline-flex items-center justify-center w-64 h-64 rounded-full glass border border-white/10 hover:border-white/50 transition-colors duration-500 z-10"
                >
                  <div className="absolute inset-0 bg-white scale-0 group-hover:scale-100 transition-transform duration-700 rounded-full" />
                  <div className="relative z-10 flex flex-col items-center gap-4 group-hover:text-black transition-colors duration-500 text-white font-bold">
                    <span className="text-xl uppercase tracking-widest">Start Now</span>
                    <ArrowRight size={32} />
                  </div>
                </Link>
              </MagneticButton>
            </section>
          </div>
        </div>
      </main>

      <footer className="bg-black text-white pt-40 pb-12 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] bg-white/5 blur-[150px] rounded-full translate-y-1/2 translate-x-1/2" />

        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24 mb-40 text-left">
            <div className="col-span-1 lg:col-span-2 space-y-12">
              <span className="text-4xl font-bold tracking-tighter uppercase flex items-end leading-none">
                IDEOM
                <Aperiod color="white" size="0.2em" />
              </span>
              <p className="text-3xl md:text-5xl text-neutral-400 font-medium leading-tight max-w-xl">
                Transforming the digital landscape through intentional design.
              </p>
              <div className="flex gap-6">
                {[
                  { Icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/just-an-ideom' },
                ].map(({ Icon, label, href }, i) => (
                  <a key={i} href={href} target="_blank" rel="noopener noreferrer" title={label} aria-label={label} className="w-14 h-14 rounded-full glass flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 border border-white/10 text-white">
                    <Icon size={24} />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-10">
              <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white/60">Capabilities</h4>
              <ul className="space-y-4 text-sm font-medium text-neutral-400">
                {['Ads', 'AI SEO Optimization', 'SEO Optimization', 'Email Strategy', 'P/R', 'Brand Strategy'].map((item) => (
                  <li key={item} className="hover:text-white transition-colors cursor-default">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-10">
              <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white/60">Get in touch</h4>
              <div className="space-y-6 text-2xl font-medium">
                <p>info@ideom.io</p>
                <p>+1 647-969-5294</p>
                <p className="text-neutral-400 text-lg">92 Main St, Erin, ON <br /> N0B 1T0</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-12 justify-between items-center pt-12 border-t border-white/5">
            <div className="flex gap-12 text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">
              © 2026 IDEOM STUDIO
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
