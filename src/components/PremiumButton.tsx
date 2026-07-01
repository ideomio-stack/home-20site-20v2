import React from 'react';

/**
 * PremiumButton — proweb style:
 * Large uppercase Aeonik Pro Black text, no background,
 * hover opacity transition using --main-easing.
 * Matches proweb's "Send →" / "See More" CTAs.
 */
export function PremiumButton({
  children,
  href,
  onClick,
  type = 'button',
  className = '',
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  size?: 'default' | 'sm'; // kept for API compatibility, unused
}) {
  const style: React.CSSProperties = {
    fontFamily: 'var(--main-title-fam)',
    fontWeight: 900,
    fontSize: 'clamp(28px, 3.5vw, 56px)',
    lineHeight: 1,
    letterSpacing: '-0.04em',
    textTransform: 'uppercase',
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    color: 'var(--main-black)',
    transition: 'var(--main-easing)',
    textDecoration: 'none',
    display: 'inline-block',
  };

  const hoverStyle = { opacity: 0.4 };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.opacity = '0.4';
  };
  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.opacity = '1';
  };

  if (href) {
    return (
      <a
        href={href}
        style={style}
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      style={style}
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
}
