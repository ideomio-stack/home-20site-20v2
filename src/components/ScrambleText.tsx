import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: React.ElementType;
  chars?: string;
  duration?: number;
  delay?: number;
}

/**
 * ScrambleText — faithfully replicates proweb.gr's scrableRevAni()
 * Scrambles through custom chars to reveal the final text on scroll entry.
 * Falls back gracefully if ScrambleTextPlugin is not registered.
 */
export function ScrambleText({
  text,
  className = '',
  as: Tag = 'span',
  chars = 'IDEOM',
  duration = 1.5,
  delay = 0,
}: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const revealed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // CSS-only fallback scramble using IntersectionObserver
    // Each character cycles through random uppercase letters before settling
    const scramble = () => {
      if (revealed.current) return;
      revealed.current = true;

      const finalText = text;
      const charPool = (chars + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789').split('');
      let frame = 0;
      const totalFrames = Math.round(duration * 30);

      const interval = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;

        el.textContent = finalText
          .split('')
          .map((char, i) => {
            // Each character reveals itself progressively
            if (char === ' ') return ' ';
            const charRevealProgress = Math.max(0, (progress - (i / finalText.length) * 0.5) * 2);
            if (charRevealProgress >= 1) return char;
            return charPool[Math.floor(Math.random() * charPool.length)];
          })
          .join('');

        if (frame >= totalFrames) {
          clearInterval(interval);
          el.textContent = finalText;
        }
      }, 1000 / 30);

      return () => clearInterval(interval);
    };

    // Try GSAP ScrambleTextPlugin first
    try {
      const ScrambleTextPlugin = (gsap as any).plugins?.scrambleText;
      if (ScrambleTextPlugin) {
        gsap.registerPlugin(ScrambleTextPlugin);
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom-=50px',
          once: true,
          onEnter: () => {
            gsap.to(el, {
              scrambleText: {
                text,
                chars,
                revealDelay: 0.2,
                speed: 0.5,
              },
              duration,
              delay,
              ease: 'power1.out',
            });
          },
        });
        return;
      }
    } catch (_) {
      // ScrambleTextPlugin not available, use CSS fallback
    }

    // CSS fallback via IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          setTimeout(scramble, delay * 1000);
        }
      },
      { threshold: 0, rootMargin: '0px 0px -50px 0px' }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [text, chars, duration, delay]);

  return (
    // @ts-ignore — dynamic tag
    <Tag ref={ref} className={`scrable-txt ${className}`}>
      {text}
    </Tag>
  );
}
