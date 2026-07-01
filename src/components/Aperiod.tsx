import React from 'react';
import { motion } from 'motion/react';

/**
 * Aperiod (Asterisk + Period)
 * 
 * A signature Ideom branding element: a smoothly rotating asterisk 
 * used in place of a standard period at the end of headlines or logos.
 * 
 * Usage:
 * <Aperiod color="black" /> 
 * 
 * Props:
 * - color: 'black' | 'white' (defaults to 'black')
 * - className: custom classes for sizing or positioning
 */

interface AperiodProps {
    className?: string;
    color?: 'black' | 'white';
    size?: string;
}

export function Aperiod({ className = "", color = 'black', size = "0.25em" }: AperiodProps) {
    const src = color === 'white' ? '/asterisk-transparent-white.png' : '/asterisk-transparent-black.png';

    return (
        <motion.img
            src={src}
            alt="*"
            className={`inline-block ml-[0.05em] flex-shrink-0 ${className}`}
            style={{ width: size, height: size, verticalAlign: 'bottom', marginBottom: '0.05em' }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
        />
    );
}
