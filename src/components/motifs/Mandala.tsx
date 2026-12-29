import React from 'react';

interface MandalaProps {
  className?: string;
  size?: number;
  opacity?: number;
  color?: string;
}

/**
 * Concentric sacred lotus mandala SVG motif.
 */
export const Mandala: React.FC<MandalaProps> = ({
  className = '',
  size = 240,
  opacity = 0.14,
  color = 'var(--color-accent)',
}) => {
  const petals12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const petals24 = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="114" stroke={color} strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="120" cy="120" r="102" stroke={color} strokeWidth="1.2" />
      <circle cx="120" cy="120" r="78" stroke={color} strokeWidth="0.9" />
      <circle cx="120" cy="120" r="46" stroke={color} strokeWidth="1" />
      <circle cx="120" cy="120" r="18" stroke={color} strokeWidth="1.2" />

      {petals24.map((angle) => (
        <g key={`o-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 18 Q128 32 120 42 Q112 32 120 18Z"
            stroke={color}
            strokeWidth="0.9"
          />
          <circle cx="120" cy="10" r="1.8" fill={color} />
        </g>
      ))}

      {petals12.map((angle) => (
        <g key={`i-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 42 Q136 62 120 76 Q104 62 120 42Z"
            stroke={color}
            strokeWidth="1.1"
          />
          <path
            d="M120 76 Q128 92 120 102 Q112 92 120 76Z"
            fill={color}
            fillOpacity="0.2"
          />
        </g>
      ))}
    </svg>
  );
};
