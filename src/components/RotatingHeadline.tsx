import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Aperiod } from './Aperiod';
import { HEADLINE_WORDS } from '../data/siteData';
import { ScrambleText } from './ScrambleText';

/**
 * RotatingHeadline — proweb scale:
 * - Font: Aeonik Pro, weight 900 (Black)
 * - Size: clamp(48px, 11vw, 200px)
 * - Line-height: 0.92
 * - Letter-spacing: -0.04em
 * - All uppercase
 * - Scroll-driven clip-path reveal (preserved from original)
 */
export function RotatingHeadline() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 15%'],
  });

  return (
    <div ref={containerRef} className="relative mb-8 py-2">
      {/* Base layer — dim */}
      <div className="flex flex-col gap-1">
        {HEADLINE_WORDS.map((word, i) => (
          <HeadlineLine key={`base-${i}`} word={word} i={i} opacity={0.12} />
        ))}
      </div>

      {/* Reveal layer — scroll-driven clip */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full flex flex-col gap-1 select-none pointer-events-none"
        style={{
          clipPath: useTransform(
            scrollYProgress,
            (v) => `inset(0 0 ${(1 - v) * 100}% 0)`
          ),
        }}
      >
        {HEADLINE_WORDS.map((word, i) => (
          <HeadlineLine key={`highlight-${i}`} word={word} i={i} opacity={1} isHighlight />
        ))}
      </motion.div>
    </div>
  );
}

interface HeadlineLineProps {
  word: string;
  i: number;
  opacity: number;
  isHighlight?: boolean;
}

const HeadlineLine: React.FC<HeadlineLineProps> = ({ word, i, opacity, isHighlight }) => {
  const isLast = i === HEADLINE_WORDS.length - 1;

  return (
    <motion.h1
      animate={{ opacity }}
      style={{
        fontFamily: 'var(--main-title-fam)',
        fontWeight: 900,
        fontSize: 'clamp(40px, 9vw, 160px)',
        lineHeight: 0.92,
        letterSpacing: '-0.04em',
        textTransform: 'uppercase',
        margin: 0,
        color: '#000',
        whiteSpace: 'nowrap',
        display: 'flex',
        alignItems: 'baseline',
      }}
    >
      {isLast ? (
        <span style={{ fontStyle: 'italic', color: isHighlight ? '#000' : '#888' }}>
          <ScrambleText text={word} as="span" chars="IDEOMADS" /><Aperiod size="0.18em" />
        </span>
      ) : (
        <>
          <ScrambleText text={word} as="span" chars="IDEOMADS" /><Aperiod size="0.18em" />
        </>
      )}
    </motion.h1>
  );
};
