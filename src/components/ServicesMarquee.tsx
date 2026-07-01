import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data/siteData';

/**
 * BoxedCarousel — The "Factory Conveyor Belt" Layout
 * Cards drop in from the top, stack at the bottom left,
 * wait, and then zoom off 90-degrees to the right.
 */

const SERVICE_COPY: Record<string, { hook: string; body: string; bullets: string[] }> = {
  Ads: {
    hook: 'Performance that pays for itself.',
    body: 'We build data-driven ad ecosystems across Google, Meta, TikTok & beyond — engineered to turn every dollar into measurable, scalable revenue.',
    bullets: [
      'Full-funnel campaign architecture from awareness to conversion',
      'Real-time bid optimization and creative testing at scale',
      'Custom attribution models that show true ROI',
      'Weekly performance reporting with actionable next steps',
    ],
  },
  'AI SEO Optimization': {
    hook: 'Be the answer AI gives.',
    body: 'The search landscape has shifted. We optimize your brand to be cited, recommended, and surfaced by ChatGPT, Perplexity, Gemini, and Google AI Overviews.',
    bullets: [
      'Entity-based content architecture for LLM citation',
      'Structured data optimization for AI search results',
      'Brand authority building across AI training sources',
      'Continuous monitoring of AI citation frequency',
    ],
  },
  'SEO Optimization': {
    hook: 'Own page one. Permanently.',
    body: 'Technical architecture, content velocity, and authority building engineered to compound your organic traffic month over month — no shortcuts, no penalties.',
    bullets: [
      'Full technical audit: Core Web Vitals, crawlability',
      'Content strategy mapped to search intent',
      'High-authority link acquisition through digital PR',
      'Competitive gap analysis and keyword clustering',
    ],
  },
  'Email Strategy': {
    hook: 'Revenue on autopilot.',
    body: 'Lifecycle flows, retention sequences, and revenue-driving newsletters that convert one-time buyers into loyal, repeat customers — systematically.',
    bullets: [
      'Welcome, abandoned cart, and post-purchase flows',
      'Advanced segmentation based on behavior',
      'A/B testing frameworks for subject lines, CTAs',
      'Klaviyo, Mailchimp, and HubSpot implementation',
    ],
  },
  'P/R': {
    hook: 'Earn the spotlight.',
    body: 'Strategic media placements, thought leadership positioning, and narrative control that build the kind of brand authority money can\'t buy.',
    bullets: [
      'Earned media strategy across tier-1 publications',
      'Crisis communication planning and rapid response',
      'Executive thought leadership programs',
      'Media relationship development and press kits',
    ],
  },
  'Brand Strategy': {
    hook: 'Make them remember you.',
    body: 'Positioning, identity, and narrative systems that differentiate your business in crowded markets — so competitors become irrelevant.',
    bullets: [
      'Market positioning and competitive whitespace',
      'Brand voice, tone, and visual identity systems',
      'Customer persona research and messaging',
      'Brand guidelines and consistency frameworks',
    ],
  },
};

function BoxedCard({
  service,
  index,
  side,
}: {
  key?: React.Key;
  service: (typeof SERVICES)[0];
  index: number;
  side: 'left' | 'right';
}) {
  const [hovered, setHovered] = useState(false);
  const copy = SERVICE_COPY[service.title] || { hook: '', body: '', bullets: [] };

  const animName = side === 'left' ? 'boxed-left' : 'boxed-right';

  return (
    <motion.div
      className="absolute svc-film"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'absolute',
        width: 'clamp(160px, 16vw, 240px)',
        aspectRatio: '3/4',
        cursor: 'pointer',
        pointerEvents: 'auto',
        zIndex: hovered ? 50 : 10 - index,
        left: side === 'left' ? '3%' : 'auto',
        right: side === 'right' ? '3%' : 'auto',
        // The core conveyor animation — 12s loop for 3 cards per side (4s spacing)
        animation: `${animName} 12s linear infinite`,
        animationDelay: `${index * 4}s`,
        animationFillMode: 'both',
        animationPlayState: hovered ? 'paused' : 'running',
        opacity: 0,
      }}
      whileHover={{ scale: 1.15, zIndex: 100 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <img
        src={service.img}
        alt={service.title}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        draggable={false}
      />
      <div className="svc-film-vignette" />
      <div className="svc-film-band" />

      {/* Permanent title before hover — bottom left with static distortion, hidden on hover */}
      <AnimatePresence>
        {!hovered && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-4 left-4 z-20 pointer-events-none"
            style={{
              animation: 'title-motion-blur 2.5s infinite',
              transformOrigin: 'left center'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--main-title-fam)',
                fontWeight: 900,
                fontSize: 'clamp(18px, 2vw, 26px)',
                textTransform: 'uppercase',
                color: 'var(--main-white)',
                textShadow: '0 4px 12px rgba(0,0,0,0.8), 0 1px 3px rgba(0,0,0,0.5)',
                letterSpacing: '0.05em',
                display: 'block'
              }}
            >
              {service.title}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover text overlay — frosted glass, minimal text to fit small card */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 flex flex-col justify-end p-3 md:p-4"
            style={{
              zIndex: 50,
              backdropFilter: 'blur(12px) brightness(0.3)',
              WebkitBackdropFilter: 'blur(12px) brightness(0.3)',
              pointerEvents: 'none',
            }}
          >
            <h4
              style={{
                fontFamily: 'var(--main-title-fam)',
                fontWeight: 900,
                fontSize: 'clamp(13px, 1.4vw, 17px)',
                lineHeight: 1.15,
                letterSpacing: '-0.01em',
                color: '#fff',
                margin: '0 0 6px',
                textShadow: '0 2px 8px rgba(0,0,0,0.7)',
              }}
            >
              {copy.hook}
            </h4>
            <p
              style={{
                fontFamily: 'var(--main-title-fam)',
                fontWeight: 400,
                fontSize: 'clamp(10px, 1vw, 12px)',
                lineHeight: 1.4,
                color: 'rgba(255,255,255,0.8)',
                margin: 0,
                textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                display: '-webkit-box',
                WebkitLineClamp: 4,
                WebkitBoxOrient: 'vertical' as const,
                overflow: 'hidden',
              }}
            >
              {copy.body}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function ServicesMarquee() {
  const leftServices = SERVICES.slice(0, 3);
  const rightServices = SERVICES.slice(3, 6);

  return (
    <>
      <style>{`
        @keyframes boxed-left {
          0%   { top: 0%; opacity: 0; transform: translateY(-100%) translateX(0); }
          10%  { top: 20%; opacity: 1; transform: translateY(-100%) translateX(0); }
          30%  { top: 100%; opacity: 1; transform: translateY(-100%) translateX(0); } 
          70%  { top: 100%; opacity: 1; transform: translateY(-100%) translateX(0); }
          90%  { top: 100%; opacity: 0.2; transform: translateY(-100%) translateX(-150%); }
          100% { top: 100%; opacity: 0; transform: translateY(-100%) translateX(-200%); }
        }

        @keyframes boxed-right {
          0%   { top: 0%; opacity: 0; transform: translateY(-100%) translateX(0); }
          10%  { top: 20%; opacity: 1; transform: translateY(-100%) translateX(0); }
          30%  { top: 100%; opacity: 1; transform: translateY(-100%) translateX(0); } 
          70%  { top: 100%; opacity: 1; transform: translateY(-100%) translateX(0); }
          90%  { top: 100%; opacity: 0.2; transform: translateY(-100%) translateX(150%); }
          100% { top: 100%; opacity: 0; transform: translateY(-100%) translateX(200%); }
        }

        @keyframes title-motion-blur {
          0%, 100% { filter: blur(0px); transform: skewX(0deg) scaleX(1); opacity: 1; }
          45% { filter: blur(0.5px); transform: skewX(-2deg) scaleX(1.02); opacity: 0.95; }
          50% { filter: blur(4px) drop-shadow(4px 0 10px rgba(255,255,255,0.6)); transform: skewX(-15deg) scaleX(1.3); opacity: 0.8; letter-spacing: 0.1em; }
          55% { filter: blur(1px); transform: skewX(5deg) scaleX(1.1); opacity: 0.9; letter-spacing: 0.05em; }
        }
      `}</style>
      <div 
        className="absolute pointer-events-none"
        style={{
          width: '100vw',
          height: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30
        }}
      >
        {/* Left arc */}
        {leftServices.map((service, i) => (
          <BoxedCard
            key={service.title}
            service={service}
            index={i}
            side="left"
          />
        ))}

        {/* Right arc */}
        {rightServices.map((service, i) => (
          <BoxedCard
            key={service.title}
            service={service}
            index={i}
            side="right"
          />
        ))}
      </div>
    </>
  );
}
