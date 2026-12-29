import React from 'react';

interface GaneshMotifProps {
  className?: string;
  color?: string;
  size?: number;
}

/**
 * Minimal, dignified sacred Ganesh emblem in clean continuous line art.
 * Can be turned off or swapped for other traditions via config.flags.showGanesh.
 */
export const GaneshMotif: React.FC<GaneshMotifProps> = ({
  className = '',
  color = 'var(--color-accent)',
  size = 56,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className={`select-none ${className}`}
      fill="none"
      aria-label="Shree Ganesh"
    >
      {/* Subtle aura circle */}
      <circle cx="40" cy="40" r="36" stroke={color} strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="2 3" />
      {/* Crown (mukut) */}
      <path d="M31 24 C34 15, 40 11, 40 11 C40 11, 46 15, 49 24" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="9" r="2" fill={color} />
      {/* Tilak */}
      <path d="M36 27 Q40 31 44 27" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="40" cy="25" r="1.4" fill={color} />
      {/* Left ear */}
      <path
        d="M28 28 C16 26, 13 40, 22 46 C26 48, 29 46, 30 43"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right ear */}
      <path
        d="M52 28 C64 26, 67 40, 58 46 C54 48, 51 46, 50 43"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Trunk curving gracefully left */}
      <path
        d="M40 33 C40 42, 42 52, 34 56 C28 59, 24 55, 27 51 C29 49, 32 50, 32 53"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sacred base lotus flourish */}
      <path
        d="M24 65 Q40 72 56 65"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="40" cy="68" r="1.8" fill={color} />
    </svg>
  );
};
