import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Aperiod } from './components/Aperiod';
import {
  Lock, Mail, Menu, X, ArrowUpRight, CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

/* ── Reusable Component for Access Gates ── */

function AccessGate({
  step,
  unlockedLevel,
  onUnlock,
  children,
  emailError,
  email,
  setEmail,
  labSize,
  setLabSize,
  digitalPct,
  setDigitalPct,
}: {
  step: number;
  unlockedLevel: number;
  onUnlock: (data: any) => void;
  children: React.ReactNode;
  emailError: string;
  email: string;
  setEmail: (val: string) => void;
  labSize: string;
  setLabSize: (val: string) => void;
  digitalPct: string;
  setDigitalPct: (val: string) => void;
}) {
  const isUnlocked = unlockedLevel >= step;
  const isNext = unlockedLevel === step - 1;

  return (
    <div className="relative">
      <div
        className={`transition-all duration-1000 ${!isUnlocked ? 'blur-2xl select-none pointer-events-none opacity-20' : ''
          }`}
      >
        {children}
      </div>

      {!isUnlocked && isNext && (
        <div className="absolute inset-0 flex items-start justify-center z-10 px-6 pt-20">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-black text-white p-8 md:p-10 max-w-md w-full border border-white/10 sticky top-40 shadow-[0_0_100px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-14 h-14 bg-white flex items-center justify-center">
                <Lock className="text-black w-7 h-7" />
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    className="space-y-6 w-full"
                  >
                    <div className="space-y-2">
                      <h4 className="italic text-3xl">Want to keep reading?</h4>
                      <p className="text-xs opacity-60 leading-relaxed uppercase tracking-widest font-bold">
                        Enter your professional email to unlock the next section
                      </p>
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!email || !email.includes('@')) return;
                        onUnlock({ email });
                      }}
                      className="space-y-4"
                    >
                      <input
                        type="email"
                        placeholder="e.g. operations@elitelabs.ca"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/20 px-6 py-4 text-sm text-white focus:outline-none focus:border-white transition-all text-center"
                        required
                      />
                      {emailError && <p className="text-red-500 text-xs">{emailError}</p>}
                      <button
                        type="submit"
                        className="w-full py-4 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-white/90 transition-all"
                      >
                        Unlock Next Section
                      </button>
                    </form>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    className="space-y-6 w-full"
                  >
                    <div className="space-y-2">
                      <h4 className="italic text-3xl">Qualifying Step</h4>
                      <p className="text-xs opacity-60 leading-relaxed uppercase tracking-widest font-bold">
                        How large is your lab operation?
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {['1 – 5 Technicians', '6 – 15 Technicians', '16+ Technicians (Multi-location)'].map((opt) => (
                        <button
                          key={opt}
                          onClick={() => {
                            setLabSize(opt);
                            onUnlock({ labSize: opt });
                          }}
                          className="w-full py-4 text-xs font-bold uppercase tracking-widest border border-white/20 hover:bg-white hover:text-black hover:border-white transition-all"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    className="space-y-6 w-full"
                  >
                    <div className="space-y-2">
                      <h4 className="italic text-3xl">Final Question</h4>
                      <p className="text-xs opacity-60 leading-relaxed uppercase tracking-widest font-bold">
                        What percentage of your cases arrive digitally?
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {['Less than 25%', '25% – 75%', 'Over 75% digital'].map((opt) => (
                        <button
                          key={opt}
                          onClick={() => {
                            setDigitalPct(opt);
                            onUnlock({ digitalPct: opt });
                          }}
                          className="w-full py-4 text-xs font-bold uppercase tracking-widest border border-white/20 hover:bg-white hover:text-black hover:border-white transition-all"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default function DentalLabGuide() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [unlockedLevel, setUnlockedLevel] = useState(0);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [labSize, setLabSize] = useState('');
  const [digitalPct, setDigitalPct] = useState('');

  // Nav hide on scroll
  const [navClass, setNavClass] = useState('nav');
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

  const handleUnlock = (data: any) => {
    if (unlockedLevel === 0) {
      if (!data.email || !data.email.includes('@')) {
        setEmailError('Please enter a valid email address.');
        return;
      }
      setEmailError('');
    }
    setUnlockedLevel((prev) => prev + 1);
  };

  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-black/5 bg-white/80 backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4">
            <span className="font-bold text-2xl tracking-tighter flex items-center leading-none">
              IDEOM
              <Aperiod color="black" size="0.2em" />
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <a href="/dental" className="text-sm font-bold uppercase tracking-wider opacity-60 hover:opacity-100 transition-opacity">
              (&nbsp;Back to Dental&nbsp;)
            </a>
            <button
              onClick={() => setIsMenuOpen(true)}
              className="text-black hover:opacity-60 transition-opacity"
              aria-label="Open menu"
              title="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black text-white z-[9999] flex flex-col justify-between p-6 md:p-12"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-2xl tracking-tighter flex items-center leading-none">
                IDEOM
                <Aperiod color="white" size="0.2em" />
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:opacity-60 transition-opacity"
                aria-label="Close menu"
                title="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col gap-6 text-4xl md:text-6xl font-bold tracking-tighter max-w-4xl">
              <a href="/dental" style={{ color: '#176B60' }} onClick={() => setIsMenuOpen(false)} className="hover:line-through transition-all">01 Ideom Dental</a>
              <Link to="/work" onClick={() => setIsMenuOpen(false)} className="hover:line-through transition-all">02 Work</Link>
              <Link to="/services" onClick={() => setIsMenuOpen(false)} className="hover:line-through transition-all">03 Services</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="hover:line-through transition-all">04 About</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="hover:line-through transition-all">05 Contact</Link>
              <Link to="/free-guide" onClick={() => setIsMenuOpen(false)} className="hover:line-through transition-all">06 Free Guide</Link>
            </nav>
            <div className="flex flex-col sm:flex-row justify-between gap-6 opacity-40 text-xs font-bold uppercase tracking-widest">
              <span>92 Main St, Erin, ON</span>
              <a href="mailto:info@ideom.io">info@ideom.io</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Banner */}
      <section className="pt-40 pb-20 px-6 border-b border-black/5 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-block bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-1.5">
            2026 Industry Report
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] text-black">
            The State of the Dental Lab Industry 2026
          </h1>
          <p className="text-lg md:text-xl opacity-60 max-w-2xl leading-relaxed">
            Labor shortages, margin compression, and the automation imperative. A strategic deep-dive into the forces reshaping fabrication.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        {/* SECTION 1: Always visible */}
        <section className="prose max-w-none space-y-8">
          <p className="text-xl leading-relaxed text-black/80 font-medium">
            The dental lab industry in 2026 is facing a surprising contradiction: demand is rising, digital adoption is accelerating — yet many labs feel more operational pressure than ever.
          </p>
          <p className="text-base text-[#6B6B6B] leading-relaxed">
            This is the <strong>efficiency paradox</strong>: even as fabrication becomes faster and more standardized, labs still struggle to scale profitably — because the real bottleneck isn't production anymore. It's everything around production.
          </p>

          <h3 className="text-2xl font-bold tracking-tight text-black mt-12">The 3 Forces Reshaping Dental Labs in 2026</h3>
          <div className="space-y-6 text-[#6B6B6B] leading-relaxed">
            <p>
              <strong>1) Labor Shortage Isn't Temporary:</strong> The technician shortage isn't a hiring problem. It's structural. Many regions have an aging workforce, fewer new technicians entering the industry, and rising wage pressure. Labs that rely on "just hiring more people" will hit a wall.
            </p>
            <p>
              <strong>2) Administrative Friction Is Eating Margins:</strong> Every case includes invisible work: downloading scans, entering prescriptions, checking missing info, fixing errors, coordinating updates. This work adds up fast — and it often grows faster than production volume.
            </p>
            <p>
              <strong>3) Margin Compression Is Accelerating:</strong> Material costs, labor costs, and turnaround expectations are all rising at the same time. That puts labs in a squeeze where "doing more work" doesn't always mean "making more profit."
            </p>
          </div>
        </section>

        {/* ACCESS GATE 1: Requires Email */}
        <AccessGate
          step={1}
          unlockedLevel={unlockedLevel}
          onUnlock={handleUnlock}
          email={email}
          setEmail={setEmail}
          emailError={emailError}
          labSize={labSize}
          setLabSize={setLabSize}
          digitalPct={digitalPct}
          setDigitalPct={setDigitalPct}
        >
          <section className="mt-20 pt-20 border-t border-black/5 space-y-8 prose max-w-none">
            <h2 className="text-3xl font-bold tracking-tight text-black">What Winning Labs Are Doing Differently</h2>
            <p className="text-[#6B6B6B] leading-relaxed">
              The most resilient labs aren't betting their future on faster milling or better printers. They're investing in <strong>operational automation</strong>:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-[#6B6B6B]">
              <li><strong>Automated digital intake:</strong> Auto-downloading STL files and flagging errors early.</li>
              <li><strong>Real-time case visibility:</strong> Central portal that clients can check without picking up the phone.</li>
              <li><strong>Pre-production QC:</strong> Catching margin line discrepancies before blocks are nested.</li>
              <li><strong>Centralized case communication:</strong> Chatting directly inside the case record.</li>
            </ul>
          </section>
        </AccessGate>

          {/* ACCESS GATE 2: Requires Lab Size */}
          <AccessGate
            step={2}
            unlockedLevel={unlockedLevel}
            onUnlock={handleUnlock}
            email={email}
            setEmail={setEmail}
            emailError={emailError}
            labSize={labSize}
            setLabSize={setLabSize}
            digitalPct={digitalPct}
            setDigitalPct={setDigitalPct}
          >
            <section className="mt-20 pt-20 border-t border-black/5 space-y-8 prose max-w-none">
              <h2 className="text-3xl font-bold tracking-tight text-black">The Digital Transformation Curve</h2>
              <p className="text-[#6B6B6B] leading-relaxed">
                The lab industry is bifurcating into two distinct tiers: labs that have embraced end-to-end digital workflows and those still running hybrid analog-digital operations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
                <div className="p-8 bg-[#FAFAFA] border border-black/5">
                  <span className="text-5xl font-bold block mb-2 text-black">73%</span>
                  <span className="text-xs font-bold uppercase tracking-widest opacity-60 block">Of labs receive digital cases</span>
                </div>
                <div className="p-8 bg-[#FAFAFA] border border-black/5">
                  <span className="text-5xl font-bold block mb-2 text-black">12%</span>
                  <span className="text-xs font-bold uppercase tracking-widest opacity-60 block">Have automated digital intake</span>
                </div>
              </div>
              <p className="text-[#6B6B6B] leading-relaxed">
                The remaining 88% are caught in a "digital middle" — receiving digital inputs but processing them through manual workflows: downloading files, re-entering prescriptions, printing physical tickets, and manually tracking case status. This hybrid friction is the single largest source of margin erosion.
              </p>
            </section>
          </AccessGate>

          {/* ACCESS GATE 3: Requires Digital Case Pct */}
          <AccessGate
            step={3}
            unlockedLevel={unlockedLevel}
            onUnlock={handleUnlock}
            email={email}
            setEmail={setEmail}
            emailError={emailError}
            labSize={labSize}
            setLabSize={setLabSize}
            digitalPct={digitalPct}
            setDigitalPct={setDigitalPct}
          >
            <section className="mt-20 pt-20 border-t border-black/5 space-y-8 prose max-w-none">
              <h2 className="text-3xl font-bold tracking-tight text-black">Workforce Crisis & Automation ROI</h2>
              <p className="text-[#6B6B6B] leading-relaxed">
                With the average dental technician age rising above 50 in many markets, labs face an existential talent pipeline problem. Training a crown-and-bridge technician takes 2-3 years; training a CAD designer takes 6-12 months — but neither solves the administrative overhead that consumes 30-40% of a lab manager's day.
              </p>
              <p className="text-[#6B6B6B] leading-relaxed">
                Labs that have implemented automated case management systems report significant reductions in errors and communication overhead:
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse border border-black/10">
                  <thead>
                    <tr className="bg-[#FAFAFA] border-b border-black/10">
                      <th className="p-4 font-bold text-xs uppercase tracking-widest">Metric</th>
                      <th className="p-4 font-bold text-xs uppercase tracking-widest">Manual Lab</th>
                      <th className="p-4 font-bold text-xs uppercase tracking-widest">Automated Lab</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#6B6B6B]">
                    <tr className="border-b border-black/5">
                      <td className="p-4 font-semibold text-black">Case Intake Time</td>
                      <td className="p-4">8-12 min/case</td>
                      <td className="p-4">Under 2 min/case</td>
                    </tr>
                    <tr className="border-b border-black/5">
                      <td className="p-4 font-semibold text-black">Rx Error Rate</td>
                      <td className="p-4">6-9%</td>
                      <td className="p-4">Under 2%</td>
                    </tr>
                    <tr className="border-b border-black/5">
                      <td className="p-4 font-semibold text-black">Case Status Inquiries</td>
                      <td className="p-4">15-25 calls/day</td>
                      <td className="p-4">Near zero (portal visibility)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <blockquote className="border-l-4 border-black pl-6 py-2 italic my-8 text-xl text-black">
                "The labs that win the next decade won't be the ones with the most milling machines — they'll be the ones that eliminated every manual touchpoint between scan receipt and case shipment."
              </blockquote>

              <div className="bg-black text-white p-8 md:p-12 space-y-6 text-center">
                <h3 className="text-2xl font-bold tracking-tight text-white">Unlock complete operational excellence.</h3>
                <p className="opacity-60 text-sm max-w-xl mx-auto leading-relaxed">
                  Ideom builds patient-booking and operational workflows for dental clinics and dental labs across Ontario. Let's see what we can build for you.
                </p>
                <div className="pt-4">
                  <a
                    href="mailto:info@ideom.io?subject=Lab Operations Consultation"
                    className="inline-block bg-white text-black font-bold uppercase tracking-widest text-xs px-8 py-4 hover:bg-white/90 transition-all"
                  >
                    Request a Lab Consult
                  </a>
                </div>
              </div>
            </section>
          </AccessGate>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-20 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <Link to="/" className="flex items-center gap-4">
            <span className="font-bold text-2xl tracking-tighter flex items-center leading-none">
              IDEOM
              <Aperiod color="white" size="0.2em" />
            </span>
          </Link>
          <div className="flex gap-8 text-[11px] font-bold uppercase tracking-[0.2em] opacity-40">
            <a href="/dental" className="hover:opacity-100 transition-opacity">Dental Page</a>
            <Link to="/privacy-policy" className="hover:opacity-100 transition-opacity">Privacy</Link>
            <Link to="/terms-of-service" className="hover:opacity-100 transition-opacity">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
