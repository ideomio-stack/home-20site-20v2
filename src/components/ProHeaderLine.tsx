import React, { useEffect, useRef } from 'react';

interface ProHeaderLineProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  light?: boolean; // white border variant for dark backgrounds
}

/**
 * ProHeaderLine — replicates proweb.gr's .pro-header-wrapper pattern.
 * A section title with a 4px solid line beneath it that expands
 * scaleX(0) → scaleX(1) as the element enters the viewport.
 */
export function ProHeaderLine({ children, className = '', style, light = false }: ProHeaderLineProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('line-revealed');
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -50px 0px' }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`pro-header-wrapper ${className}`} style={style}>
      {children}
      <span
        className="bot-line"
        style={{ background: light ? 'var(--main-white)' : 'var(--main-black)' }}
      />
    </div>
  );
}
