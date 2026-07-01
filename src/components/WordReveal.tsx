import React from 'react';
import { motion } from 'motion/react';

interface WordRevealProps {
    text: string;
    className?: string;
    delay?: number;
}

export const WordReveal: React.FC<WordRevealProps> = ({ text, className = "", delay = 0 }) => {
    const words = text.split(' ');

    return (
        <span className={`inline-block overflow-hidden ${className}`}>
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ y: "100%" }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.8,
                        delay: delay + (i * 0.05),
                        ease: [0.16, 1, 0.3, 1]
                    }}
                    className="inline-block mr-[0.2em] last:mr-0"
                >
                    {word}
                </motion.span>
            ))}
        </span>
    );
};
