import React from 'react';

interface PaisleyBorderProps {
  className?: string;
  color?: string;
}

/**
 * Woven paisley (keri) horizontal divider border.
 */
export const PaisleyBorder: React.FC<PaisleyBorderProps> = ({
  className = '',
  color = 'var(--color-accent)',
}) => {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="gold-hairline flex-1" />
      <svg width="78" height="28" viewBox="0 0 78 28" fill="none">
        {/* Left paisley */}
        <path
          d="M27 14 C23 6, 12 6, 10 14 C8 20, 15 24, 21 20 C24 18, 25 16, 27 14Z"
          stroke={color}
          strokeWidth="1.3"
        />
        <circle cx="16.5" cy="14.5" r="2" fill={color} />
        {/* Center lotus diamond */}
        <path
          d="M39 4 L46 14 L39 24 L32 14 Z"
          stroke={color}
          strokeWidth="1.4"
          fill={color}
          fillOpacity="0.18"
        />
        <circle cx="39" cy="14" r="2.2" fill={color} />
        {/* Right paisley (mirrored) */}
        <path
          d="M51 14 C55 6, 66 6, 68 14 C70 20, 63 24, 57 20 C54 18, 53 16, 51 14Z"
          stroke={color}
          strokeWidth="1.3"
        />
        <circle cx="61.5" cy="14.5" r="2" fill={color} />
      </svg>
      <div className="gold-hairline flex-1" />
    </div>
  );
};
