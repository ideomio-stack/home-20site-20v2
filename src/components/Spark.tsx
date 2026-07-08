import React from 'react';
import { motion } from 'motion/react';

/**
 * Spark (Dental sunburst icon)
 *
 * The Ideom Dental equivalent of Aperiod — a spinning sunburst/cross used
 * in place of a period at the end of headlines or inside nav labels.
 *
 * Behaves exactly like Aperiod:
 *  - Sits inline with text via align-baseline
 *  - Size is expressed in em so it scales with surrounding font-size
 *  - Small left margin keeps it tight but not touching
 *
 * Usage:
 *   IDEOM DENTAL<Spark />
 *   IDEOM DENTAL<Spark size="0.5em" />
 *
 * Props:
 *  - size: any CSS length, defaults to "0.55em" (slightly larger than Aperiod's 0.25em for visibility)
 *  - className: custom classes for sizing or positioning overrides
 */

interface SparkProps {
  className?: string;
  size?: string | number;
}

export function Spark({ className = "", size = "0.55em" }: SparkProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block flex-shrink-0 align-baseline ml-[0.05em] ${className}`}
      style={{ width: size, height: size, transformOrigin: 'center' }}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
      aria-hidden="true"
    >
      <line x1="12" y1="2" x2="12" y2="6"></line>
      <line x1="12" y1="18" x2="12" y2="22"></line>
      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
      <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
      <line x1="2" y1="12" x2="6" y2="12"></line>
      <line x1="18" y1="12" x2="22" y2="12"></line>
      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
      <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
    </motion.svg>
  );
}
